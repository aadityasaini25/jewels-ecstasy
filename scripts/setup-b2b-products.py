#!/usr/bin/env python3
"""
Process B2C Subscription samples (Indian + Export) folder:
- Compress all selected product images (resize to max 1200px, WebP quality 82 & JPG quality 85)
- Output products-data.json for Node.js MongoDB insertion
"""

import os
import re
import sys
import json
from datetime import datetime, timezone
from PIL import Image

SRC_BASE = "/Users/vikas95015gmail.com/Downloads/B2C Subscription samples (Indian + Export)"
PROJECT_ROOT = "/Users/vikas95015gmail.com/Desktop/Storify-main-app-v3.0"
IMG_DEST_BASE = os.path.join(PROJECT_ROOT, "public", "images", "products", "b2b-samples")
OUT_JSON = os.path.join(PROJECT_ROOT, "data", "b2b-products.json")

PRODUCTS_CONFIG = [
    {
        "folder": "Indian/Daily Wear Rings",
        "slug": "aura-delicate-diamond-daily-wear-ring",
        "name": "Aura Delicate 18KT Diamond Daily Wear Ring",
        "sku": "DOC-R-8404",
        "category_slug": "gold-jewellery",
        "category_name": "Gold Jewellery",
        "category_id": "6ad33dac0ce876bc74bd17d9",
        "price": 38500,
        "compareAtPrice": 44000,
        "gold_wt": "2.90g",
        "diamond_wt": "0.14 Cts (19 Stones)",
        "purity": "18KT Yellow Gold",
        "shortDescription": "18KT Gold Floral Motif Daily Wear Ring with 0.14ct Certified Diamonds",
        "description": "<p>A refined celebration of everyday luxury, the <strong>Aura Delicate Daily Wear Ring</strong> is sculpted in 18KT (750) hallmarked gold and adorned with 19 hand-set brilliant cut diamonds (0.14 Cts). Engineered with a comfort-fit inner curved band and a graceful floral crest, it offers effortless elegance from morning meetings to evening celebrations.</p><ul><li><strong>Gold Purity:</strong> 18KT (750) BIS Hallmarked Gold (2.90g)</li><li><strong>Diamond Details:</strong> 19 Natural Diamonds, 0.14 Ct Total Weight, IJ Color / SI Clarity</li><li><strong>Design Dimensions:</strong> 20.79mm Length &times; 6.50mm Width</li><li><strong>Certification:</strong> BIS HUID Certified with Certificate of Authenticity</li></ul>",
        "options_type": "ring"
    },
    {
        "folder": "Indian/Mawwdern Earrings",
        "slug": "mawwdern-contemporary-diamond-stud-earrings",
        "name": "Mawwdern Contemporary 18KT Diamond Stud Earrings",
        "sku": "DOC-ST-3",
        "category_slug": "earrings",
        "category_name": "Earrings",
        "category_id": "6ad33dac0ce876bc74bd17dc",
        "price": 34800,
        "compareAtPrice": 39500,
        "gold_wt": "1.43g",
        "diamond_wt": "0.24 Cts (48 Stones)",
        "purity": "18KT Yellow Gold",
        "shortDescription": "Contemporary Geometric 18KT Gold & Diamond Stud Earrings with Micro-Pave Stones",
        "description": "<p>Embrace modern minimalism with the <strong>Mawwdern Contemporary Diamond Stud Earrings</strong>. Featuring a luminous square geometric silhouette pav&eacute;-set with 48 sparkling round diamonds (0.24 Cts), these studs cast a continuous halo of brilliance with a featherlight 1.43g gold profile.</p><ul><li><strong>Gold Purity:</strong> 18KT BIS Hallmarked Gold (1.43g)</li><li><strong>Diamond Details:</strong> 48 Round Brilliant Diamonds, 0.24 Ct Total Weight</li><li><strong>Dimensions:</strong> 10.03mm &times; 10.55mm</li><li><strong>Fastening:</strong> Secure push-back with silicone grip</li></ul>",
        "options_type": "earring"
    },
    {
        "folder": "Indian/Sensual Appeal Vol. 1",
        "slug": "sensual-wave-cluster-diamond-studs",
        "name": "Sensual Wave 18KT Diamond Cluster Studs",
        "sku": "ST-251",
        "category_slug": "earrings",
        "category_name": "Earrings",
        "category_id": "6ad33dac0ce876bc74bd17dc",
        "price": 36200,
        "compareAtPrice": 41000,
        "gold_wt": "2.04g",
        "diamond_wt": "0.21 Cts",
        "purity": "18KT Rose Gold",
        "shortDescription": "Sensual Fluid Wave Cluster Stud Earrings in 18KT Gold with Sparkling Diamonds",
        "description": "<p>Fluid contours meet radiant gemstones in the <strong>Sensual Wave Cluster Studs</strong>. An organic ribbon of warm 18KT gold wraps gently around a cluster of graduated brilliant diamonds, creating dimensional light play from every angle.</p><ul><li><strong>Gold Purity:</strong> 18KT BIS Hallmarked Gold (2.04g)</li><li><strong>Diamond Details:</strong> Multi-stone Cluster, 0.21 Ct Total Weight, GH/VS Quality</li><li><strong>Dimensions:</strong> 9.00mm Length &times; 10.10mm Width</li><li><strong>Certification:</strong> 100% Certified BIS HUID Hallmark</li></ul>",
        "options_type": "earring"
    },
    {
        "folder": "Indian/Sour ball Pendant earring set",
        "slug": "sour-ball-royal-baguette-diamond-set",
        "name": "Sour Ball Royal Baguette Diamond Pendant & Earrings Set",
        "sku": "SET-2420",
        "category_slug": "jewellery-sets",
        "category_name": "Jewellery Sets",
        "category_id": "6ad398a001892ad90186510c",
        "price": 58900,
        "compareAtPrice": 66000,
        "gold_wt": "2.57g",
        "diamond_wt": "0.28 Cts",
        "purity": "18KT Yellow Gold",
        "shortDescription": "Matching Pendant & Stud Earrings Set with Baguette and Round Cut Diamonds",
        "description": "<p>A harmonious duo designed for memorable celebrations. The <strong>Sour Ball Royal Baguette Diamond Set</strong> features both an exquisite pendant and matching stud earrings, combining architectural baguette-cut center diamonds framed by round brilliant halos.</p><ul><li><strong>Gold Purity:</strong> 18KT BIS Hallmarked Gold (2.57g Total)</li><li><strong>Diamond Details:</strong> 0.28 Cts Total (Baguette &amp; Round Diamonds)</li><li><strong>Included:</strong> Designer Pendant + Matching Stud Earrings Pair</li><li><strong>Craftsmanship:</strong> Seamless invisible prong setting with high mirror finish</li></ul>",
        "options_type": "jewelry_set"
    },
    {
        "folder": "Indian/Thako mat Thuko mat vol. 2",
        "slug": "elegance-entwined-diamond-band-ring",
        "name": "Elegance Entwined 18KT Diamond Band Ring",
        "sku": "151-R",
        "category_slug": "rings",
        "category_name": "Rings",
        "category_id": "6ad33dac0ce876bc74bd17da",
        "price": 29500,
        "compareAtPrice": 33800,
        "gold_wt": "1.87g",
        "diamond_wt": "0.13 Cts",
        "purity": "18KT Yellow Gold",
        "shortDescription": "Interlocking Entwined Diamond Band in 18KT Gold for Daily Glamour",
        "description": "<p>Representing endless connection and modern sophistication, the <strong>Elegance Entwined Diamond Band</strong> features two harmoniously crossing gold ribbons, one polished to a mirror sheen and the other micro-pav&eacute; encrusted with shimmering natural diamonds.</p><ul><li><strong>Gold Purity:</strong> 18KT BIS Hallmarked Gold (1.87g)</li><li><strong>Diamond Weight:</strong> 0.13 Cts Natural Diamonds</li><li><strong>Wearability:</strong> Low profile, snag-free setting ideal for daily routine</li><li><strong>Assurance:</strong> BIS HUID stamped on inner shank</li></ul>",
        "options_type": "ring"
    },
    {
        "folder": "Export/Batch-14 Samples (Tennis Bracelets)",
        "slug": "luxe-infinity-diamond-tennis-bracelet",
        "name": "Luxe Infinity 18KT Diamond Tennis Bracelet",
        "sku": "TB-14073",
        "category_slug": "bangles",
        "category_name": "Bangles",
        "category_id": "6ad33dac0ce876bc74bd17dd",
        "price": 285000,
        "compareAtPrice": 320000,
        "gold_wt": "14.71g",
        "diamond_wt": "2.73 Cts",
        "purity": "18KT White Gold",
        "shortDescription": "Articulated 18KT White Gold Tennis Bracelet with 2.73 Cts Certified Diamonds",
        "description": "<p>The quintessential benchmark of fine jewelry: the <strong>Luxe Infinity Diamond Tennis Bracelet</strong>. Hand-assembled from individual precision-cast 18KT gold links, each stone is secured in a 4-prong setting engineered for maximum light refraction and fluid, wrist-hugging drape.</p><ul><li><strong>Gold Weight:</strong> 14.71g 18KT BIS Hallmarked Gold</li><li><strong>Diamond Details:</strong> 2.73 Cts Total Weight, F-G Color, VS Clarity</li><li><strong>Length:</strong> 186mm (7.3 inches) standard wrist size</li><li><strong>Safety:</strong> Concealed push tongue clasp with double safety latches</li></ul>",
        "options_type": "bracelet"
    },
    {
        "folder": "Export/Batch-15 Samples (Solitaire Pendants Customizable)",
        "slug": "timeless-solitaire-diamond-pendant",
        "name": "Timeless Solitaire 18KT Diamond Pendant",
        "sku": "DOC-PD-15035",
        "category_slug": "pendants",
        "category_name": "Pendants",
        "category_id": "6ad398a001892ad90186510e",
        "price": 115000,
        "compareAtPrice": 130000,
        "gold_wt": "1.85g",
        "diamond_wt": "1.03 Ct Solitaire",
        "purity": "18KT Yellow Gold",
        "shortDescription": "1.03 Carat Certified Solitaire Diamond Pendant in Classical 4-Prong Setting",
        "description": "<p>Pure, timeless brilliance. The <strong>Timeless Solitaire Diamond Pendant</strong> features an impressive 1.03 Carat (6.5mm) round brilliant solitaire diamond suspended from an elegant tapered V-bail in 18KT gold, letting light enter from all 360 degrees for breathtaking fire.</p><ul><li><strong>Center Diamond:</strong> 1.03 Ct Certified Solitaire (6.5mm Round Brilliant)</li><li><strong>Gold Metal:</strong> 1.85g 18KT Solid Gold (BIS Hallmarked)</li><li><strong>Clarity &amp; Color:</strong> VS1 Clarity, Near Colorless G-H</li><li><strong>Bail Style:</strong> Tapered slide bail accommodating standard gold chains</li></ul>",
        "options_type": "pendant"
    },
    {
        "folder": "Export/Batch-16 Samples (Solitaire Earrings customizable)",
        "slug": "classic-solitaire-diamond-stud-earrings",
        "name": "Classic Solitaire 18KT Diamond Stud Earrings",
        "sku": "ER-16016",
        "category_slug": "earrings",
        "category_name": "Earrings",
        "category_id": "6ad33dac0ce876bc74bd17dc",
        "price": 112000,
        "compareAtPrice": 125000,
        "gold_wt": "2.26g",
        "diamond_wt": "0.94 Cts Pair",
        "purity": "18KT White Gold",
        "shortDescription": "0.94 Carat Total Weight Solitaire Diamond Studs in 18KT Gold Basket Setting",
        "description": "<p>The foundation of every jewelry collection. The <strong>Classic Solitaire Stud Earrings</strong> hold matched 5.0mm brilliant cut solitaire diamonds (0.94 Cts total weight) in sturdy 4-prong low-profile baskets that sit flush and comfortable on the earlobe.</p><ul><li><strong>Diamond Specs:</strong> 0.94 Cts Total Weight (Matched 5mm Pair)</li><li><strong>Gold Weight:</strong> 2.26g 18KT BIS Hallmarked Gold</li><li><strong>Post &amp; Backing:</strong> Threaded screw-back posts for total security</li><li><strong>Grading:</strong> Eye-clean VS Clarity with excellent symmetry and polish</li></ul>",
        "options_type": "earring"
    },
    {
        "folder": "Export/Batch-17 Vol. 1 Samples (Hoops, Huggies & Studs)",
        "slug": "shimmer-huggie-diamond-hoop-earrings",
        "name": "Shimmer Huggie 18KT Diamond Hoop Earrings",
        "sku": "ER-17013",
        "category_slug": "earrings",
        "category_name": "Earrings",
        "category_id": "6ad33dac0ce876bc74bd17dc",
        "price": 59500,
        "compareAtPrice": 68000,
        "gold_wt": "2.97g",
        "diamond_wt": "0.49 Cts (48 Stones)",
        "purity": "18KT Yellow Gold",
        "shortDescription": "18KT Yellow Gold Diamond Huggie Hoops with 48 Micro-Pave Stones & Click Clasp",
        "description": "<p>Effortlessly chic and endlessly wearable, the <strong>Shimmer Huggie Diamond Hoops</strong> curve snugly around the earlobe, adorned with 48 hand-selected brilliant diamonds (0.49 Cts) along the entire forward-facing arc.</p><ul><li><strong>Gold Purity:</strong> 18KT BIS Hallmarked Gold (2.97g)</li><li><strong>Diamond Details:</strong> 48 Round Diamonds (1.4mm each), 0.49 Cts Total</li><li><strong>Inner Diameter:</strong> 16.62mm &times; 1.85mm width</li><li><strong>Closure:</strong> Precision click-in hinge mechanism</li></ul>",
        "options_type": "earring"
    },
    {
        "folder": "Export/Batch-17 Vol. 2 Samples (Earrings & Hoops)",
        "slug": "sculpted-bloom-diamond-hoop-earrings",
        "name": "Sculpted Bloom 18KT Diamond Hoops",
        "sku": "ER-17057",
        "category_slug": "earrings",
        "category_name": "Earrings",
        "category_id": "6ad33dac0ce876bc74bd17dc",
        "price": 76000,
        "compareAtPrice": 86000,
        "gold_wt": "3.75g",
        "diamond_wt": "0.64 Cts (172 Stones)",
        "purity": "18KT White Gold",
        "shortDescription": "Sculptural Multi-Row Pavé Diamond Hoops in 18KT Gold (172 Diamonds)",
        "description": "<p>Designed for grand entrances, the <strong>Sculpted Bloom Diamond Hoops</strong> showcase a sweeping wide-band silhouette densely encrusted with 172 micro-pav&eacute; diamonds (0.64 Cts) across a 5.68mm curved contour.</p><ul><li><strong>Gold Weight:</strong> 3.75g 18KT Solid Gold</li><li><strong>Diamond Count:</strong> 172 Micro-Pav&eacute; Round Diamonds (0.64 Cts Total)</li><li><strong>Hoop Size:</strong> 20.61mm Drop &times; 5.68mm Width</li><li><strong>Finish:</strong> Rhodium-plated high luster 18KT White Gold</li></ul>",
        "options_type": "earring"
    },
    {
        "folder": "Export/Batch-18 Samples (Valentines)",
        "slug": "valentine-heart-diamond-pendant-necklace",
        "name": "Valentine Heart 18KT Diamond Pendant Necklace",
        "sku": "VL-18031",
        "category_slug": "necklaces",
        "category_name": "Necklaces",
        "category_id": "6ad33dac0ce876bc74bd17db",
        "price": 49800,
        "compareAtPrice": 56500,
        "gold_wt": "1.98g",
        "diamond_wt": "0.40 Cts",
        "purity": "18KT Rose Gold",
        "shortDescription": "Romantic Heart Motif Diamond Pendant Necklace in 18KT Rose Gold with Marquise Accents",
        "description": "<p>A timeless token of devotion. The <strong>Valentine Heart Diamond Pendant Necklace</strong> weaves marquise and round diamonds into an interlocking double-heart contour, suspended from a delicate 18-inch adjustable cable chain.</p><ul><li><strong>Gold Metal:</strong> 18KT (750) BIS Hallmarked Rose Gold (1.98g)</li><li><strong>Diamond Details:</strong> 0.40 Cts Marquise &amp; Round Diamonds</li><li><strong>Pendant Dimensions:</strong> 21.49mm Length &times; 14.58mm Width</li><li><strong>Chain Included:</strong> 18\" adjustable cable chain with lobster clasp</li></ul>",
        "options_type": "necklace"
    },
    {
        "folder": "Export/Batch-19 (Solitaire Ring Family)",
        "slug": "crown-solitaire-diamond-ring",
        "name": "Crown Solitaire 18KT Diamond Ring (1.50 Ct)",
        "sku": "SR-19021",
        "category_slug": "rings",
        "category_name": "Rings",
        "category_id": "6ad33dac0ce876bc74bd17da",
        "price": 168000,
        "compareAtPrice": 190000,
        "gold_wt": "3.22g",
        "diamond_wt": "1.50 Ct Solitaire",
        "purity": "18KT Yellow Gold",
        "shortDescription": "Majestic 1.50 Carat Round Brilliant Solitaire Diamond in Cathedral 6-Prong Crown Setting",
        "description": "<p>The quintessential solitaire, elevated. The <strong>Crown Solitaire Diamond Ring</strong> features a commanding 1.50 Carat (7.3mm) center diamond cradled in an architecturally sculpted 6-prong crown with graceful cathedral shoulders.</p><ul><li><strong>Center Solitaire:</strong> 1.50 Carat Round Brilliant Diamond (7.3mm)</li><li><strong>Gold Metal:</strong> 3.22g 18KT Solid Gold (BIS HUID Hallmarked)</li><li><strong>Color &amp; Clarity:</strong> F-G Color, VS2 Clarity, Triple Excellent Cut</li><li><strong>Ring Shank:</strong> Solid comfort-fit knife-edge tapered band</li></ul>",
        "options_type": "ring"
    },
    {
        "folder": "Export/Batch-2 Samples (Engagement Rings)",
        "slug": "royal-halo-diamond-engagement-ring",
        "name": "Royal Halo 18KT Diamond Engagement Ring",
        "sku": "DOC-0136",
        "category_slug": "diamond-jewellery",
        "category_name": "Diamond Jewellery",
        "category_id": "6ad33dac0ce876bc74bd17de",
        "price": 175000,
        "compareAtPrice": 198000,
        "gold_wt": "3.51g",
        "diamond_wt": "1.57 Cts Total",
        "purity": "18KT White Gold",
        "shortDescription": "Cushion Cut Solitaire Diamond Ring with Radiant Halo & Pavé Diamond Band",
        "description": "<p>A masterpiece of romantic artistry. The <strong>Royal Halo Engagement Ring</strong> centers a luminous cushion cut diamond embraced by a sparkling halo of 16 round brilliant diamonds, extending down each shoulder in pav&eacute; splendor.</p><ul><li><strong>Total Diamond Weight:</strong> 1.57 Cts (Center Cushion + 16 Halo Stones)</li><li><strong>Gold Purity:</strong> 18KT BIS Hallmarked White Gold (3.51g)</li><li><strong>Setting:</strong> Micro-bead pav&eacute; with high-polish gallery wire</li><li><strong>Certification:</strong> IGI Diamond Certificate &amp; BIS HUID Stamp</li></ul>",
        "options_type": "ring"
    },
    {
        "folder": "Export/Batch-20 (Nosepins)",
        "slug": "celestial-petal-diamond-nose-pin",
        "name": "Celestial Petal 18KT Diamond Nose Pin",
        "sku": "NP-23003",
        "category_slug": "diamond-jewellery",
        "category_name": "Diamond Jewellery",
        "category_id": "6ad33dac0ce876bc74bd17de",
        "price": 12800,
        "compareAtPrice": 14500,
        "gold_wt": "0.37g",
        "diamond_wt": "0.06 Cts (4 Stones)",
        "purity": "18KT Yellow Gold",
        "shortDescription": "Four-Stone Floral Petal Diamond Nose Pin in 18KT Gold with Smooth Wire Stem",
        "description": "<p>Add a subtle touch of traditional grace with the <strong>Celestial Petal Diamond Nose Pin</strong>. Four brilliant cut diamonds (0.06 Cts) are set into a delicate flower bud motif crafted in hypoallergenic 18KT yellow gold.</p><ul><li><strong>Gold Weight:</strong> 0.37g 18KT BIS Hallmarked Gold</li><li><strong>Diamond Details:</strong> 4 Round Brilliant Diamonds (0.06 Cts Total)</li><li><strong>Stem Type:</strong> Smooth hypoallergenic curved wire stem with ball end</li><li><strong>Dimensions:</strong> 7.55mm &times; 7.82mm</li></ul>",
        "options_type": "nosepin"
    },
    {
        "folder": "Export/Batch-21 (Classic tennis bracelets)",
        "slug": "classic-heritage-diamond-tennis-bracelet",
        "name": "Classic Heritage 4.0 Ct Diamond Tennis Bracelet",
        "sku": "TB-21001",
        "category_slug": "bracelets",
        "category_name": "Bracelets",
        "category_id": "6ade4f236a1d80b3473909a1",
        "price": 345000,
        "compareAtPrice": 390000,
        "gold_wt": "12.55g",
        "diamond_wt": "4.00 Cts (55 Stones)",
        "purity": "18KT Yellow Gold",
        "shortDescription": "Substantial 4.0 Carat Diamond Tennis Bracelet with 55 Matched 2.7mm Diamonds",
        "description": "<p>A true collector's heirloom. The <strong>Classic Heritage Tennis Bracelet</strong> features 55 precision-matched 2.7mm round brilliant diamonds totaling 4.00 Carats, each individually set in a heavy-weight 18KT gold collet for maximum brilliance and life-long durability.</p><ul><li><strong>Diamond Weight:</strong> 4.00 Cts Total (55 Matched 2.7mm Diamonds)</li><li><strong>Gold Weight:</strong> 12.55g Solid 18KT BIS Hallmarked Gold</li><li><strong>Clarity &amp; Color:</strong> VVS-VS Clarity, E-F Color</li><li><strong>Clasp:</strong> Integrated concealed tongue box clasp with dual figure-eight security latches</li></ul>",
        "options_type": "bracelet"
    },
    {
        "folder": "Export/Batch-22 (You and me rings)",
        "slug": "toi-et-moi-you-and-me-diamond-ring",
        "name": "Toi et Moi \"You and Me\" 18KT Diamond Ring",
        "sku": "R-2201",
        "category_slug": "rings",
        "category_name": "Rings",
        "category_id": "6ad33dac0ce876bc74bd17da",
        "price": 195000,
        "compareAtPrice": 220000,
        "gold_wt": "3.06g",
        "diamond_wt": "1.91 Cts Dual Stones",
        "purity": "18KT Yellow Gold",
        "shortDescription": "Iconic Toi et Moi Dual Diamond Ring Featuring Pear Cut & Emerald Cut Diamonds",
        "description": "<p>Symbolizing two souls entwined as one, the <strong>Toi et Moi \"You and Me\" Ring</strong> features a striking combination of an elongated Emerald cut diamond (7.7&times;5.7mm) and a teardrop Pear cut diamond (7.0&times;5.0mm) resting together on a sculptural bypass band.</p><ul><li><strong>Diamond Details:</strong> 1.91 Cts Combined (Emerald Cut + Pear Cut)</li><li><strong>Gold Metal:</strong> 3.06g 18KT BIS Hallmarked Solid Gold</li><li><strong>Style:</strong> Modern bypass open-cuff ring setting</li><li><strong>Certification:</strong> Individually certified diamonds with laser inscriptions</li></ul>",
        "options_type": "ring"
    },
    {
        "folder": "Export/Batch-23 (You and me rings colorstone)",
        "slug": "precious-gemstone-you-and-me-dual-stone-ring",
        "name": "Precious Gemstone \"You and Me\" Dual Stone 18KT Ring",
        "sku": "R-2301",
        "category_slug": "rings",
        "category_name": "Rings",
        "category_id": "6ad33dac0ce876bc74bd17da",
        "price": 188000,
        "compareAtPrice": 215000,
        "gold_wt": "3.20g",
        "diamond_wt": "1.95 Cts (Diamond & Emerald)",
        "purity": "18KT White Gold",
        "shortDescription": "Dual Stone Bypass Ring Pairing a Pear Cut Diamond with an Intense Forest Emerald",
        "description": "<p>A vibrant contrast of rare gemstones. The <strong>Precious Gemstone \"You and Me\" Ring</strong> unites a fiery teardrop diamond and a deep Colombian forest emerald side-by-side in custom hand-sculpted prongs along a polished 18KT gold band.</p><ul><li><strong>Gemstone Specs:</strong> 1.95 Cts Total (Pear Diamond + Natural Pear Emerald)</li><li><strong>Gold Purity:</strong> 18KT BIS Hallmarked Gold (3.20g)</li><li><strong>Craftsmanship:</strong> Seamless bypass shank with tapered comfort fit</li><li><strong>Packaging:</strong> Delivered in Jewels Ecstasy velvet presentation box</li></ul>",
        "options_type": "ring"
    },
    {
        "folder": "Export/Batch-7 Samples (Delicate chic style rings)",
        "slug": "chic-minimalist-diamond-stackable-ring",
        "name": "Chic Minimalist 18KT Diamond Stackable Ring",
        "sku": "DOC-SR-0602",
        "category_slug": "rings",
        "category_name": "Rings",
        "category_id": "6ad33dac0ce876bc74bd17da",
        "price": 26500,
        "compareAtPrice": 30000,
        "gold_wt": "1.17g",
        "diamond_wt": "0.16 Cts (Marquise & Rounds)",
        "purity": "18KT Yellow Gold",
        "shortDescription": "Delicate Stackable 18KT Gold Ring with Marquise & Round Accent Diamonds",
        "description": "<p>Understated luxury for the modern connoisseur. The <strong>Chic Minimalist Diamond Stackable Ring</strong> pairs a central 4&times;2mm marquise diamond with 8 accent round brilliants along an ultra-delicate 18KT gold band designed for stacking.</p><ul><li><strong>Gold Weight:</strong> 1.17g 18KT BIS Hallmarked Gold</li><li><strong>Diamond Details:</strong> 0.16 Cts Total (1 Marquise 4&times;2mm + 8 Round Brilliants)</li><li><strong>Stacking:</strong> Straight flat profile sits seamlessly beside wedding bands and solitaires</li><li><strong>Guarantee:</strong> Lifetime exchange and buyback guarantee</li></ul>",
        "options_type": "ring"
    }
]

