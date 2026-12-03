import { getStore } from '@netlify/blobs';
import { handleAgenda } from './_lib/schedule.mjs';
export default async (req) => handleAgenda(req, getStore({ name: 'agenda', consistency: 'strong' }));
export const config = { path: '/api/agenda' };
