import 'server-only';

import { DataTypes } from 'sequelize';
import sequelize from '../config/db';
import { STREAM } from '../../shared/constants';
import { Album, Song } from './music.model';

// Repertorio del próximo ensayo: una sola fila con el texto introductorio
export const StreamSetlist = sequelize.define(
	'stream-setlist',
	{
		id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
		intro: { type: DataTypes.STRING(STREAM.SETLIST_INTRO_MAX), allowNull: false },
	},
	{ tableName: 'stream-setlist' },
);

// Canción o álbum del repertorio (exactamente uno de los dos; lo garantiza un CHECK)
export const StreamSetlistItem = sequelize.define(
	'stream-setlist-items',
	{
		id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
		songId: { type: DataTypes.INTEGER, allowNull: true },
		albumId: { type: DataTypes.INTEGER, allowNull: true },
		displayOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
	},
	{ tableName: 'stream-setlist-items' },
);

StreamSetlistItem.belongsTo(Song, { foreignKey: 'songId', as: 'song', onDelete: 'CASCADE' });
StreamSetlistItem.belongsTo(Album, { foreignKey: 'albumId', as: 'album', onDelete: 'CASCADE' });
