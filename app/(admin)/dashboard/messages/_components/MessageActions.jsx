'use client';

import { useState, useTransition } from 'react';
import {
	deleteContactMessage,
	setContactMessageStatus,
} from '@/back/actions/contactMessages.actions';
import FeedbackMessage from '@/frontend/components/ui/FeedbackMessage';
import { CONTACT_REASON_LABELS, CONTACT_STATUS } from '@/shared/constants';

const actionClass =
	'cursor-pointer font-headline text-xs uppercase tracking-tight text-lightgray underline transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-50';

// Acciones de un mensaje de contacto: responder (abre el correo), leído / no leído,
// archivar / devolver a la bandeja y eliminar.
export default function MessageActions({ message }) {
	const [result, setResult] = useState(null);
	const [pending, startTransition] = useTransition();
	const { id, status, email, reason } = message;

	function run(action) {
		startTransition(async () => setResult(await action()));
	}

	function handleDelete() {
		if (!window.confirm(`¿Eliminar el mensaje de ${email}? No se puede deshacer.`)) return;
		run(() => deleteContactMessage(id));
	}

	const subject = encodeURIComponent(`Re: ${CONTACT_REASON_LABELS[reason]} · Daliah Banda`);
	const setStatus = (next) => () => run(() => setContactMessageStatus(id, next));

	return (
		<div className='flex flex-wrap items-center gap-x-5 gap-y-2'>
			<a
				href={`mailto:${email}?subject=${subject}`}
				onClick={status === CONTACT_STATUS.NEW ? setStatus(CONTACT_STATUS.READ) : undefined}
				className={`${actionClass} text-primary-light`}>
				Responder
			</a>
			{status === CONTACT_STATUS.NEW && (
				<button type='button' disabled={pending} onClick={setStatus(CONTACT_STATUS.READ)} className={actionClass}>
					Marcar leído
				</button>
			)}
			{status === CONTACT_STATUS.READ && (
				<button type='button' disabled={pending} onClick={setStatus(CONTACT_STATUS.NEW)} className={actionClass}>
					Marcar no leído
				</button>
			)}
			{status === CONTACT_STATUS.ARCHIVED ? (
				<button type='button' disabled={pending} onClick={setStatus(CONTACT_STATUS.READ)} className={actionClass}>
					Devolver a la bandeja
				</button>
			) : (
				<button type='button' disabled={pending} onClick={setStatus(CONTACT_STATUS.ARCHIVED)} className={actionClass}>
					Archivar
				</button>
			)}
			<button
				type='button'
				disabled={pending}
				onClick={handleDelete}
				className={`${actionClass} hover:text-danger`}>
				Eliminar
			</button>
			{result?.status === 'error' && <FeedbackMessage result={result} />}
		</div>
	);
}
