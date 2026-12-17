'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		// Mensajes del formulario de /sobre-nosotros/contacto. Se leen en /dashboard/messages.
		await queryInterface.createTable('contact-messages', {
			id: {
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
				type: Sequelize.INTEGER,
			},
			name: { type: Sequelize.STRING(120), allowNull: false },
			email: { type: Sequelize.STRING(254), allowNull: false },
			reason: { type: Sequelize.STRING(20), allowNull: false },
			message: { type: Sequelize.TEXT, allowNull: false },
			status: { type: Sequelize.STRING(20), allowNull: false, defaultValue: 'new' },
			readAt: { type: Sequelize.DATE, allowNull: true },
			createdAt: { allowNull: false, type: Sequelize.DATE },
			updatedAt: { allowNull: false, type: Sequelize.DATE },
		});

		await queryInterface.addConstraint('contact-messages', {
			fields: ['reason'],
			type: 'check',
			name: 'contact_messages_reason',
			where: { reason: ['booking', 'press', 'collab', 'community'] },
		});
		await queryInterface.addConstraint('contact-messages', {
			fields: ['status'],
			type: 'check',
			name: 'contact_messages_status',
			where: { status: ['new', 'read', 'archived'] },
		});

		// Bandeja (por estado, más recientes primero) y límite de envíos por correo
		await queryInterface.addIndex('contact-messages', ['status', 'createdAt']);
		await queryInterface.addIndex('contact-messages', ['email', 'createdAt']);
	},

	async down(queryInterface) {
		await queryInterface.dropTable('contact-messages');
	},
};
