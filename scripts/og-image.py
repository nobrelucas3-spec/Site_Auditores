#!/usr/bin/env python3
"""Gera a imagem de prévia (WhatsApp, redes sociais) de uma matéria.

Uso: python3 scripts/og-image.py <id-da-materia> <foto> [top|center|bottom]

Grava public/og/<id>.jpg em 1200x630 e leve (o WhatsApp costuma não mostrar
fotos pesadas). O build (scripts/og-pages.ts) usa esse arquivo quando existe;
sem ele, usa a própria foto da matéria. Vale rodar quando a foto passa de
~300 KB ou não é horizontal.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

W, H = 1200, 630


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    item_id, src = sys.argv[1], sys.argv[2]
    position = sys.argv[3] if len(sys.argv) > 3 else 'center'
    centering = {'top': (0.5, 0.2), 'bottom': (0.5, 0.8)}.get(position, (0.5, 0.5))

    im = ImageOps.exif_transpose(Image.open(src))
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        bg = Image.new('RGB', im.size, 'white')
        bg.paste(im, mask=im.split()[-1])
        im = bg
    im = ImageOps.fit(im.convert('RGB'), (W, H), Image.LANCZOS, centering=centering)

    out = Path(__file__).resolve().parent.parent / 'public' / 'og' / f'{item_id}.jpg'
    out.parent.mkdir(parents=True, exist_ok=True)
    quality = 85
    while True:
        im.save(out, 'JPEG', quality=quality, optimize=True, progressive=True)
        if out.stat().st_size <= 250_000 or quality <= 60:
            break
        quality -= 5
    print(f'{out.relative_to(Path.cwd()) if out.is_relative_to(Path.cwd()) else out}: {out.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
