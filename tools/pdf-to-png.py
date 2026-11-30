"""Convierte secret/pdf/*.pdf en secret/img/<nombre>-<n>.jpg (para ver el QR dentro de la app)."""
import sys
from pathlib import Path
import pymupdf as fitz

root = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
src, dst = root / 'secret' / 'pdf', root / 'secret' / 'img'
dst.mkdir(parents=True, exist_ok=True)
for old in [*dst.glob('*.png'), *dst.glob('*.jpg')]:
    old.unlink()
for pdf in sorted(src.glob('*.pdf')):
    doc = fitz.open(pdf)
    for i, page in enumerate(doc, 1):
        pix = page.get_pixmap(dpi=150)
        out = dst / f'{pdf.stem}-{i}.jpg'
        pix.save(out, jpg_quality=82)
        print(out.name, pix.width, 'x', pix.height, out.stat().st_size // 1024, 'KB')
