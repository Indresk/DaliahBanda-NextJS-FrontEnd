import 'server-only';

import { USER_ROLES } from '../../shared/constants';
import AllowedEmailsService from './allowedEmails.service';
import ContactMessagesService from './contactMessages.service';
import KickCredentialsService from './kickCredentials.service';
import StreamStatusService from './streamStatus.service';
import SubscribeEmailsService from './subscribeEmails.service';

class DashboardService {
	static async getOverview(role) {
		const isAdmin = role === USER_ROLES.ADMIN;

		const [stream, kick, unreadMessages, allowedEmails, subscribers] = await Promise.all([
			StreamStatusService.getAdminStatus(),
			KickCredentialsService.getStatus(),
			ContactMessagesService.countUnread(),
			isAdmin ? AllowedEmailsService.findAll() : null,
			isAdmin ? SubscribeEmailsService.findAll() : null,
		]);

		return {
			stream,
			kick,
			unreadMessages,
			community: isAdmin
				? {
						allowedEmailsCount: allowedEmails.length,
						activeSubscribersCount: subscribers.filter((item) => item.isActive)
							.length,
					}
				: null,
		};
	}
}

export default DashboardService;
