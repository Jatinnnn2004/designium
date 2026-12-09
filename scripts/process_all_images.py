import os
import glob
import json
from PIL import Image

def ensure_dir(path):
    os.makedirs(path, exist_ok=True)

def process_image(src, dest_full, dest_thumb=None, max_w=1920, thumb_w=800, quality=85):
    if not os.path.exists(src):
        print(f"Warning: {src} does not exist")
        return None
    try:
        with Image.open(src) as im:
            if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
                im_rgb = im.convert('RGBA')
            else:
                im_rgb = im.convert('RGB')
            w, h = im_rgb.size
            
            # Save full
            if w > max_w:
                ratio = max_w / float(w)
                im_full = im_rgb.resize((max_w, int(h * ratio)), Image.Resampling.LANCZOS)
            else:
                im_full = im_rgb
            
            ensure_dir(os.path.dirname(dest_full))
            im_full.save(dest_full, 'WEBP', quality=quality)
            fw, fh = im_full.size
            
            tw, th = fw, fh
            if dest_thumb:
                if w > thumb_w:
                    ratio = thumb_w / float(w)
                    im_thumb = im_rgb.resize((thumb_w, int(h * ratio)), Image.Resampling.LANCZOS)
                else:
                    im_thumb = im_rgb
                ensure_dir(os.path.dirname(dest_thumb))
                im_thumb.save(dest_thumb, 'WEBP', quality=quality)
                tw, th = im_thumb.size

            return {
                "src": dest_full.replace('public', '').replace('\\', '/'),
                "thumb": dest_thumb.replace('public', '').replace('\\', '/') if dest_thumb else dest_full.replace('public', '').replace('\\', '/'),
                "width": fw,
                "height": fh,
                "thumb_width": tw,
                "thumb_height": th
            }
    except Exception as e:
        print(f"Error processing {src}: {e}")
        return None

images_registry = {}

def add_entry(key, data):
    if data:
        images_registry[key] = data

# 1. Brand
add_entry("brand_logo_mark", process_image("assets/raw/p01_img1.jpeg", "public/images/brand/logo-d-mark.webp", "public/images/brand/logo-d-mark-thumb.webp"))
add_entry("brand_logo_banner", process_image("assets/raw/p01_img2.jpeg", "public/images/brand/logo-full-banner.webp"))

# 2. Hero Image - Dusk Residential Elevation Render (p32_img3)
add_entry("hero_dusk_residence", process_image("assets/raw/p32_img3.jpeg", "public/images/hero/hero-dusk-residence.webp", "public/images/hero/hero-dusk-residence-thumb.webp"))

# 3. Residential Elevations (Exterior / Real Estate)
add_entry("elevation_dusk", process_image("assets/raw/p32_img3.jpeg", "public/images/projects/residential-elevation/elevation-dusk.webp", "public/images/projects/residential-elevation/elevation-dusk-thumb.webp"))
add_entry("elevation_day", process_image("assets/raw/p32_img1.jpeg", "public/images/projects/residential-elevation/elevation-day.webp", "public/images/projects/residential-elevation/elevation-day-thumb.webp"))
add_entry("elevation_facade_2_dusk", process_image("assets/raw/p31_img3.jpeg", "public/images/projects/residential-elevation/elevation-2-dusk.webp", "public/images/projects/residential-elevation/elevation-2-dusk-thumb.webp"))
add_entry("elevation_facade_2_night", process_image("assets/raw/p31_img1.jpeg", "public/images/projects/residential-elevation/elevation-2-night.webp", "public/images/projects/residential-elevation/elevation-2-night-thumb.webp"))
add_entry("elevation_modern_3", process_image("assets/raw/p29_img2.jpeg", "public/images/projects/residential-elevation/elevation-modern-3.webp", "public/images/projects/residential-elevation/elevation-modern-3-thumb.webp"))
add_entry("elevation_modern_4", process_image("assets/raw/p30_img2.jpeg", "public/images/projects/residential-elevation/elevation-modern-4.webp", "public/images/projects/residential-elevation/elevation-modern-4-thumb.webp"))

