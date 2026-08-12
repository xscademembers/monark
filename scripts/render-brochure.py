import pathlib
import sys

import pymupdf

PDF = pathlib.Path(
    r"c:\Users\ravik\Downloads\Monark Brochure_13x10_AW_V2_Path_compressed (1).pdf"
)
OUT = pathlib.Path(r"c:\Users\ravik\Documents\monark\monark\.brochure-pages")
OUT.mkdir(exist_ok=True)

doc = pymupdf.open(PDF)
print(f"pages: {doc.page_count}")

total_text = 0
for i, page in enumerate(doc, start=1):
    text = page.get_text().strip()
    total_text += len(text)
    print(f"page {i}: rect={page.rect} text_chars={len(text)} images={len(page.get_images())}")

print(f"TOTAL TEXT CHARS: {total_text}")

dpi = int(sys.argv[1]) if len(sys.argv) > 1 else 140
for i, page in enumerate(doc, start=1):
    pix = page.get_pixmap(dpi=dpi)
    dest = OUT / f"page-{i:02d}.png"
    pix.save(dest)
    print(f"wrote {dest.name} {pix.width}x{pix.height}")
