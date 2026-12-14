import { sb, toast } from './lib.js';
import { stagesOn, setStages, setSelPhase, phasesOf, toolKey } from './phases.js';

// Etapa Brainstorm: ao ligá-la, o projeto ganha (se ainda não tiver nada nessa etapa) um board livre para ideias, o brainstorm de cenas
// e um board "Tarefas por tema" com colunas de temas, como no Milanote. Tudo fica só na etapa Brainstorm.
const rid = () => (crypto.randomUUID ? crypto.randomUUID() : 'c' + Math.random().toString(36).slice(2, 12));
export const TOPIC_COLORS = ['#f97316', '#4f6ef7', '#ec4899', '#38bdf8', '#34d399', '#a78bfa', '#facc15', '#f43f5e'];
export const defaultTopics = () => ({ cols: ['Urgente', 'Personagem', 'Orçamento', 'Estrutura', 'Logística'].map((title, i) => ({ id: rid(), title, color: TOPIC_COLORS[i] })) });

export async function seedBrainstorm(p) {
  const { data: boards } = await sb.from('boards').select('id, kind, parent_id').eq('project_id', p.id);
  if ((boards || []).some((b) => !b.parent_id && phasesOf(p, toolKey(b), b.kind).includes('brain'))) return;
  const n = (boards || []).length;
  const { data: rows, error } = await sb.from('boards').insert([
    { project_id: p.id, title: 'Ideias', kind: 'board', position: n, data: {} },
    { project_id: p.id, title: 'Questões a resolver', kind: 'topics', position: n + 1, data: defaultTopics() },
    { project_id: p.id, title: 'Brainstorm', kind: 'estrutura', position: n + 2, data: { scenes: [] } },
  ]).select('id, kind');
  if (error) return toast(error.message);
  const phases = { ...(p.layouts?.phases || {}) };
  (rows || []).forEach((b) => { phases[toolKey(b)] = ['brain']; });
  const layouts = { ...(p.layouts || {}), phases };
  const { error: e2 } = await sb.from('projects').update({ layouts }).eq('id', p.id);
  if (!e2) p.layouts = layouts;
}

export async function addBrainstorm(p) {
  if (!(await setStages(p, [...stagesOn(p), 'brain']))) return false;
  await seedBrainstorm(p);
  setSelPhase(p, 'brain');
  toast('O Brainstorm juntou-se ao projeto.');
  return true;
}