# 4. City Tower (Commercial Exterior & Construction)
add_entry("city_tower_facade", process_image("assets/raw/p59_img1.jpeg", "public/images/projects/city-tower/city-tower-facade.webp", "public/images/projects/city-tower/city-tower-facade-thumb.webp"))
add_entry("city_tower_site_1", process_image("assets/raw/p59_img2.jpeg", "public/images/projects/city-tower/city-tower-site-1.webp", "public/images/projects/city-tower/city-tower-site-1-thumb.webp"))
add_entry("city_tower_site_2", process_image("assets/raw/p59_img3.jpeg", "public/images/projects/city-tower/city-tower-site-2.webp", "public/images/projects/city-tower/city-tower-site-2-thumb.webp"))
add_entry("city_tower_site_3", process_image("assets/raw/p60_img1.jpeg", "public/images/projects/city-tower/city-tower-site-3.webp", "public/images/projects/city-tower/city-tower-site-3-thumb.webp"))
add_entry("city_tower_site_4", process_image("assets/raw/p60_img2.jpeg", "public/images/projects/city-tower/city-tower-site-4.webp", "public/images/projects/city-tower/city-tower-site-4-thumb.webp"))

# 5. Jakson Green, Noida (Corporate Office)
# Cafeteria Before/After
add_entry("jakson_cafe_old_1", process_image("assets/raw/p15_img1.jpeg", "public/images/projects/jakson-green/cafe-old-1.webp", "public/images/projects/jakson-green/cafe-old-1-thumb.webp"))
add_entry("jakson_cafe_old_2", process_image("assets/raw/p15_img2.jpeg", "public/images/projects/jakson-green/cafe-old-2.webp", "public/images/projects/jakson-green/cafe-old-2-thumb.webp"))
add_entry("jakson_cafe_new_1", process_image("assets/raw/p15_img3.jpeg", "public/images/projects/jakson-green/cafe-new-1.webp", "public/images/projects/jakson-green/cafe-new-1-thumb.webp"))
add_entry("jakson_cafe_new_2", process_image("assets/raw/p15_img4.jpeg", "public/images/projects/jakson-green/cafe-new-2.webp", "public/images/projects/jakson-green/cafe-new-2-thumb.webp"))
add_entry("jakson_cafe_new_3", process_image("assets/raw/p15_img5.jpeg", "public/images/projects/jakson-green/cafe-new-3.webp", "public/images/projects/jakson-green/cafe-new-3-thumb.webp"))

# Jakson Management Floor & Boardroom renders
add_entry("jakson_boardroom_1", process_image("assets/raw/p16_img1.jpeg", "public/images/projects/jakson-green/boardroom-1.webp", "public/images/projects/jakson-green/boardroom-1-thumb.webp"))
add_entry("jakson_boardroom_2", process_image("assets/raw/p16_img2.jpeg", "public/images/projects/jakson-green/boardroom-2.webp", "public/images/projects/jakson-green/boardroom-2-thumb.webp"))
add_entry("jakson_cabin_1", process_image("assets/raw/p17_img1.jpeg", "public/images/projects/jakson-green/cabin-1.webp", "public/images/projects/jakson-green/cabin-1-thumb.webp"))
add_entry("jakson_cabin_2", process_image("assets/raw/p18_img1.jpeg", "public/images/projects/jakson-green/cabin-2.webp", "public/images/projects/jakson-green/cabin-2-thumb.webp"))
add_entry("jakson_lounge", process_image("assets/raw/p19_img1.jpeg", "public/images/projects/jakson-green/lounge.webp", "public/images/projects/jakson-green/lounge-thumb.webp"))
add_entry("jakson_reception", process_image("assets/raw/p20_img1.jpeg", "public/images/projects/jakson-green/reception.webp", "public/images/projects/jakson-green/reception-thumb.webp"))
add_entry("jakson_executive_bay", process_image("assets/raw/p21_img1.jpeg", "public/images/projects/jakson-green/executive-bay.webp", "public/images/projects/jakson-green/executive-bay-thumb.webp"))

# Jakson Built Photos & Execution
add_entry("jakson_built_1", process_image("assets/raw/p09_img1.jpeg", "public/images/projects/jakson-green/built-1.webp", "public/images/projects/jakson-green/built-1-thumb.webp"))
add_entry("jakson_built_2", process_image("assets/raw/p10_img1.jpeg", "public/images/projects/jakson-green/built-2.webp", "public/images/projects/jakson-green/built-2-thumb.webp"))
add_entry("jakson_built_3", process_image("assets/raw/p11_img1.jpeg", "public/images/projects/jakson-green/built-3.webp", "public/images/projects/jakson-green/built-3-thumb.webp"))
add_entry("jakson_built_4", process_image("assets/raw/p12_img1.jpeg", "public/images/projects/jakson-green/built-4.webp", "public/images/projects/jakson-green/built-4-thumb.webp"))
add_entry("jakson_construction_1", process_image("assets/raw/p13_img1.jpeg", "public/images/projects/jakson-green/construction-1.webp", "public/images/projects/jakson-green/construction-1-thumb.webp"))
add_entry("jakson_construction_2", process_image("assets/raw/p14_img5.jpeg", "public/images/projects/jakson-green/construction-2.webp", "public/images/projects/jakson-green/construction-2-thumb.webp"))

