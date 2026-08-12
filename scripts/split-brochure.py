import pathlib

import pymupdf

PDF = pathlib.Path(
    r"c:\Users\ravik\Downloads\Monark Brochure_13x10_AW_V2_Path_compressed (1).pdf"
)
OUT = pathlib.Path(r"c:\Users\ravik\Documents\monark\monark\.brochure-pages")
OUT.mkdir(exist_ok=True)

DPI = 200
doc = pymupdf.open(PDF)

for i, page in enumerate(doc, start=1):
    rect = page.rect
    mid = rect.x0 + rect.width / 2
    halves = {
        "L": pymupdf.Rect(rect.x0, rect.y0, mid, rect.y1),
        "R": pymupdf.Rect(mid, rect.y0, rect.x1, rect.y1),
    }
    for tag, clip in halves.items():
        pix = page.get_pixmap(dpi=DPI, clip=clip)
        dest = OUT / f"s{i:02d}{tag}.png"
        pix.save(dest)
        print(f"{dest.name} {pix.width}x{pix.height}")
