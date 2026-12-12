'use client';
import MSOIcon from '@/frontend/assets/icons/MSOIcon';
import { SubmitButton } from '@/frontend/components/buttons/GeneralButton';
import { subscribeEmail } from '@/back/actions/subscribeEmail.actions';
import { useRef, useState } from 'react';

export default function EmailUpdatesForm() {
	const [status, setStatus] = useState('idle');
	const formRef = useRef(null);
	const messageBoxRef = useRef(null);

	async function handleEmailUpdates(formData) {
		setStatus('loading');
		const email = formData.get('emailUpdates');
		try {
			const response = await subscribeEmail(email);

			if (response.status === 'error') throw new Error(response.message);

			setStatus('success');
			formRef.current?.reset();
			messageBoxRef.current.textContent = response.message;
		} catch (error) {
			setStatus('error');
			messageBoxRef.current.textContent = `Hubo un error al registrar tu correo: ${error.message}. Intenta de nuevo.`;
		}
	}

	return (
		<form
			className='w-full md:w-auto'
			ref={formRef}
			action={handleEmailUpdates}>
			<label
				htmlFor='emailUpdates'
				className='inline-block font-headline text-primary-light font-bold uppercase tracking-widest mb-2'>
				Mantente al tanto
			</label>
			<div className='flex relative'>
				<input
					id='emailUpdates'
					className='bg-darkgray border-0 text-white font-headline text-sm px-4 py-3 w-full md:w-64 disabled:bg-lightgray'
					placeholder='TÚ CORREO'
					type='email'
					name='emailUpdates'
					autoComplete='email'
					disabled={status === 'loading' || status === 'success'}
				/>
				<SubmitButton
					aria-label={status === 'loading' ? 'Suscribiendo…' : 'Suscribirme a las novedades'}>
					{status === 'loading' ? (
						<MSOIcon className='animate-spin'>progress_activity</MSOIcon>
					) : (
						<MSOIcon>send</MSOIcon>
					)}
				</SubmitButton>
				<span
					ref={messageBoxRef}
					className='absolute left-0 bottom-[-20] text-[10px] text-primary-light whitespace-nowrap'></span>
			</div>
		</form>
	);
}
