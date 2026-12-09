import os
import glob
from PIL import Image

def ensure_dir(path):
    os.makedirs(path, exist_ok=True)

def process_and_save_webp(src_path, dest_full_path, dest_thumb_path=None, max_full_w=1920, max_thumb_w=800, quality=85):
    try:
        with Image.open(src_path) as im:
            if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
                im_rgb = im.convert('RGBA')
            else:
                im_rgb = im.convert('RGB')
            
            w, h = im_rgb.size
            # Full size
            if w > max_full_w:
                ratio = max_full_w / float(w)
                new_h = int(h * ratio)
                im_full = im_rgb.resize((max_full_w, new_h), Image.Resampling.LANCZOS)
            else:
                im_full = im_rgb
            
            ensure_dir(os.path.dirname(dest_full_path))
            im_full.save(dest_full_path, 'WEBP', quality=quality)
            full_w, full_h = im_full.size

            # Thumb size
            thumb_w, thumb_h = full_w, full_h
            if dest_thumb_path:
                ensure_dir(os.path.dirname(dest_thumb_path))
                if w > max_thumb_w:
                    ratio = max_thumb_w / float(w)
                    new_thumb_h = int(h * ratio)
                    im_thumb = im_rgb.resize((max_thumb_w, new_thumb_h), Image.Resampling.LANCZOS)
                else:
                    im_thumb = im_rgb
                im_thumb.save(dest_thumb_path, 'WEBP', quality=quality)
                thumb_w, thumb_h = im_thumb.size

            return {
                "full": dest_full_path.replace('public', '').replace('\\', '/'),
                "full_w": full_w,
                "full_h": full_h,
                "thumb": dest_thumb_path.replace('public', '').replace('\\', '/') if dest_thumb_path else None,
                "thumb_w": thumb_w,
                "thumb_h": thumb_h
            }
    except Exception as e:
        print(f"Error processing {src_path}: {e}")
        return None

if __name__ == '__main__':
    print("Script ready for execution once public dir is ready.")
