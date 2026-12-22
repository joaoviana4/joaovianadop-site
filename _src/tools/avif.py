"""Versões AVIF das fotografias do site, ao lado dos JPG (que ficam: reserva para browsers antigos e imagem de partilha).
Uso, na raiz do repositório: python3 _src/tools/avif.py   (só faz as que faltam ou cujo JPG mudou)
Só miniaturas. As fotografias que se veem em grande (projetos e livro da Nazaré) nunca passam por aqui."""
import glob, os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
G = [('assets/thumbs/*.jpg', 72), ('nazare/th/*.jpg', 72)]  # só miniaturas: as fotografias vistas em grande ficam nos JPG originais
def one(a):
    p, q = a; o = p[:-4] + '.avif'
    if not (os.path.exists(o) and os.path.getmtime(o) >= os.path.getmtime(p)):
        im = Image.open(p); im.convert('RGB').save(o + '.t', 'AVIF', quality=q, speed=7, **({'icc_profile': im.info['icc_profile']} if im.info.get('icc_profile') else {})); os.replace(o + '.t', o)
    return p.split('/')[0] + '/' + p.split('/')[1], os.path.getsize(p), os.path.getsize(o)
if __name__ == '__main__':
    L = [(p, q) for g, q in G for p in sorted(glob.glob(g))]; T = {}
    with ProcessPoolExecutor() as ex:
        for k, a, b in ex.map(one, L, chunksize=4): x = T.setdefault(k, [0, 0, 0]); x[0] += 1; x[1] += a; x[2] += b
    for k, (n, a, b) in T.items(): print(f'{k:18} {n:4}  {a/1e6:6.1f} MB → {b/1e6:6.1f} MB  ({100*b/a:.0f}%)')
