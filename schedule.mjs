/* Lógica de agenda (servidor). Validação e bloqueio de horários vivem AQUI, não só na tela. */
export const SLOT = 15, OPEN = '09:00', CLOSE = '19:00', DAYS = [2, 3, 4, 5, 6], BARBERS = ['warner', 'matthias'], MAX_AHEAD = 90;
/* Duração em minutos de cada serviço. PROVISÓRIO: confirmar com o Warner. Mesma tabela em app.js. */
export const DUR = {
  'Corte disfarçado (tesoura ou máquina)': 45, 'Corte máquina (1 pente)': 30, 'Corte navalhado': 45, 'Barba': 30,
  'Corte infantil': 30, 'Sobrancelhas': 15, 'Pezinho de barba ou cabelo': 15, 'Cera quente (nariz ou orelhas)': 15,
  'Cabelo + barba': 60, 'Cabelo + barba + sobrancelhas': 75, 'Cabelo + sobrancelhas': 60, 'Cabelo + pigmentação': 60,
  'Barba + pigmentação': 45, 'Barba + sobrancelhas': 45, 'Corte + luzes': 90, 'Corte + relaxamento': 90, 'Corte + platinado': 120
};
const pad = n => String(n).padStart(2, '0');
export const toMin = t => +t.slice(0, 2) * 60 + +t.slice(3);
export const hhmm = m => pad(Math.floor(m / 60)) + ':' + pad(m % 60);
export const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
export function nowBR(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
  return { ymd: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
}
const dayDiff = (a, b) => (Date.UTC(...b.split('-').map((v, i) => i == 1 ? v - 1 : +v)) - Date.UTC(...a.split('-').map((v, i) => i == 1 ? v - 1 : +v))) / 864e5;
export function validate(inp, now) {
  const { servico, data, hora, barbeiro } = inp || {}, err = erro => ({ ok: false, erro });
  const dur = DUR[servico]; if (!dur) return err('servico_invalido');
  if (!BARBERS.includes(barbeiro)) return err('barbeiro_invalido');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data || '')) return err('data_invalida');
  const [y, m, d] = data.split('-').map(Number), dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() != y || dt.getUTCMonth() != m - 1 || dt.getUTCDate() != d) return err('data_invalida');
  if (!DAYS.includes(dt.getUTCDay())) return err('dia_fechado');
  if (data < now.ymd) return err('data_passada');
  if (dayDiff(now.ymd, data) > MAX_AHEAD) return err('data_distante');
  if (!/^\d{2}:\d{2}$/.test(hora || '')) return err('hora_invalida');
  const st = toMin(hora);
  if (st % SLOT || st < toMin(OPEN) || st + dur > toMin(CLOSE)) return err('fora_do_expediente');
  if (data === now.ymd && st <= now.min) return err('hora_passada');
  return { ok: true, dur, st };
}
export const cellKey = (data, bar, m) => `cell/${data}/${bar}/${hhmm(m)}`;
export async function readBusy(store, data) {
  const { blobs } = await store.list({ prefix: `cell/${data}/` }), by = {};
  for (const b of blobs) { const [, , bar, hm] = b.key.split('/'); (by[bar] = by[bar] || []).push(toMin(hm)); }
  const busy = {};
  for (const bar of BARBERS) {
    const iv = []; for (const m of (by[bar] || []).sort((a, b) => a - b)) { const l = iv[iv.length - 1]; if (l && l[1] === m) l[1] = m + SLOT; else iv.push([m, m + SLOT]); }
    busy[bar] = iv.map(([a, b]) => [hhmm(a), hhmm(b)]);
  }
  return busy;
}
/* Cada intervalo de 15 min é uma chave criada com onlyIfNew (atômico): só UMA reserva consegue cada intervalo.
   Chaves são criadas em ordem crescente, então reservas sobrepostas sempre têm um vencedor (sem impasse). */
export async function reserve(store, inp, v, now, id = crypto.randomUUID().slice(0, 6).toUpperCase()) {
  const taken = [];
  for (let m = v.st; m < v.st + v.dur; m += SLOT) {
    const key = cellKey(inp.data, inp.barbeiro, m);
    let r; try { r = await store.setJSON(key, { b: id }, { onlyIfNew: true }); } catch (e) { for (const k of taken) await store.delete(k); throw e; }
    if (!r || r.modified === false) { for (const k of taken) await store.delete(k); return { status: 409, body: { erro: 'ocupado' } }; }
    taken.push(key);
  }
  await store.setJSON(`booking/${inp.data}/${id}`, { id, servico: inp.servico, data: inp.data, hora: inp.hora, barbeiro: inp.barbeiro, dur: v.dur, criadoEm: new Date().toISOString() });
  return { status: 201, body: { id, data: inp.data, hora: inp.hora, ate: hhmm(v.st + v.dur), barbeiro: inp.barbeiro, duracao: v.dur } };
}
export async function cancel(store, data, id) {
  const b = await store.get(`booking/${data}/${id}`, { type: 'json' }); if (!b) return false;
  for (let m = toMin(b.hora); m < toMin(b.hora) + b.dur; m += SLOT) await store.delete(cellKey(data, b.barbeiro, m));
  await store.delete(`booking/${data}/${id}`); return true;
}
export async function handleAgenda(req, store) {
  if (req.method !== 'GET') return json({ erro: 'metodo' }, 405);
  const data = new URL(req.url).searchParams.get('data');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data || '')) return json({ erro: 'data_invalida' }, 400);
  return json({ data, busy: await readBusy(store, data), abre: OPEN, fecha: CLOSE });
}
export async function handleReservar(req, store, now = new Date()) {
  if (req.method !== 'POST') return json({ erro: 'metodo' }, 405);
  let b; try { b = await req.json(); } catch { return json({ erro: 'json_invalido' }, 400); }
  const v = validate(b, nowBR(now)); if (!v.ok) return json({ erro: v.erro }, 400);
  const r = await reserve(store, b, v, now); return json(r.body, r.status);
}
const same = (a, b) => { if (!b || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
export async function handleAdmin(req, store, env = {}) {
  if (!same(req.headers.get('x-admin-token') || '', env.ADMIN_TOKEN || '\0')) return json({ erro: 'nao_autorizado' }, 401);
  if (req.method === 'GET') {
    const data = new URL(req.url).searchParams.get('data'); if (!/^\d{4}-\d{2}-\d{2}$/.test(data || '')) return json({ erro: 'data_invalida' }, 400);
    const { blobs } = await store.list({ prefix: `booking/${data}/` }), out = [];
    for (const b of blobs) { const x = await store.get(b.key, { type: 'json' }); if (x) out.push(x); }
    return json({ data, reservas: out.sort((a, b) => a.hora.localeCompare(b.hora)) });
  }
  if (req.method === 'POST') {
    let b; try { b = await req.json(); } catch { return json({ erro: 'json_invalido' }, 400); }
    if (b.acao !== 'cancelar' || !/^\d{4}-\d{2}-\d{2}$/.test(b.data || '') || !/^[A-Z0-9]{6}$/.test(b.id || '')) return json({ erro: 'pedido_invalido' }, 400);
    return (await cancel(store, b.data, b.id)) ? json({ ok: true }) : json({ erro: 'nao_encontrada' }, 404);
  }
  return json({ erro: 'metodo' }, 405);
}
