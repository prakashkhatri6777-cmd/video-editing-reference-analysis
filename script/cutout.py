# Background removal by flood-filling "background-like" pixels connected to the image border.
# modes: checker (baked grey checkerboard), white, black, none (copy as-is)
import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
src, dst, mode = sys.argv[1], sys.argv[2], sys.argv[3]
invert = len(sys.argv) > 4 and sys.argv[4] == 'invert'
im = Image.open(src).convert('RGB'); a = np.asarray(im).astype(int)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
lum = (r + g + b) / 3; sat = np.max(a, 2) - np.min(a, 2)
if mode == 'checker': bgl = (sat < 18) & (lum > 25) & (lum < 120)
elif mode == 'white': bgl = (sat < 30) & (lum > 222)
elif mode == 'black': bgl = lum < 28
else: bgl = np.zeros_like(lum, bool)
lab, _ = ndimage.label(bgl)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(border))
if 'holes' in sys.argv:  # also drop large enclosed background regions
    sizes = ndimage.sum(np.ones_like(lab), lab, range(1, lab.max()+1))
    big = [i+1 for i, n in enumerate(sizes) if n > 0.01*lab.size]
    bg |= np.isin(lab, big)
bg = ndimage.binary_opening(bg, iterations=1)
alpha = np.where(bg, 0, 255).astype(np.uint8)
alpha = np.asarray(Image.fromarray(alpha).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2)))
rgb = np.asarray(im)
if invert: rgb = 255 - rgb
out = Image.fromarray(np.dstack([rgb, alpha]))
bbox = out.getbbox(); out = out.crop(bbox) if bbox else out
out.save(dst); print(dst, out.size, f"bg removed {bg.mean()*100:.0f}%")
