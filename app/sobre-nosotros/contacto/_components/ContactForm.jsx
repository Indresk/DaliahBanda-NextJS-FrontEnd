'use client';

import { sendContactMessage } from '@/back/actions/contactMessages.actions';
import Button from '@/frontend/components/buttons/GeneralButton';
import FeedbackMessage from '@/frontend/components/ui/FeedbackMessage';
import Field, { controlClass } from '@/frontend/components/ui/Field';
import { useFormAction } from '@/frontend/hooks/useFormAction';
import { CONTACT, CONTACT_REASON_LABELS } from '@/shared/constants';

// Formulario "Escríbenos": guarda el mensaje en la base de datos (se lee en el dashboard).
export default function ContactForm() {
	const { state, pending, handleSubmit } = useFormAction(sendContactMessage, {
		resetOnSuccess: true,
	});

	return (
		<form
			onSubmit={handleSubmit}
			aria-labelledby='contact-form-title'
			className='relative flex flex-col gap-5 bg-darkgray p-6 md:p-8 h-full'>
			<h2
				id='contact-form-title'
				className='font-headline text-4xl font-bold uppercase tracking-tighter'>
				Escríbenos
			</h2>

			<div className='grid gap-4 sm:grid-cols-2'>
				<Field label='Nombre' htmlFor='contact-name'>
					<input
						id='contact-name'
						name='name'
						type='text'
						required
						maxLength={CONTACT.NAME_MAX}
						autoComplete='name'
						placeholder='Tu nombre'
						className={controlClass}
					/>
				</Field>
				<Field label='Correo' htmlFor='contact-email'>
					<input
						id='contact-email'
						name='email'
						type='email'
						required
						autoComplete='email'
						placeholder='tu@correo.com'
						className={controlClass}
					/>
				</Field>
			</div>

			<Field label='Motivo' htmlFor='contact-reason'>
				<select
					id='contact-reason'
					name='reason'
					required
					className={controlClass}>
					{Object.entries(CONTACT_REASON_LABELS).map(([value, label]) => (
						<option key={value} value={value}>
							{label}
						</option>
					))}
				</select>
			</Field>

			<Field label='Mensaje' htmlFor='contact-message'>
				<textarea
					id='contact-message'
					name='message'
					rows={5}
					required
					minLength={CONTACT.MESSAGE_MIN}
					maxLength={CONTACT.MESSAGE_MAX}
					placeholder='Cuéntanos qué necesitas'
					className={controlClass}
				/>
			</Field>

			<div
				aria-hidden='true'
				className='absolute left-[-9999px] h-px w-px overflow-hidden'>
				<label htmlFor='contact-website'>No llenes este campo</label>
				<input
					id='contact-website'
					name={CONTACT.HONEYPOT_FIELD}
					type='text'
					tabIndex={-1}
					autoComplete='off'
				/>
			</div>

			<div className='flex flex-wrap items-center justify-between gap-4'>
				<span className='text-sm text-lightgray'>
					Respondemos en un plazo de 5 días hábiles.
				</span>
				<Button type='submit' variant={pending ? 'disabled' : 'primary'}>
					{pending ? 'Enviando…' : 'Enviar mensaje'}
				</Button>
			</div>

			<FeedbackMessage result={state} />
		</form>
	);
}
