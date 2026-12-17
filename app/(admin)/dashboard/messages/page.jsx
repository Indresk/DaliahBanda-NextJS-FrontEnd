import { requirePageRole } from '@/back/utils/sessionGuard';
import ContactMessagesService, { CONTACT_INBOXES } from '@/back/services/contactMessages.service';
import { CONTACT_REASON_LABELS, CONTACT_STATUS, DASHBOARD_ROLES } from '@/shared/constants';
import { formatDateTime } from '@/shared/utils/format';
import Card from '@/frontend/components/ui/Card';
import PageTitle from '@/frontend/components/ui/PageTitle';
import Tag from '@/frontend/components/ui/Tag';
import MessageActions from './_components/MessageActions';

export const metadata = { title: 'Mensajes' };

const INBOX_LABELS = { inbox: 'Bandeja', archived: 'Archivados' };

// Enlace de filtro conservando el otro filtro (?bandeja=…&motivo=…)
function filterHref({ inbox, reason }) {
	const params = new URLSearchParams();
	if (inbox !== 'inbox') params.set('bandeja', inbox);
	if (reason) params.set('motivo', reason);
	const query = params.toString();
	return `/dashboard/messages${query ? `?${query}` : ''}`;
}

export default async function MessagesPage({ searchParams }) {
	await requirePageRole(DASHBOARD_ROLES);
	const params = await searchParams;
	const inbox = Object.hasOwn(CONTACT_INBOXES, params.bandeja) ? params.bandeja : 'inbox';
	const reason = Object.hasOwn(CONTACT_REASON_LABELS, params.motivo) ? params.motivo : null;

	const [messages, counts] = await Promise.all([
		ContactMessagesService.findAll({ inbox, reason }),
		ContactMessagesService.countByStatus(),
	]);
	const unread = counts[CONTACT_STATUS.NEW] ?? 0;

	return (
		<>
			<PageTitle
				title='Mensajes'
				description='Lo que llega por el formulario de Contacto. Responder abre tu correo con el del remitente.'
			/>

			<div className='mb-6 flex flex-col gap-3'>
				<div className='flex flex-wrap gap-2'>
					{Object.entries(INBOX_LABELS).map(([key, label]) => (
						<Tag
							key={key}
							href={filterHref({ inbox: key, reason })}
							tone={key === inbox ? 'live' : 'neutral'}>
							{key === 'inbox' && unread ? `${label} (${unread} sin leer)` : label}
						</Tag>
					))}
				</div>
				<div className='flex flex-wrap gap-2'>
					<Tag href={filterHref({ inbox, reason: null })} tone={reason ? 'neutral' : 'brand'}>
						Todos los motivos
					</Tag>
					{Object.entries(CONTACT_REASON_LABELS).map(([key, label]) => (
						<Tag
							key={key}
							href={filterHref({ inbox, reason: key })}
							tone={key === reason ? 'brand' : 'neutral'}>
							{label}
						</Tag>
					))}
				</div>
			</div>

			{messages.length === 0 ? (
				<Card>
					<p className='text-sm text-lightgray'>No hay mensajes con estos filtros.</p>
				</Card>
			) : (
				<ul className='flex flex-col gap-4'>
					{messages.map((message) => {
						const isNew = message.status === CONTACT_STATUS.NEW;
						return (
							<li key={message.id}>
								<article
									className={`flex flex-col gap-4 bg-darkgray p-6 ${isNew ? 'border-l-4 border-primary' : ''}`}>
									<header className='flex flex-wrap items-start justify-between gap-3'>
										<div className='flex min-w-0 flex-col'>
											<h2 className='font-headline text-lg font-bold uppercase tracking-tighter'>
												{message.name}
											</h2>
											<a
												href={`mailto:${message.email}`}
												className='text-sm break-all text-lightgray hover:text-primary-light'>
												{message.email}
											</a>
										</div>
										<div className='flex flex-wrap items-center gap-2'>
											{isNew && <Tag tone='live'>Nuevo</Tag>}
											<Tag>{CONTACT_REASON_LABELS[message.reason]}</Tag>
											<time
												dateTime={new Date(message.createdAt).toISOString()}
												className='text-xs text-lightgray'>
												{formatDateTime(message.createdAt)}
											</time>
										</div>
									</header>
									<p className='whitespace-pre-line break-words'>{message.message}</p>
									<MessageActions message={message} />
								</article>
							</li>
						);
					})}
				</ul>
			)}
		</>
	);
}
