import { getStore } from '@netlify/blobs';
import { handleAdmin } from './_lib/schedule.mjs';
export default async (req) => handleAdmin(req, getStore({ name: 'agenda', consistency: 'strong' }), process.env);
export const config = { path: '/api/admin' };
