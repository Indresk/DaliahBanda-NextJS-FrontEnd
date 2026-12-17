'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		// Repertorio del próximo ensayo en vivo (/en-vivo). Una sola fila (id = 1) con el texto
		// introductorio; las canciones y álbumes van en `stream-setlist-items`.
		await queryInterface.createTable('stream-setlist', {
			id: {
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
				type: Sequelize.INTEGER,
			},
			intro: { type: Sequelize.STRING(500), allowNull: false },
			createdAt: { allowNull: false, type: Sequelize.DATE },
			updatedAt: { allowNull: false, type: Sequelize.DATE },
		});

		// Cada elemento es una canción o un álbum (exactamente uno). Si se borra la canción o el
		// álbum, sale del repertorio.
		await queryInterface.createTable('stream-setlist-items', {
			id: {
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
				type: Sequelize.INTEGER,
			},
			songId: {
				type: Sequelize.INTEGER,
				allowNull: true,
				references: { model: 'songs', key: 'id' },
				onUpdate: 'CASCADE',
				onDelete: 'CASCADE',
			},
			albumId: {
				type: Sequelize.INTEGER,
				allowNull: true,
				references: { model: 'albums', key: 'id' },
				onUpdate: 'CASCADE',
				onDelete: 'CASCADE',
			},
			displayOrder: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
			createdAt: { allowNull: false, type: Sequelize.DATE },
			updatedAt: { allowNull: false, type: Sequelize.DATE },
		});

		await queryInterface.addConstraint('stream-setlist-items', {
			type: 'check',
			name: 'stream_setlist_items_one_target',
			fields: ['songId'],
			where: {
				[Sequelize.Op.or]: [
					{ songId: { [Sequelize.Op.ne]: null }, albumId: null },
					{ songId: null, albumId: { [Sequelize.Op.ne]: null } },
				],
			},
		});

		// Índices de las claves foráneas (ON DELETE CASCADE recorre los elementos de la canción o el álbum)
		await queryInterface.addIndex('stream-setlist-items', ['songId'], {
			name: 'stream_setlist_items_song',
		});
		await queryInterface.addIndex('stream-setlist-items', ['albumId'], {
			name: 'stream_setlist_items_album',
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable('stream-setlist-items');
		await queryInterface.dropTable('stream-setlist');
	},
};
