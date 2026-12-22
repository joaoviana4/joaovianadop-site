"""Fotos de uma sala -> ficheiro .splat a escala real, para abrir no PORTAL Studio (mapa de luz > Mais > Scan do decor).
Usa o MapAnything, da Meta, na versao com licenca Apache 2.0. As fotos nao saem deste computador."""
import os, sys, tempfile, shutil
os.environ.setdefault("PYTORCH_CUDA_ALLOC_CONF", "expandable_segments:True")
import numpy as np
from PIL import Image, ImageOps

EXT = (".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".tif", ".tiff")
MAX_FOTOS, PASSO, MAX_PONTOS = 40, 0.012, 1_500_000


def escolher(args):
    if len(args) == 1 and os.path.isdir(args[0]):
        pasta = args[0]
        fotos = sorted(os.path.join(pasta, f) for f in os.listdir(pasta) if f.lower().endswith(EXT))
    else:
        fotos = [f for f in args if f.lower().endswith(EXT)]
        pasta = os.path.dirname(os.path.abspath(fotos[0])) if fotos else "."
    if len(fotos) > MAX_FOTOS:  # reparte pela sala toda em vez de cortar o fim
        fotos = [fotos[round(i * (len(fotos) - 1) / (MAX_FOTOS - 1))] for i in range(MAX_FOTOS)]
    return pasta, fotos


def preparar(fotos, tmp):
    try:
        from pillow_heif import register_heif_opener
        register_heif_opener()
    except ImportError:
        pass
    out = []
    for i, f in enumerate(fotos):
        try:
            im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
        except Exception as e:
            print(f"  nao abri {os.path.basename(f)}: {e}")
            continue
        im.thumbnail((1600, 1600))
        p = os.path.join(tmp, f"{i:03d}.jpg")
        im.save(p, quality=95)
        out.append(p)
    return out


def juntar(previsoes):
    """Junta os pontos de todas as fotos: um por cubinho de 12 mm, com a cor media."""
    P, C = [], []
    for v in previsoes:
        pts = v["pts3d"][0].float().cpu().numpy().reshape(-1, 3)
        cor = v["img_no_norm"][0].float().cpu().numpy().reshape(-1, 3)
        ok = v["mask"][0].cpu().numpy().reshape(-1).astype(bool) & np.isfinite(pts).all(1)
        conf = v["conf"][0].float().cpu().numpy().reshape(-1)
        if ok.any():
            ok &= conf >= np.percentile(conf[ok], 15)
        P.append(pts[ok]); C.append(cor[ok])
    P, C = np.concatenate(P), np.concatenate(C)
    if len(P) < 3000:
        raise SystemExit("Nao consegui reconstruir a sala com estas fotos.")
    P = P * np.array([1, -1, -1], np.float32)  # o modelo tem o y para baixo
    passo = PASSO
    while True:
        k = np.floor(P / passo).astype(np.int64)
        k -= k.min(0)
        d = k.max(0) + 1
        _, inv, n = np.unique(k[:, 0] * d[1] * d[2] + k[:, 1] * d[2] + k[:, 2], return_inverse=True, return_counts=True)
        inv = inv.reshape(-1)
        if len(n) <= MAX_PONTOS:
            break
        passo *= 1.25
    m = lambda A: np.stack([np.bincount(inv, A[:, j], len(n)) / n for j in range(3)], 1)
    P2, C2 = m(P), m(C)
    if n.max() > 1 and (n > 1).sum() > 20000:  # pontos sozinhos sao quase sempre ruido
        P2, C2 = P2[n > 1], C2[n > 1]
    return P2.astype(np.float32), np.clip(C2 * 255, 0, 255).astype(np.uint8), passo


def gravar(caminho, P, C, passo):
    a = np.zeros(len(P), dtype=[("p", "<f4", 3), ("s", "<f4", 3), ("c", "u1", 4), ("q", "u1", 4)])
    a["p"], a["s"] = P, passo * 0.6
    a["c"][:, :3], a["c"][:, 3] = C, 255
    a["q"] = (255, 128, 128, 128)
    a.tofile(caminho)


def main():
    pasta, fotos = escolher(sys.argv[1:])
    if len(fotos) < 3:
        raise SystemExit("Arrasta para cima do MEDIR SALA uma pasta com pelo menos 3 fotos da sala (o ideal sao 15 a 30).")
    import torch
    from mapanything.models import MapAnything
    from mapanything.utils.image import load_images
    if not torch.cuda.is_available():
        print("Aviso: nao encontrei a placa NVIDIA. Vai funcionar, mas muito devagar.")
    dev = "cuda" if torch.cuda.is_available() else "cpu"
    tmp = tempfile.mkdtemp(prefix="medidor-")
    try:
        print(f"A preparar {len(fotos)} fotos...")
        fs = preparar(fotos, tmp)
        print("A abrir o modelo (na primeira vez descarrega alguns GB)...")
        model = MapAnything.from_pretrained("facebook/map-anything-apache").to(dev)
        print("A medir a sala...")
        with torch.no_grad():
            r = model.infer(load_images(fs), memory_efficient_inference=True, minibatch_size=1, use_amp=dev == "cuda",
                            amp_dtype="bf16", apply_mask=True, mask_edges=True)
        P, C, passo = juntar(r)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    out = os.path.join(pasta, "sala.splat")
    gravar(out, P, C, passo)
    print(f"\nPronto: {out}\n{len(P)} pontos. Abre este ficheiro no Studio: mapa de luz > Mais > Scan do decor.")


if __name__ == "__main__":
    main()
