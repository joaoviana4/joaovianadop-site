# Miniaturas das filas da página principal em WebP (≈30% mais leves, sem diferença visível a esse tamanho).
# Uso, a partir da raiz do repositório:  python3 _src/tools/towebp.py
# Gera assets/stills/<projeto>/s/NN.webp ao lado de cada NN.jpg (só os que faltam ou estão desatualizados).
# As fotografias grandes (m/, as completas, capas, miniaturas da grelha) ficam em JPG de propósito:
# o WebP só as torna mais leves alisando o grão de película.
import glob, os
from multiprocessing import Pool
from PIL import Image

def conv(f):
    out = f[:-4] + '.webp'
    if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(f):
        return 0
    im = Image.open(f)
    icc = im.info.get('icc_profile')
    if im.mode not in ('RGB', 'L'):
        im = im.convert('RGB')
    im.save(out, 'WEBP', quality=80, method=6, **({'icc_profile': icc} if icc else {}))
    return 1

if __name__ == '__main__':
    files = glob.glob('assets/stills/*/s/*.jpg')
    with Pool(2) as p:
        n = sum(p.map(conv, files))
    print(f'{n} novas de {len(files)} miniaturas')
