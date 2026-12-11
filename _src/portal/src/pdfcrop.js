import { esc, toast } from './lib.js';

// Fotos que vieram de um PDF (ex.: board exportado do Milanote) e ainda não foram carregadas.
// Cada item guarda onde estava no PDF (bbox, em pontos). Ao escolher o PDF original, cada recorte é desenhado
// no próprio browser e entregue a save(blob, w, h) — nada passa por outro sítio.
// pdfCropBar(host, { todo: [{ bbox, px?, save }], what: ['foto', 'fotos'], onDone })
export function pdfCropBar(host, { todo, what = ['foto', 'fotos'], onDone }) {
  host.querySelector(':scope > .pdf-fill')?.remove();
  if (!todo.length) return;
  const bar = document.createElement('div'); bar.className = 'pdf-fill pdf-fill-inline';
  bar.innerHTML = `<span>Faltam <b>${todo.length}</b> ${esc(todo.length === 1 ? what[0] : what[1])}. Escolhe o PDF original (o que foi exportado do Milanote) para as carregar.</span><button type="button" class="btn primary sm" data-pdfpick>Escolher o PDF…</button>`;
  host.prepend(bar);
  bar.querySelector('[data-pdfpick]').onclick = () => {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/pdf,.pdf';
    inp.onchange = () => inp.files[0] && run(inp.files[0]);
    inp.click();
  };
  async function run(file) {
    const msg = bar.querySelector('span'); bar.querySelector('[data-pdfpick]').disabled = true;
    let done = 0, failed = 0;
    const show = () => { msg.innerHTML = `A carregar do PDF… <b>${done}</b> de ${todo.length}${failed ? ` · ${failed} falharam` : ''}. Não feches esta página.`; };
    show();
    try {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
      const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
      const page = await doc.getPage(1);
      const base = page.getViewport({ scale: 1 });
      for (const it of todo) {
        const [x0, y0, x1, y1] = it.bbox; const bw = x1 - x0, bh = y1 - y0;
        if (x1 > base.width + 2 || y1 > base.height + 2) { failed++; show(); continue; } // não é este PDF
        const k = Math.min(6, (it.px || 900) / Math.max(bw, bh));
        const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(bw * k)); cv.height = Math.max(1, Math.round(bh * k));
        const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
        await page.render({ canvasContext: ctx, viewport: page.getViewport({ scale: k, offsetX: -x0 * k, offsetY: -y0 * k }) }).promise;
        const blob = await new Promise((r) => cv.toBlob(r, 'image/webp', 0.82));
        const w = cv.width, h = cv.height; cv.width = cv.height = 0;
        try { await it.save(blob, w, h); done++; } catch { failed++; }
        show();
      }
      page.cleanup(); doc.destroy();
    } catch (e) { toast('Não consegui ler este PDF: ' + (e.message || e)); }
    if (failed) toast(`${done} carregadas, ${failed} falharam. Podes tentar outra vez com o mesmo PDF.`); else toast(`Pronto: ${done} carregadas.`);
    onDone?.();
  }
}
