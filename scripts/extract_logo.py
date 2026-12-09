import pymupdf
import os

doc = pymupdf.open('Company Profile.Designium.pdf')
out_dir = 'scripts/extracted_logos'
os.makedirs(out_dir, exist_ok=True)

# Extract specific image xrefs
for xref in [6, 8, 20, 22]:
    img = doc.extract_image(xref)
    ext = img['ext']
    filename = f"{out_dir}/img_xref_{xref}.{ext}"
    with open(filename, 'wb') as f:
        f.write(img['image'])
    print(f"Saved {filename}: {img['width']}x{img['height']}, {ext}")

# Also render page 1 and page 70 at high resolution (e.g. 600 dpi, scale = 600/72 = 8.333)
mat = pymupdf.Matrix(600 / 72, 600 / 72)
pix1 = doc[0].get_pixmap(matrix=mat, alpha=False)
pix1.save(f"{out_dir}/page_1_600dpi.png")
print("Saved page 1 at 600dpi:", pix1.width, pix1.height)

pix70 = doc[len(doc)-1].get_pixmap(matrix=mat, alpha=False)
pix70.save(f"{out_dir}/page_70_600dpi.png")
print("Saved page 70 at 600dpi:", pix70.width, pix70.height)
