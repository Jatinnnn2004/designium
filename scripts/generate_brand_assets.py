import os
import numpy as np
from PIL import Image

def process_brand_assets():
    # 1. Source image: cropped_logo_raw.png (3846x1513 from 600 dpi PDF render)
    im_full = Image.open('scripts/extracted_logos/cropped_logo_raw.png').convert('RGB')
    arr = np.array(im_full).astype(float)
    
    # Background color estimation
    bg = np.array([221.0, 203.0, 193.0])
    
    # Calculate difference from background
    # Background is light (~200+), text/mark is dark (<30)
    lum = 0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]
    bg_lum = 0.299 * bg[0] + 0.587 * bg[1] + 0.114 * bg[2]
    
    # Compute soft alpha mask
    high_t = bg_lum - 12.0
    low_t = 50.0
    alpha = (high_t - lum) / (high_t - low_t)
    alpha = np.clip(alpha, 0.0, 1.0)
    
    # Smooth step
    alpha = alpha * alpha * (3 - 2 * alpha)
    alpha[alpha < 0.02] = 0.0
    
    # We want two main assets:
    # A. Wordmark (D mark + esignium) - without old tagline, since tagline had 'CONSULTANCY'
    # In cropped_logo_raw: Wordmark is y from 10 to 1220, x from 715 to 3120
    wm_alpha = alpha[15:1210, 715:3125]
    
    # B. D mark alone: y from 15 to 1050, x from 715 to 1625
    d_alpha = alpha[15:1050, 715:1625]
    
    # Crop tightly to non-zero alpha
    def tight_crop(a, pad=20):
        y_idx, x_idx = np.where(a > 0.05)
        ymin, ymax = max(0, y_idx.min() - pad), min(a.shape[0], y_idx.max() + pad)
        xmin, xmax = max(0, x_idx.min() - pad), min(a.shape[1], x_idx.max() + pad)
        return a[ymin:ymax, xmin:xmax]
        
    wm_alpha_tight = tight_crop(wm_alpha, 30)
    d_alpha_tight = tight_crop(d_alpha, 25)
    
    # Make D mark square-padded for favicon / app icon
    dh, dw = d_alpha_tight.shape
    d_max = max(dh, dw) + 60
    d_square = np.zeros((d_max, d_max), dtype=float)
    oy = (d_max - dh) // 2
    ox = (d_max - dw) // 2
    d_square[oy:oy+dh, ox:ox+dw] = d_alpha_tight
    
    # Export variants:
    # 1. Dark Chocolate (#2E1A0E -> 46, 26, 14)
    # 2. Light Off-White (#F7F4F1 -> 247, 244, 241)
    
    out_dir = 'public/images/brand'
    os.makedirs(out_dir, exist_ok=True)
    
    def save_colored(alpha_map, base_name, color, name_suffix):
        h, w = alpha_map.shape
        rgba = np.zeros((h, w, 4), dtype=np.uint8)
        rgba[:, :, 0] = color[0]
        rgba[:, :, 1] = color[1]
        rgba[:, :, 2] = color[2]
        rgba[:, :, 3] = (alpha_map * 255).astype(np.uint8)
        
        img = Image.fromarray(rgba, 'RGBA')
        png_path = os.path.join(out_dir, f"{base_name}-{name_suffix}.png")
        webp_path = os.path.join(out_dir, f"{base_name}-{name_suffix}.webp")
        img.save(png_path)
        img.save(webp_path, 'WEBP', quality=95)
        print(f"Saved {png_path} and webp ({w}x{h})")
        return img
        
    DARK = (46, 26, 14)
    LIGHT = (247, 244, 241)
    
    # Wordmark variants
    save_colored(wm_alpha_tight, "logo", DARK, "dark")
    save_colored(wm_alpha_tight, "logo", LIGHT, "light")
    
    # D mark variants
    save_colored(d_alpha_tight, "logo-d-mark", DARK, "dark")
    save_colored(d_alpha_tight, "logo-d-mark", LIGHT, "light")
    
    # Square D mark for icons
    d_square_dark = save_colored(d_square, "d-mark-square", DARK, "dark")
    d_square_light = save_colored(d_square, "d-mark-square", LIGHT, "light")
    
    # Generate favicon and apple-touch-icon
    fav_img = d_square_dark.resize((64, 64), Image.Resampling.LANCZOS)
    fav_img.save('public/favicon.ico')
    fav_img.save('src/app/favicon.ico')
    
    # Apple Touch Icon: 180x180 on brand background (#F7F4F1 with #2E1A0E mark)
    apple_bg = Image.new('RGBA', (180, 180), (247, 244, 241, 255))
    apple_d = d_square_dark.resize((150, 150), Image.Resampling.LANCZOS)
    apple_bg.paste(apple_d, (15, 15), apple_d)
    apple_bg.save('public/apple-touch-icon.png')
    apple_bg.save('src/app/apple-touch-icon.png')
    print("Saved favicon.ico and apple-touch-icon.png")

if __name__ == '__main__':
    process_brand_assets()