# 6. Dibber International Preschool, Gurugram
add_entry("dibber_exterior_render", process_image("assets/raw/p68_img1.jpeg", "public/images/projects/dibber-preschool/exterior-render.webp", "public/images/projects/dibber-preschool/exterior-render-thumb.webp"))
add_entry("dibber_reception_render", process_image("assets/raw/p68_img3.jpeg", "public/images/projects/dibber-preschool/reception-render.webp", "public/images/projects/dibber-preschool/reception-render-thumb.webp"))
add_entry("dibber_play_area", process_image("assets/raw/p68_img7.jpeg", "public/images/projects/dibber-preschool/play-area.webp", "public/images/projects/dibber-preschool/play-area-thumb.webp"))
add_entry("dibber_site_1", process_image("assets/raw/p69_img1.jpeg", "public/images/projects/dibber-preschool/site-progress-1.webp", "public/images/projects/dibber-preschool/site-progress-1-thumb.webp"))
add_entry("dibber_site_2", process_image("assets/raw/p69_img7.jpeg", "public/images/projects/dibber-preschool/site-progress-2.webp", "public/images/projects/dibber-preschool/site-progress-2-thumb.webp"))
add_entry("dibber_site_3", process_image("assets/raw/p69_img9.jpeg", "public/images/projects/dibber-preschool/site-progress-3.webp", "public/images/projects/dibber-preschool/site-progress-3-thumb.webp"))

# 7. Residence, Gurugram (Experion Windchants - formerly Shair House)
add_entry("gurugram_living_render", process_image("assets/raw/p33_img2.jpeg", "public/images/projects/residence-gurugram/living-render.webp", "public/images/projects/residence-gurugram/living-render-thumb.webp"))
add_entry("gurugram_dining_render", process_image("assets/raw/p38_img1.jpeg", "public/images/projects/residence-gurugram/dining-render.webp", "public/images/projects/residence-gurugram/dining-render-thumb.webp"))
add_entry("gurugram_master_bed_render", process_image("assets/raw/p39_img1.jpeg", "public/images/projects/residence-gurugram/master-bed-render.webp", "public/images/projects/residence-gurugram/master-bed-render-thumb.webp"))
add_entry("gurugram_bedroom_render_2", process_image("assets/raw/p40_img1.jpeg", "public/images/projects/residence-gurugram/bedroom-render-2.webp", "public/images/projects/residence-gurugram/bedroom-render-2-thumb.webp"))
add_entry("gurugram_bedroom_render_3", process_image("assets/raw/p41_img1.jpeg", "public/images/projects/residence-gurugram/bedroom-render-3.webp", "public/images/projects/residence-gurugram/bedroom-render-3-thumb.webp"))
add_entry("gurugram_site_progress_1", process_image("assets/raw/p34_img1.jpeg", "public/images/projects/residence-gurugram/site-progress-1.webp", "public/images/projects/residence-gurugram/site-progress-1-thumb.webp"))
add_entry("gurugram_site_progress_2", process_image("assets/raw/p35_img1.jpeg", "public/images/projects/residence-gurugram/site-progress-2.webp", "public/images/projects/residence-gurugram/site-progress-2-thumb.webp"))
add_entry("gurugram_site_progress_3", process_image("assets/raw/p36_img1.jpeg", "public/images/projects/residence-gurugram/site-progress-3.webp", "public/images/projects/residence-gurugram/site-progress-3-thumb.webp"))

# 8. Residence, Faridabad (Kommon People - formerly Khanna House)
add_entry("faridabad_living_render", process_image("assets/raw/p43_img1.jpeg", "public/images/projects/residence-faridabad/living-render.webp", "public/images/projects/residence-faridabad/living-render-thumb.webp"))
add_entry("faridabad_dining_render", process_image("assets/raw/p43_img2.jpeg", "public/images/projects/residence-faridabad/dining-render.webp", "public/images/projects/residence-faridabad/dining-render-thumb.webp"))
add_entry("faridabad_kitchen_render", process_image("assets/raw/p44_img1.jpeg", "public/images/projects/residence-faridabad/kitchen-render.webp", "public/images/projects/residence-faridabad/kitchen-render-thumb.webp"))
add_entry("faridabad_bedroom_render", process_image("assets/raw/p45_img1.jpeg", "public/images/projects/residence-faridabad/bedroom-render.webp", "public/images/projects/residence-faridabad/bedroom-render-thumb.webp"))
add_entry("faridabad_lounge_render", process_image("assets/raw/p46_img1.jpeg", "public/images/projects/residence-faridabad/lounge-render.webp", "public/images/projects/residence-faridabad/lounge-render-thumb.webp"))

