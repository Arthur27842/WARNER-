import { getStore } from '@netlify/blobs';
import { handleReservar } from './_lib/schedule.mjs';
export default async (req) => handleReservar(req, getStore({ name: 'agenda', consistency: 'strong' }));
export const config = { path: '/api/reservar' };
