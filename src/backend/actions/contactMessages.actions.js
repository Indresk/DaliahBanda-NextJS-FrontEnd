'use server';

import { revalidatePath } from 'next/cache';
import { DASHBOARD_ROLES } from '../../shared/constants';
import ContactMessagesService from '../services/contactMessages.service';
import { formDataToObject } from '../utils/formData';
import { guardedRequest } from '../utils/guardedRequestWrapper';
import { internalRequestWrapper } from '../utils/internalRequestWrapper';

const PAGE = '/dashboard/messages';

// Formulario público de /sobre-nosotros/contacto (sin sesión)
export async function sendContactMessage(_prevState, formData) {
	return await internalRequestWrapper(ContactMessagesService.send, [
		formDataToObject(formData),
	]);
}

// Bandeja del dashboard: admin y member
function refresh(result) {
	if (result.status === 'success') {
		revalidatePath(PAGE);
		revalidatePath('/dashboard');
	}
	return result;
}

export async function setContactMessageStatus(id, status) {
	return refresh(
		await guardedRequest(DASHBOARD_ROLES, () => ContactMessagesService.setStatus(id, status)),
	);
}

export async function deleteContactMessage(id) {
	return refresh(
		await guardedRequest(DASHBOARD_ROLES, () => ContactMessagesService.delete(id)),
	);
}