# 9. DS Fitness – Mayur Vihar, East Delhi
add_entry("fitness_floor_1", process_image("assets/raw/p47_img1.jpeg", "public/images/projects/ds-fitness/fitness-floor-1.webp", "public/images/projects/ds-fitness/fitness-floor-1-thumb.webp"))
add_entry("fitness_floor_2", process_image("assets/raw/p47_img2.jpeg", "public/images/projects/ds-fitness/fitness-floor-2.webp", "public/images/projects/ds-fitness/fitness-floor-2-thumb.webp"))
add_entry("fitness_cardio_1", process_image("assets/raw/p48_img1.jpeg", "public/images/projects/ds-fitness/cardio-1.webp", "public/images/projects/ds-fitness/cardio-1-thumb.webp"))
add_entry("fitness_weights_1", process_image("assets/raw/p49_img1.jpeg", "public/images/projects/ds-fitness/weights-1.webp", "public/images/projects/ds-fitness/weights-1-thumb.webp"))
add_entry("fitness_lounge_1", process_image("assets/raw/p50_img1.jpeg", "public/images/projects/ds-fitness/lounge-1.webp", "public/images/projects/ds-fitness/lounge-1-thumb.webp"))
add_entry("fitness_reception_1", process_image("assets/raw/p51_img1.jpeg", "public/images/projects/ds-fitness/reception-1.webp", "public/images/projects/ds-fitness/reception-1-thumb.webp"))

# 10. Boollywood of Momos Cafe – Laxmi Nagar, East Delhi
add_entry("cafe_neon_seating_1", process_image("assets/raw/p52_img1.jpeg", "public/images/projects/boollywood-cafe/cafe-neon-seating-1.webp", "public/images/projects/boollywood-cafe/cafe-neon-seating-1-thumb.webp"))
add_entry("cafe_booth_1", process_image("assets/raw/p52_img2.jpeg", "public/images/projects/boollywood-cafe/cafe-booth-1.webp", "public/images/projects/boollywood-cafe/cafe-booth-1-thumb.webp"))
add_entry("cafe_counter_1", process_image("assets/raw/p53_img1.jpeg", "public/images/projects/boollywood-cafe/cafe-counter-1.webp", "public/images/projects/boollywood-cafe/cafe-counter-1-thumb.webp"))
add_entry("cafe_dining_1", process_image("assets/raw/p54_img1.jpeg", "public/images/projects/boollywood-cafe/cafe-dining-1.webp", "public/images/projects/boollywood-cafe/cafe-dining-1-thumb.webp"))
add_entry("cafe_ambiance_1", process_image("assets/raw/p55_img1.jpeg", "public/images/projects/boollywood-cafe/cafe-ambiance-1.webp", "public/images/projects/boollywood-cafe/cafe-ambiance-1-thumb.webp"))

# 11. MMTC-PAMP – Thane, Mumbai (Swiss Excellence Gold Store)
# Render vs Finished Photos & Plan View
add_entry("mmtc_render_facade", process_image("assets/raw/p56_img1.jpeg", "public/images/projects/mmtc-pamp/mmtc-render-facade.webp", "public/images/projects/mmtc-pamp/mmtc-render-facade-thumb.webp"))
add_entry("mmtc_finished_photo", process_image("assets/raw/p56_img2.jpeg", "public/images/projects/mmtc-pamp/mmtc-finished-photo.webp", "public/images/projects/mmtc-pamp/mmtc-finished-photo-thumb.webp"))
add_entry("mmtc_plan_view", process_image("assets/raw/p56_img3.jpeg", "public/images/projects/mmtc-pamp/mmtc-plan-view.webp", "public/images/projects/mmtc-pamp/mmtc-plan-view-thumb.webp"))
add_entry("mmtc_detail_render_1", process_image("assets/raw/p57_img1.jpeg", "public/images/projects/mmtc-pamp/mmtc-detail-render-1.webp", "public/images/projects/mmtc-pamp/mmtc-detail-render-1-thumb.webp"))
add_entry("mmtc_detail_render_2", process_image("assets/raw/p57_img2.jpeg", "public/images/projects/mmtc-pamp/mmtc-detail-render-2.webp", "public/images/projects/mmtc-pamp/mmtc-detail-render-2-thumb.webp"))
add_entry("mmtc_detail_render_3", process_image("assets/raw/p58_img1.jpeg", "public/images/projects/mmtc-pamp/mmtc-detail-render-3.webp", "public/images/projects/mmtc-pamp/mmtc-detail-render-3-thumb.webp"))
add_entry("mmtc_detail_render_4", process_image("assets/raw/p58_img2.jpeg", "public/images/projects/mmtc-pamp/mmtc-detail-render-4.webp", "public/images/projects/mmtc-pamp/mmtc-detail-render-4-thumb.webp"))