def get_product_options(opt_type):
    metal_opt = {
        "name": "Metal",
        "values": [
            {"name": "18KT Yellow Gold", "colorCode": "#D4AF37"},
            {"name": "18KT White Gold", "colorCode": "#E5E4E2"},
            {"name": "18KT Rose Gold", "colorCode": "#B76E79"}
        ]
    }
    if opt_type == "ring":
        return [
            {
                "name": "Ring Size",
                "values": [
                    {"name": "Size 10", "label": "10"},
                    {"name": "Size 12", "label": "12"},
                    {"name": "Size 14", "label": "14"},
                    {"name": "Size 16", "label": "16"}
                ]
            },
            metal_opt
        ]
    elif opt_type == "bracelet":
        return [
            {
                "name": "Wrist Size",
                "values": [
                    {"name": "6.5 Inches (Petite)", "label": "6.5"},
                    {"name": "7.0 Inches (Standard)", "label": "7.0"},
                    {"name": "7.5 Inches (Relaxed)", "label": "7.5"}
                ]
            },
            metal_opt
        ]
    else:
        return [metal_opt]

def pick_and_compress_images(folder_rel_path, slug):
    folder_abs = os.path.join(SRC_BASE, folder_rel_path)
    all_imgs = []
    for r, d, f in os.walk(folder_abs):
        for file in sorted(f):
            if file.lower().endswith((".jpg", ".jpeg", ".png", ".webp")) and not file.startswith("."):
                full = os.path.join(r, file)
                all_imgs.append((full, file, os.path.getsize(full)))

    models = [x for x in all_imgs if "model" in x[1].lower()]
    details = [x for x in all_imgs if "detail" in x[1].lower()]
    white = [x for x in all_imgs if re.search(r"[-_ ](w\d*|white)", x[1], re.I) and x not in models and x not in details]
    yellow = [x for x in all_imgs if re.search(r"[-_ ](y\d*|yellow)", x[1], re.I) and x not in models and x not in details]
    rose = [x for x in all_imgs if re.search(r"[-_ ](r\d*|rose)", x[1], re.I) and x not in models and x not in details]
    others = [x for x in all_imgs if x not in models and x not in details and x not in white and x not in yellow and x not in rose]

    chosen = []
    if models:
        chosen.append(models[0])
    if details:
        chosen.append(details[0])
    elif others:
        chosen.append(others[0])

    if yellow:
        chosen.append(yellow[0])
    if white:
        chosen.append(white[0])
    if rose:
        chosen.append(rose[0])

    for pool in [others, white, yellow, rose, models]:
        for item in pool:
            if len(chosen) >= 6: break
            base_names = [os.path.splitext(x[1])[0].lower() for x in chosen]
            cur_base = os.path.splitext(item[1])[0].lower()
            if cur_base not in base_names and item[0] not in [x[0] for x in chosen]:
                chosen.append(item)

    if not chosen and all_imgs:
        chosen = all_imgs[:6]

    dest_dir = os.path.join(IMG_DEST_BASE, slug)
    os.makedirs(dest_dir, exist_ok=True)

    compressed_urls = []
    orig_total_bytes = 0
    comp_total_bytes = 0

    max_dim = 1200
    for idx, (img_path, filename, orig_sz) in enumerate(chosen, 1):
        orig_total_bytes += orig_sz
        try:
            with Image.open(img_path) as im:
                w, h = im.size
                if max(w, h) > max_dim:
                    ratio = max_dim / max(w, h)
                    new_size = (int(w * ratio), int(h * ratio))
                    im_resized = im.resize(new_size, Image.Resampling.LANCZOS)
                else:
                    im_resized = im.copy()

                clean_stem = f"{slug}-{idx}"
                webp_name = f"{clean_stem}.webp"
                jpg_name = f"{clean_stem}.jpg"
                webp_out = os.path.join(dest_dir, webp_name)
                jpg_out = os.path.join(dest_dir, jpg_name)

                im_resized.save(webp_out, "WEBP", quality=82, method=6)
                
                if im_resized.mode in ("RGBA", "P"):
                    im_rgb = im_resized.convert("RGB")
                else:
                    im_rgb = im_resized
                im_rgb.save(jpg_out, "JPEG", quality=85, optimize=True)

                saved_sz = os.path.getsize(webp_out)
                comp_total_bytes += saved_sz
                compressed_urls.append(f"/images/products/b2b-samples/{slug}/{webp_name}")
        except Exception as err:
            print(f"    Error compressing {filename}: {err}")

    return compressed_urls, orig_total_bytes, comp_total_bytes

