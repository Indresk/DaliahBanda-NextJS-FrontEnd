import 'server-only';

import { DataTypes } from 'sequelize';
import sequelize from '../config/db';
import { CONTACT, CONTACT_REASONS, CONTACT_STATUS } from '../../shared/constants';

const ContactMessage = sequelize.define('contact-messages', {
	name: { type: DataTypes.STRING(CONTACT.NAME_MAX), allowNull: false },
	email: { type: DataTypes.STRING(254), allowNull: false },
	reason: {
		type: DataTypes.STRING(20),
		allowNull: false,
		validate: { isIn: [Object.values(CONTACT_REASONS)] },
	},
	message: { type: DataTypes.TEXT, allowNull: false },
	status: {
		type: DataTypes.STRING(20),
		allowNull: false,
		defaultValue: CONTACT_STATUS.NEW,
		validate: { isIn: [Object.values(CONTACT_STATUS)] },
	},
	readAt: { type: DataTypes.DATE, allowNull: true },
});

export default ContactMessage;
