import pymupdf
import json

doc = pymupdf.open('Company Profile.Designium.pdf')
print('Total pages:', len(doc))
for pno in [0, 1, 2, len(doc)-1]:
    page = doc[pno]
    print(f"\n--- Page {pno+1} (rect: {page.rect}) ---")
    imgs = page.get_images()
    print(f"Images count: {len(imgs)}")
    for idx, img in enumerate(imgs):
        xref = img[0]
        base_img = doc.extract_image(xref)
        print(f"  Img {idx}: xref={xref}, ext={base_img['ext']}, w={base_img['width']}, h={base_img['height']}")
    drawings = page.get_drawings()
    print(f"Vector drawings count: {len(drawings)}")
    text = page.get_text()
    for line in text.splitlines()[:10]:
        print("  Text line:", line)