# 12. Construction Progress Timeline
add_entry("construction_hoarding", process_image("assets/raw/p61_img1.jpeg", "public/images/construction/01-hoarding.webp", "public/images/construction/01-hoarding-thumb.webp"))
add_entry("construction_foundation", process_image("assets/raw/p61_img2.jpeg", "public/images/construction/02-foundation.webp", "public/images/construction/02-foundation-thumb.webp"))
add_entry("construction_rebar", process_image("assets/raw/p62_img1.jpeg", "public/images/construction/03-rebar.webp", "public/images/construction/03-rebar-thumb.webp"))
add_entry("construction_brickwork", process_image("assets/raw/p63_img1.jpeg", "public/images/construction/04-brickwork.webp", "public/images/construction/04-brickwork-thumb.webp"))
add_entry("construction_superstructure", process_image("assets/raw/p64_img1.jpeg", "public/images/construction/05-superstructure.webp", "public/images/construction/05-superstructure-thumb.webp"))
add_entry("construction_facade_finishing", process_image("assets/raw/p65_img1.jpeg", "public/images/construction/06-facade-finishing.webp", "public/images/construction/06-facade-finishing-thumb.webp"))
# For Handover: Design Render (p32_img3 as required by rule 6)
add_entry("construction_handover_render", process_image("assets/raw/p32_img3.jpeg", "public/images/construction/07-handover-design-render.webp", "public/images/construction/07-handover-design-render-thumb.webp"))

# 13. Survey & Site Investigation (Sector-105 Noida)
add_entry("survey_total_station_1", process_image("assets/raw/p66_img1.jpeg", "public/images/survey/survey-total-station-1.webp", "public/images/survey/survey-total-station-1-thumb.webp"))
add_entry("survey_total_station_2", process_image("assets/raw/p66_img2.jpeg", "public/images/survey/survey-total-station-2.webp", "public/images/survey/survey-total-station-2-thumb.webp"))
add_entry("survey_plot_field_1", process_image("assets/raw/p67_img1.jpeg", "public/images/survey/survey-plot-field-1.webp", "public/images/survey/survey-plot-field-1-thumb.webp"))
add_entry("survey_plot_field_2", process_image("assets/raw/p67_img2.jpeg", "public/images/survey/survey-plot-field-2.webp", "public/images/survey/survey-plot-field-2-thumb.webp"))

# 14. Core Leadership Team
add_entry("team_kuldeep_raghav", process_image("assets/raw/p04_img1.jpeg", "public/images/team/ar-kuldeep-raghav.webp", "public/images/team/ar-kuldeep-raghav-thumb.webp", max_w=600))
add_entry("team_sintu_kumar", process_image("assets/raw/p04_img2.jpeg", "public/images/team/ar-sintu-kumar.webp", "public/images/team/ar-sintu-kumar-thumb.webp", max_w=600))
add_entry("team_ms_jagriti", process_image("assets/raw/p04_img3.jpeg", "public/images/team/ms-jagriti.webp", "public/images/team/ms-jagriti-thumb.webp", max_w=600))
add_entry("team_manoj_raghav", process_image("assets/raw/p04_img4.jpeg", "public/images/team/mr-manoj-raghav.webp", "public/images/team/mr-manoj-raghav-thumb.webp", max_w=600))
add_entry("team_sandeep_vajpayee", process_image("assets/raw/p04_img6.jpeg", "public/images/team/mr-sandeep-vajpayee.webp", "public/images/team/mr-sandeep-vajpayee-thumb.webp", max_w=600))
add_entry("team_lal_mohd", process_image("assets/raw/p04_img8.jpeg", "public/images/team/mr-lal-mohd.webp", "public/images/team/mr-lal-mohd-thumb.webp", max_w=600))

# Save registry to json
ensure_dir("src/data")
with open("src/data/images-manifest.json", "w", encoding="utf-8") as f:
    json.dump(images_registry, f, indent=2)

print(f"Processed {len(images_registry)} images successfully and generated src/data/images-manifest.json")
