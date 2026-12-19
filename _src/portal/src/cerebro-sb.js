// Cérebro: a ligação ao Supabase e pequenas ajudas, sem nada do Studio.
// A base de dados é a do projeto BlackCat (esquema "studio", tabelas cerebro_*), mas a página e a sessão são à parte.
import { createClient } from '@supabase/supabase-js';

const URL = 'https://cwdjpcebyhwcdwwwazev.supabase.co';
const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3ZGpwY2VieWh3Y2R3d3dhemV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEyOTY2OTAsImV4cCI6MjEwNjg3MjY5MH0.DFbKb-gldkWnOwSsZZGosMBHMkws7WJEcj_bZLEA7iY';
export const sb = createClient(URL, ANON, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'cerebro-auth' }, db: { schema: 'studio' } });

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = (sel, root = document) => root.querySelector(sel);
let tt = 0;
export function toast(msg, ms = 2600) {
  const el = $('#toast'); if (!el) return;
  el.textContent = msg; el.hidden = false; clearTimeout(tt); tt = setTimeout(() => (el.hidden = true), ms);
}
