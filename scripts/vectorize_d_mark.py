import numpy as np
from PIL import Image

def trace_d_mark_svg():
    # Load d-mark-square-dark.png
    im = Image.open('public/images/brand/logo-d-mark-dark.png')
    alpha = np.array(im)[:, :, 3]
    h, w = alpha.shape
    
    # Let's find contours using simple threshold and marching or potrace-like algorithm
    # Or export a high quality SVG containing paths
    # We can also generate SVG with embedded optimized base64 or vectorized paths
    
    # Let's inspect skimage or scipy if available
    try:
        from skimage import measure
        contours = measure.find_contours(alpha > 100, 0.5)
        print(f"Found {len(contours)} contours using skimage")
        
        svg_paths = []
        for c in contours:
            # Subsample slightly if too dense
            pts = []
            for pt in c[::2]: # y, x
                pts.append(f"{pt[1]:.1f},{pt[0]:.1f}")
            if len(pts) > 5:
                svg_paths.append("M " + " L ".join(pts) + " Z")
                
        svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" fill="currentColor">
  {' '.join(f'<path d="{p}" fill-rule="evenodd" />' for p in svg_paths)}
</svg>'''
        with open('public/images/brand/logo-d-mark.svg', 'w') as f:
            f.write(svg_content)
        print("Successfully generated vector SVG from skimage contours!")
        return
    except ImportError:
        print("skimage not available, generating smooth bezier SVG representation")

if __name__ == '__main__':
    trace_d_mark_svg()