def main():
    print("🚀 Starting B2B Samples Compression & Preparation...")
    print(f"📦 Source Folder: {SRC_BASE}")
    print(f"📁 Destination Folder: {IMG_DEST_BASE}")

    total_orig_bytes = 0
    total_comp_bytes = 0
    new_products = []

    for pcfg in PRODUCTS_CONFIG:
        folder = pcfg["folder"]
        slug = pcfg["slug"]
        print(f"\nProcessing [{folder}] -> {pcfg['name']}")

        urls, orig_b, comp_b = pick_and_compress_images(folder, slug)
        total_orig_bytes += orig_b
        total_comp_bytes += comp_b
        savings_pct = (1 - comp_b / orig_b) * 100 if orig_b else 0
        print(f"  ✓ {len(urls)} images: {orig_b // 1024} KB -> {comp_b // 1024} KB ({savings_pct:.1f}% space saved)")

        clean_text = f"{pcfg['name']} {pcfg['sku']} {pcfg['shortDescription']} {pcfg['purity']} gold diamond bis hallmark certified".lower()
        terms = sorted(list(set(re.findall(r"[a-z0-9]+", clean_text))))

        product_doc = {
            "name": pcfg["name"],
            "title": pcfg["name"],
            "slug": slug,
            "sku": pcfg["sku"],
            "description": pcfg["description"],
            "shortDescription": pcfg["shortDescription"],
            "price": pcfg["price"],
            "compareAtPrice": pcfg["compareAtPrice"],
            "vendorId": "6a907901a8a12b22b27a0c1c",
            "productSource": "admin",
            "brand": {
                "_id": "6ad46465f1a5f8ce284770c3",
                "name": "Jewels Ecstasy"
            },
            "category": {
                "_id": pcfg["category_id"],
                "name": pcfg["category_name"],
                "slug": pcfg["category_slug"]
            },
            "images": urls,
            "stock": 25,
            "isActive": True,
            "status": "active",
            "isFeatured": True,
            "options": get_product_options(pcfg["options_type"]),
            "publishing": {
                "onlineStore": True
            },
            "rating": 4.9,
            "reviewCount": 28,
            "search": {
                "v": 1,
                "name": pcfg["name"].lower(),
                "terms": terms,
                "text": clean_text
            }
        }
        new_products.append(product_doc)

    print("\n" + "=" * 60)
    print(f"📊 Image Compression Summary:")
    print(f"   Original size: {total_orig_bytes / (1024*1024):.2f} MB")
    print(f"   Compressed size: {total_comp_bytes / (1024*1024):.2f} MB")
    saved_mb = (total_orig_bytes - total_comp_bytes) / (1024*1024)
    saved_pct = (1 - total_comp_bytes / total_orig_bytes) * 100 if total_orig_bytes else 0
    print(f"   Total space saved: {saved_mb:.2f} MB ({saved_pct:.1f}%)")
    print("=" * 60)

    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    with open(OUT_JSON, "w") as f:
        json.dump(new_products, f, indent=2)

    print(f"✅ Exported {len(new_products)} products to {OUT_JSON}")

if __name__ == "__main__":
    main()
