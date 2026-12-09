import matplotlib.pyplot as plt
import numpy as np
from PIL import Image

def path_to_svg_d(mpl_path, step=2):
    verts = mpl_path.vertices
    codes = mpl_path.codes
    
    parts = []
    N = len(verts)
    for i in range(N):
        code = codes[i]
        if code == 1:
            parts.append(f"M {verts[i][0]:.1f} {verts[i][1]:.1f}")
        elif code == 2:
            if i % step == 0 or i == N - 1 or codes[min(N-1, i+1)] != 2:
                parts.append(f"L {verts[i][0]:.1f} {verts[i][1]:.1f}")
        elif code == 79:
            parts.append("Z")
    return " ".join(parts)

def generate_svgs():
    # 1. D mark SVG
    im_d = Image.open('public/images/brand/logo-d-mark-dark.png')
    alpha_d = np.array(im_d)[:, :, 3]
    h_d, w_d = alpha_d.shape
    
    fig, ax = plt.subplots()
    cs_d = ax.contour(alpha_d > 80, levels=[0.5])
    path_d = cs_d.get_paths()[0]
    plt.close(fig)
    
    d_str = path_to_svg_d(path_d, step=2)
    
    svg_d_content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w_d} {h_d}" fill="currentColor" aria-hidden="true">
  <path d="{d_str}" fill-rule="evenodd" />
</svg>'''
    
    with open('public/images/brand/logo-d-mark.svg', 'w') as f:
        f.write(svg_d_content)
    print(f"Generated public/images/brand/logo-d-mark.svg ({w_d}x{h_d}) with {len(d_str)} chars")

    # 2. Full Logo SVG (D mark + wordmark)
    im_logo = Image.open('public/images/brand/logo-dark.png')
    alpha_logo = np.array(im_logo)[:, :, 3]
    h_l, w_l = alpha_logo.shape
    
    fig2, ax2 = plt.subplots()
    cs_l = ax2.contour(alpha_logo > 80, levels=[0.5])
    path_l = cs_l.get_paths()[0]
    plt.close(fig2)
    
    logo_str = path_to_svg_d(path_l, step=2)
    
    svg_logo_content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w_l} {h_l}" fill="currentColor" aria-label="DESIGNIUM Logo">
  <path d="{logo_str}" fill-rule="evenodd" />
</svg>'''
    
    with open('public/images/brand/logo.svg', 'w') as f:
        f.write(svg_logo_content)
    print(f"Generated public/images/brand/logo.svg ({w_l}x{h_l}) with {len(logo_str)} chars")

if __name__ == '__main__':
    generate_svgs()
