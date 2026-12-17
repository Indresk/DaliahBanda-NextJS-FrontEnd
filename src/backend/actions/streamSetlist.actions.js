'use server';

import { DASHBOARD_ROLES } from '../../shared/constants';
import { invalidateStreamSetlist } from '../services/streamSetlist.cache';
import StreamSetlistService from '../services/streamSetlist.service';
import { formDataToObject } from '../utils/formData';
import { guardedRequest } from '../utils/guardedRequestWrapper';
import { refreshOnSuccess } from '../utils/refreshOnSuccess';

// Admin y member pueden editar el repertorio del próximo ensayo
const refresh = refreshOnSuccess(invalidateStreamSetlist, ['/dashboard/stream']);

export async function saveStreamSetlist(_prevState, formData) {
	return refresh(
		await guardedRequest(DASHBOARD_ROLES, () =>
			StreamSetlistService.save(formDataToObject(formData)),
		),
	);
}
