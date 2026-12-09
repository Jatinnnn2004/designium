import numpy as np
from PIL import Image

def extract_transparent(img_path, out_png, out_webp, light_png=None, light_webp=None, fg_color=(46, 26, 14), light_fg_color=(247, 244, 241)):
    im = Image.open(img_path).convert('RGB')
    arr = np.array(im).astype(float)
    
    # Estimate background from corners
    corners = np.concatenate([
        arr[:30, :30].reshape(-1, 3),
        arr[:30, -30:].reshape(-1, 3),
        arr[-30:, :30].reshape(-1, 3),
        arr[-30:, -30:].reshape(-1, 3)
    ], axis=0)
    bg = corners.mean(axis=0)
    print(f"Detected background: {bg}")
    
    # Calculate difference from background
    # Background is light (around 220), foreground is dark (around 5-15)
    # Luminance formula: 0.299 R + 0.587 G + 0.114 B
    lum = 0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]
    bg_lum = 0.299 * bg[0] + 0.587 * bg[1] + 0.114 * bg[2]
    
    # Alpha is proportional to how much darker than bg it is
    # Darkest points have lum near 5..20 (alpha = 1.0)
    # Background has lum near bg_lum (alpha = 0.0)
    # We can set low threshold and high threshold
    high_thresh = bg_lum - 8.0  # background threshold
    low_thresh = 40.0           # fully opaque threshold
    
    alpha = (high_thresh - lum) / (high_thresh - low_thresh)
    alpha = np.clip(alpha, 0.0, 1.0)
    
    # Apply smoothstep for crisp yet anti-aliased edges
    alpha = alpha * alpha * (3 - 2 * alpha)
    
    # Clean noise near 0
    alpha[alpha < 0.015] = 0.0
    
    # Find bounding box where alpha > 0.05
    y_idx, x_idx = np.where(alpha > 0.05)
    if len(y_idx) > 0:
        ymin, ymax = y_idx.min(), y_idx.max()
        xmin, xmax = x_idx.min(), x_idx.max()
        pad = 20
        ymin = max(0, ymin - pad)
        ymax = min(im.height, ymax + pad)
        xmin = max(0, xmin - pad)
        xmax = min(im.width, xmax + pad)
    else:
        ymin, ymax, xmin, xmax = 0, im.height, 0, im.width
        
    alpha_cropped = alpha[ymin:ymax, xmin:xmax]
    
    # Create dark chocolate version (variant b / default)
    h, w = alpha_cropped.shape
    dark_rgba = np.zeros((h, w, 4), dtype=np.uint8)
    dark_rgba[:, :, 0] = fg_color[0]
    dark_rgba[:, :, 1] = fg_color[1]
    dark_rgba[:, :, 2] = fg_color[2]
    dark_rgba[:, :, 3] = (alpha_cropped * 255).astype(np.uint8)
    
    dark_img = Image.fromarray(dark_rgba, 'RGBA')
    dark_img.save(out_png)
    dark_img.save(out_webp, 'WEBP', quality=95)
    print(f"Saved dark logo: {out_png} ({w}x{h})")
    
    # Create light / off-white version (variant a)
    if light_png:
        light_rgba = np.zeros((h, w, 4), dtype=np.uint8)
        light_rgba[:, :, 0] = light_fg_color[0]
        light_rgba[:, :, 1] = light_fg_color[1]
        light_rgba[:, :, 2] = light_fg_color[2]
        light_rgba[:, :, 3] = (alpha_cropped * 255).astype(np.uint8)
        
        light_img = Image.fromarray(light_rgba, 'RGBA')
        light_img.save(light_png)
        if light_webp:
            light_img.save(light_webp, 'WEBP', quality=95)
        print(f"Saved light logo: {light_png} ({w}x{h})")

if __name__ == '__main__':
    # Test on D mark
    extract_transparent(
        'scripts/extracted_logos/d_mark_raw.png',
        'scripts/extracted_logos/d_mark_dark.png',
        'scripts/extracted_logos/d_mark_dark.webp',
        'scripts/extracted_logos/d_mark_light.png',
        'scripts/extracted_logos/d_mark_light.webp'
    )
    
    # Test on full logo mark + wordmark
    extract_transparent(
        'scripts/extracted_logos/full_name_raw.png',
        'scripts/extracted_logos/logo_dark.png',
        'scripts/extracted_logos/logo_dark.webp',
        'scripts/extracted_logos/logo_light.png',
        'scripts/extracted_logos/logo_light.webp'
    )
