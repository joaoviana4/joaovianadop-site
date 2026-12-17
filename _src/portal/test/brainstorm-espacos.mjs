// Teste: Brainstorm — o espaço depois da secção da esquerda é igual em todas (com imagens grandes e textos compridos nas colunas).
// Teste: Brainstorm — topo compacto com as secções e as cenas, a secção escolhida passa para a esquerda, + com Cena/Secção (dados inventados).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/'; const P = 'f0000000-0000-4000-8000-000000000001'; const now = new Date().toISOString();
const proj = { id: P, community_id: null, name: 'Curta de teste', client: '', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, lead_ids: [], departments: [{ id: 'realizacao', name: 'Realização', color: '#E5484D' }], layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] } };
const T = 'e0000001-0000-4000-8000-000000000000', SB = 'e0000002-0000-4000-8000-000000000000';
const S1 = 's1', S2 = 's2';
const col = (i, title, sec) => ({ id: `c000000${i}-0000-4000-8000-000000000000`, board_id: SB, project_id: P, kind: 'column', x: i * 340, y: 0, w: 300, h: 200, z: 1, data: { title, scene: { chars: [], order: i, section: sec } }, updated_at: now });
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes: [], characters: [], shots: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], project_questions: [],
  boards: [{ id: T, project_id: P, parent_id: null, title: 'Brainstorm', kind: 'estrutura', group_id: 'realizacao', position: 0, created_at: now, updated_at: now, data: { board_id: SB, seeded: true, sections: [{ id: S1, title: 'Introdução' }, { id: S2, title: 'Ato I' }, { id: 's3', title: 'Pessoas' }] } },
    { id: SB, project_id: P, parent_id: T, title: 'Cenas', kind: 'board', position: 0, created_at: now, updated_at: now, data: { scenes_board: true } }],
  board_items: [col(0, 'Abertura', S1), ...[5, 6, 7, 8].map((i) => col(i, 'Pessoa ' + i, 's3'))] };
const long = 'Uma nota comprida sobre a cena, com várias frases seguidas, para ver se o texto empurra a largura da secção quando está tudo numa linha só. '.repeat(3);
const cid = (i) => `c000000${i}-0000-4000-8000-000000000000`;
db.board_items.push({ id: 'n0000001-0000-4000-8000-000000000000', board_id: SB, project_id: P, kind: 'note', x: 0, y: 0, w: 200, h: 100, z: 1, data: { col: cid(0), ci: 0, text: long }, updated_at: now });
[5, 6, 7, 8].forEach((i, k) => {
  db.board_items.push({ id: `i000000${i}-0000-4000-8000-000000000000`, board_id: SB, project_id: P, kind: 'image', x: 0, y: 0, w: 1800, h: 1000, z: 1, data: { col: cid(i), ci: 0, path: `p/big${i}.jpg`, thumb: `p/big${i}.jpg`, w: 1800, h: 1000, caption: 'Retrato' }, updated_at: now });
  db.board_items.push({ id: `n000000${i}-0000-4000-8000-000000000000`, board_id: SB, project_id: P, kind: 'note', x: 0, y: 0, w: 200, h: 100, z: 1, data: { col: cid(i), ci: 1, text: long }, updated_at: now });
});
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: b.parent_id, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
import fs from 'node:fs';
import { png } from './mock.mjs';
const BIG = '/tmp/es-big.png'; fs.writeFileSync(BIG, png(1800, 1000, [90, 120, 160])); // imagem grande inventada
const files = Object.fromEntries([5, 6, 7, 8].map((i) => [`p/big${i}.jpg`, BIG]));
const { b, page, errs } = await launch(db, { rpc, files });
const pg = await page(B + `#/p/${P}/f/${T}`); await pg.setViewportSize({ width: 1440, height: 900 }); await pg.waitForTimeout(4500);
await pg.mouse.move(720, 450); await pg.waitForTimeout(400); // o Brainstorm abre em ecrã inteiro: o rato no canto esquerdo abriria as páginas do projeto
// espaço entre o fim da última coluna da secção da esquerda e a secção seguinte
const gap = () => pg.evaluate(() => {
  const kids = [...document.querySelectorAll('.es-colsz > *')]; const fb = document.querySelector('.es-colsz > .es-secb.focus'); if (!fb) return 'sem foco';
  const cols = [...fb.querySelectorAll('.es-col')]; const lastR = cols.length ? Math.max(...cols.map((c) => c.getBoundingClientRect().right)) : fb.getBoundingClientRect().left;
  const nxt = kids[kids.indexOf(fb) + 1]; return { colunas: cols.length, larguraBloco: Math.round(fb.getBoundingClientRect().width), somaColunas: cols.length ? Math.round(lastR - cols[0].getBoundingClientRect().left) : 0, espaco: nxt ? Math.round(nxt.getBoundingClientRect().left - lastR) : null };
});
for (const [id, nome] of [['s1', 'Introdução'], ['s2', 'Ato I'], ['s3', 'Pessoas']]) {
  await pg.click(`[data-secgo="${id}"]`); await pg.waitForTimeout(1200);
  console.log(nome.padEnd(11), JSON.stringify(await gap()));
}
console.log('erros na página:', JSON.stringify(errs)); await b.close();
