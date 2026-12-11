import { sb, state, esc, toast, modal, initials, avImg, ICON } from './lib.js';

// Foto de perfil: escolhe-se uma imagem, corta-se ao centro em quadrado e reduz-se para 320 px (webp),
// para ocupar pouco (≈20–40 kB). Fica no armazenamento público "avatars", na pasta da própria conta.
const SIZE = 320;
async function squareWebp(file) {
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const s = Math.min(bmp.width, bmp.height); const c = document.createElement('canvas'); c.width = c.height = SIZE;
  c.getContext('2d').drawImage(bmp, (bmp.width - s) / 2, (bmp.height - s) / 2, s, s, 0, 0, SIZE, SIZE);
  return new Promise((res) => c.toBlob((b) => res(b), 'image/webp', 0.85));
}
async function removeOld(keep) {
  const { data } = await sb.storage.from('avatars').list(state.user.id);
  const old = (data || []).map((f) => `${state.user.id}/${f.name}`).filter((x) => x !== keep);
  if (old.length) await sb.storage.from('avatars').remove(old);
}
async function save(url) {
  const { error } = await sb.from('profiles').update({ avatar_url: url }).eq('id', state.user.id);
  if (error) throw error;
  state.profile.avatar_url = url;
}

export function avatarModal(after) {
  const p = state.profile;
  const draw = () => `<h2>Foto de perfil</h2>
    <div class="av-edit"><span class="avatar xl" style="--c:${esc(p.color)}${avImg(p)}">${esc(initials(p.display_name))}</span>
      <p class="muted small">Aparece no teu círculo em todo o lado: equipas, tarefas, atividade e quem está a ver cada página. Uma foto quadrada ou de rosto fica melhor; é cortada ao centro.</p></div>
    <div class="row wrap-gap"><button type="button" class="btn primary" data-pick>${ICON.image} ${p.avatar_url ? 'Mudar a foto' : 'Escolher foto'}</button>${p.avatar_url ? `<button type="button" class="btn ghost danger-text" data-rm>${ICON.trash} Tirar a foto</button>` : ''}</div>
    <div class="row end"><button type="button" class="btn ghost" data-close>Fechar</button></div>`;
  const m = modal(`<div data-av>${draw()}</div>`);
  const box = m.el.querySelector('[data-av]');
  const bind = () => {
    box.querySelector('[data-pick]').addEventListener('click', () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = async () => {
        const f = inp.files[0]; if (!f) return;
        const btn = box.querySelector('[data-pick]'); btn.disabled = true; btn.textContent = 'A carregar…';
        try {
          const blob = await squareWebp(f);
          const path = `${state.user.id}/${Date.now()}.webp`;
          const { error } = await sb.storage.from('avatars').upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000' });
          if (error) throw error;
          await save(sb.storage.from('avatars').getPublicUrl(path).data.publicUrl);
          removeOld(path).catch(() => {});
          toast('Foto de perfil guardada.'); box.innerHTML = draw(); bind(); after?.();
        } catch (e) { toast('Não foi possível guardar a foto: ' + (e.message || e)); btn.disabled = false; btn.textContent = 'Escolher foto'; }
      };
      inp.click();
    });
    box.querySelector('[data-rm]')?.addEventListener('click', async () => {
      try { await save(null); removeOld(null).catch(() => {}); toast('Foto tirada.'); box.innerHTML = draw(); bind(); after?.(); } catch (e) { toast(e.message); }
    });
  };
  bind();
}
