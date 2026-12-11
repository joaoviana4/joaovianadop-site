import { zipSync, strToU8 } from 'fflate';
import { sb, esc, toast, modal, ICON } from './lib.js';

// Exportar projeto: um ZIP com TODOS os dados do projeto (dados.json) e todos os ficheiros que lá estão
// (fotografias, PDFs, referências; e as fotografias do Viewfinder ligadas ao projeto). Serve de cópia de segurança
// que fica do lado de quem exporta (PC, Drive, disco). Os dados vêm de studio.export_project, que respeita as
// permissões de quem exporta: sai tudo o que essa pessoa já vê no Studio.

const VF = 'vf:';
// nome do ficheiro só com letras simples (sem acentos): alguns browsers e discos estragam nomes com acentos
const safe = (s) => String(s || 'projeto').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x20-\x7e]+/g, '').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'projeto';
const today = () => new Date().toISOString().slice(0, 10);
const mb = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(n / 1024))} kB`);
const LAST = 'portal-last-export';

export function lastExport(id) { try { return JSON.parse(localStorage.getItem(LAST) || '{}')[id] || null; } catch { return null; } }
function setLastExport(id) { try { const m = JSON.parse(localStorage.getItem(LAST) || '{}'); m[id] = new Date().toISOString(); localStorage.setItem(LAST, JSON.stringify(m)); } catch { /* nada */ } }

// todos os caminhos 'vf:…' que aparecem nos dados (ex.: imagens do storyboard que vieram do Viewfinder)
function vfRefs(v, out = new Set()) {
  if (typeof v === 'string') { if (v.startsWith(VF) && v.length > 3) out.add(v); }
  else if (Array.isArray(v)) v.forEach((x) => vfRefs(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => vfRefs(x, out));
  return out;
}

export function exportProject(p) {
  const last = lastExport(p.id);
  const m = modal(`<h2>Exportar projeto</h2>
    <p class="muted small">Descarrega um ZIP com <b>todos os dados</b> de "${esc(p.name)}" (boards, notas, tarefas, cenas, planos, elenco, locais, orçamento…) e <b>todos os ficheiros</b> que lá estão. Guarda-o no teu computador, num disco ou no Drive: é a tua cópia de segurança.</p>
    ${last ? `<p class="muted small">Última cópia feita neste computador: ${esc(new Date(last).toLocaleString('pt-PT', { dateStyle: 'medium', timeStyle: 'short' }))}.</p>` : ''}
    <form class="stack" data-exf>
      <label class="check"><input type="checkbox" name="vf" checked> Incluir as fotografias do Viewfinder ligadas ao projeto</label>
      <div class="exp-prog" hidden><div class="exp-bar"><i></i></div><p class="small" data-exmsg>A preparar…</p></div>
      <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary" data-exgo>${ICON.download} Exportar</button></div>
    </form>`);
  const form = m.el.querySelector('[data-exf]');
  const prog = m.el.querySelector('.exp-prog'), bar = m.el.querySelector('.exp-bar i'), msg = m.el.querySelector('[data-exmsg]');
  let stop = false;
  m.el.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => { stop = true; }));
  const say = (t, f) => { msg.textContent = t; if (f != null) bar.style.width = `${Math.round(f * 100)}%`; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const withVf = form.elements.vf.checked;
    form.querySelector('[data-exgo]').disabled = true; form.elements.vf.disabled = true; prog.hidden = false;
    try {
      say('A juntar os dados do projeto…', 0.02);
      const { data, error } = await sb.rpc('export_project', { p: p.id });
      if (error) throw new Error(error.message);
      if (stop) return;

      // ficheiros: os da pasta do projeto + os do Viewfinder
      const files = (data._files || []).map((f) => ({ src: f.name, bucket: 'studio-files', key: f.name, zip: `ficheiros/${f.name}`, size: f.size || 0 }));
      if (withVf) {
        const vfIds = [...new Set((data.projects || []).map((x) => x.vf_project_id).filter(Boolean))];
        if (vfIds.length) {
          const { data: ph } = await sb.schema('public').from('photos').select('*').in('project_id', vfIds).eq('deleted', false);
          if (ph?.length) data.viewfinder_photos = ph;
          (ph || []).forEach((x) => x.storage_path && vfRefs(VF + x.storage_path, data._vf || (data._vf = new Set())));
        }
        const refs = vfRefs(data, data._vf || new Set()); delete data._vf;
        refs.forEach((r) => files.push({ src: r, bucket: 'photos', key: r.slice(3), zip: `viewfinder/${r.slice(3)}`, size: 0 }));
      }
      const seen = new Set(); const list = files.filter((f) => !seen.has(f.zip) && seen.add(f.zip));

      // descarregar (4 de cada vez)
      const out = {}; const failed = []; let done = 0, bytes = 0;
      const one = async (f) => {
        if (stop) return;
        try {
          const { data: blob, error: er } = await sb.storage.from(f.bucket).download(f.key);
          if (er || !blob) throw new Error(er?.message || 'sem ficheiro');
          const u8 = new Uint8Array(await blob.arrayBuffer());
          out[f.zip] = [u8, { level: 0 }]; bytes += u8.length;
        } catch (err) { failed.push({ file: f.src, error: String(err?.message || err) }); }
        done++; say(`A descarregar ficheiros: ${done} de ${list.length} (${mb(bytes)})`, 0.05 + 0.85 * (done / Math.max(1, list.length)));
      };
      const queue = [...list];
      await Promise.all(Array.from({ length: Math.min(4, queue.length) }, async () => { while (queue.length && !stop) await one(queue.shift()); }));
      if (stop) return;

      say('A montar o ZIP…', 0.93);
      data._files_failed = failed;
      const name = safe(p.name);
      out['dados.json'] = [strToU8(JSON.stringify(data, null, 2)), { level: 6 }];
      out['LEIA-ME.txt'] = [strToU8(readme(p, data, list.length - failed.length, failed, bytes)), { level: 6 }];
      const zip = zipSync(out);
      const url = URL.createObjectURL(new Blob([zip], { type: 'application/zip' }));
      const a = document.createElement('a'); a.href = url; a.download = `PORTAL - ${name} - ${today()}.zip`; a.rel = 'noopener'; a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 1000);
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      setLastExport(p.id);
      say(`Pronto: ${list.length - failed.length} ficheiros e os dados todos (${mb(zip.length)}).${failed.length ? ` ${failed.length} ficheiro(s) não vieram: estão listados no LEIA-ME.` : ''}`, 1);
      form.querySelector('[data-exgo]').hidden = true;
      m.el.querySelector('[data-close].btn')?.replaceChildren(document.createTextNode('Fechar'));
      toast(failed.length ? `Exportado, mas ${failed.length} ficheiro(s) falharam (ver LEIA-ME).` : 'Cópia do projeto descarregada.');
    } catch (err) {
      say(`Não deu para exportar: ${err?.message || err}`, 0);
      form.querySelector('[data-exgo]').disabled = false; form.elements.vf.disabled = false;
    }
  });
}

function readme(p, data, nFiles, failed, bytes) {
  const tables = Object.keys(data).filter((k) => !k.startsWith('_') && Array.isArray(data[k])).map((k) => `  - ${k}: ${data[k].length}`).join('\n');
  return `PØRTAL Studio — cópia do projeto "${p.name}"
Exportado a ${new Date().toLocaleString('pt-PT')}.

O que está aqui
- dados.json: todos os dados do projeto, tal como estão no Studio (cada tabela com as suas linhas, com os ids originais).
- ficheiros/: os ficheiros guardados no projeto (${nFiles} ficheiros, ${mb(bytes)} no total, incluindo o Viewfinder).
- viewfinder/: as fotografias do Viewfinder ligadas ao projeto (se escolheste incluí-las).

Linhas por tabela
${tables}

Para recuperar
Guarda este ZIP num sítio seguro (o teu computador e mais um sítio: disco externo ou Drive).
Se alguma coisa se perder no Studio, este ficheiro tem tudo o que é preciso para a repor: os ids são os originais.
${failed.length ? `\nFicheiros que não vieram (${failed.length})\n${failed.map((f) => `- ${f.file}: ${f.error}`).join('\n')}\n` : ''}`;
}
