import { createClient } from 'npm:@supabase/supabase-js@2';

// PØRTAL Studio — o calendário de um projeto num link privado (.ics), para subscrever no Google Calendar,
// no Calendário da Apple ou no Outlook: .../functions/v1/studio-calendario/<token>.ics
// Junta os eventos dos calendários do projeto, os dias de rodagem (folhas de serviço) e os prazos das tarefas.
// O que aparece é o que a dona do link pode ver no Studio (a função studio.calendar_feed aplica as regras dela).
// Não precisa de sessão: o link (64 caracteres ao acaso) é a chave. Trocar o link no Studio desliga o antigo.
// Publicada sem verificação de JWT (verify_jwt: false). Base de dados: ver schema.sql ao lado.
const SITE = 'https://joaovianadop.com/studio/';
const CORS = { 'Access-Control-Allow-Origin': '*' };
const enc = new TextEncoder();
const esc = (s: unknown) => String(s ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
// nome do calendário: sem escapar vírgulas (há apps que mostram a barra)
const escName = (s: unknown) => String(s ?? '').replace(/\\/g, '\\\\').replace(/\r?\n/g, ' ');
// linhas com mais de 75 bytes partem-se (a continuação começa com um espaço)
function fold(line: string) {
  const out: string[] = []; let cur = ''; let n = 0;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    if (n + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; n = 0; }
    cur += ch; n += b;
  }
  out.push(cur);
  return out.join('\r\n ');
}
const valid = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const ymd = (s: string) => s.replace(/-/g, '');
const next = (s: string) => { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); };

function vevent(o: { uid: string; start: string; end?: string; summary: string; description?: string; location?: string; url?: string }, stamp: string) {
  const end = o.end && valid(o.end) && o.end > o.start ? o.end : o.start;
  const lines = ['BEGIN:VEVENT', `UID:${o.uid}@joaovianadop.com`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${ymd(o.start)}`, `DTEND;VALUE=DATE:${ymd(next(end))}`,
    `SUMMARY:${esc(o.summary)}`];
  if (o.description) lines.push(`DESCRIPTION:${esc(o.description)}`);
  if (o.location) lines.push(`LOCATION:${esc(o.location)}`);
  if (o.url) lines.push(`URL:${o.url}`);
  lines.push('TRANSP:TRANSPARENT', 'END:VEVENT');
  return lines;
}

const notFound = () => new Response('Este link de calendário já não existe. Pede um novo no PØRTAL Studio.', { status: 404, headers: { ...CORS, 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });

Deno.serve(async (req) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405, headers: CORS });
  const u = new URL(req.url);
  const tok = (u.searchParams.get('t') || u.pathname.split('/').filter(Boolean).pop() || '').replace(/\.ics$/i, '').toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(tok)) return notFound();
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false }, db: { schema: 'studio' } });
  const { data, error } = await admin.rpc('calendar_feed', { tok });
  if (error) return new Response('O calendário não está disponível agora. Tenta mais tarde.', { status: 503, headers: { ...CORS, 'Retry-After': '600' } });
  if (!data) return notFound();
  const pid = data.project.id; const pname = data.project.name || 'Projeto';
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ev: string[] = [];
  for (const c of data.calendars || []) {
    for (const e of c.events || []) {
      if (!valid(e?.start)) continue;
      ev.push(...vevent({ uid: `ev-${c.id}-${e.id}`, start: e.start, end: e.end, summary: e.title || 'Sem título',
        description: [`${c.title} · ${pname}`, e.notes].filter(Boolean).join('\n\n'), url: `${SITE}#/p/${pid}/f/${c.id}` }, stamp));
    }
  }
  for (const s of data.shoots || []) {
    if (!valid(s?.date)) continue;
    ev.push(...vevent({ uid: `rodagem-${s.id}`, start: s.date, summary: `Rodagem · Dia ${s.day}${s.place ? ` · ${s.place}` : ''}`,
      description: `Dia de rodagem ${s.day} · ${pname}\nFolha de serviço no Studio.`, location: s.address || s.place || '', url: `${SITE}#/p/${pid}/f/${s.board}` }, stamp));
  }
  for (const t of data.tasks || []) {
    if (!valid(t?.due)) continue;
    ev.push(...vevent({ uid: `tarefa-${t.id}`, start: t.due, summary: `Prazo: ${t.title}${t.status === 'doing' ? ' (em curso)' : ''}`,
      description: [`Tarefa · ${pname}`, t.dept ? `Departamento: ${t.dept}` : ''].filter(Boolean).join('\n'), url: `${SITE}#/p/${pid}` }, stamp));
  }
  const head = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PORTAL Studio//Calendario//PT', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `X-WR-CALNAME:${escName(pname)}`, `X-WR-CALDESC:${escName(`Datas de ${pname} no PØRTAL Studio`)}`, 'X-WR-TIMEZONE:Europe/Lisbon',
    'REFRESH-INTERVAL;VALUE=DURATION:PT1H', 'X-PUBLISHED-TTL:PT1H'];
  const body = [...head, ...ev, 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
  const file = pname.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'calendario';
  return new Response(req.method === 'HEAD' ? null : body, { status: 200, headers: { ...CORS, 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': `inline; filename="${file}.ics"`, 'Cache-Control': 'no-cache, max-age=0' } });
});
