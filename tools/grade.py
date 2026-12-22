# Light grade for full-bleed photo fields on navy: keep some natural colour, cool it,
# darken so white type reads. usage: grade.py in out width crop_h_ratio y_anchor [sat] [gain] [gamma]
import sys, cv2, numpy as np
src, out, W, ratio, ya = sys.argv[1], sys.argv[2], int(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5])
sat = float(sys.argv[6]) if len(sys.argv) > 6 else 0.5
gain = float(sys.argv[7]) if len(sys.argv) > 7 else 0.6
gamma = float(sys.argv[8]) if len(sys.argv) > 8 else 1.2
im = cv2.imread(src)
h, w = im.shape[:2]
ch = int(w * ratio); y0 = int((h - ch) * ya); im = im[y0:y0 + ch]
im = cv2.resize(im, (W, int(W * ratio)), interpolation=cv2.INTER_AREA)
f = im.astype(np.float32) / 255.0
g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)[..., None]
f = g + (f - g) * sat
f = np.power(f, gamma) * gain
f *= np.array([1.0, 0.93, 0.84], np.float32)          # cool: b, g, r
navy = np.array([58, 29, 11], np.float32) / 255.0      # #0B1D3A in BGR
f = f * 0.86 + navy * 0.14
f = np.clip(f, 0, 1)
cv2.imwrite(out, (f * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 72] if out.endswith('.webp') else [cv2.IMWRITE_JPEG_QUALITY, 76])
print(out, f.shape[1], f.shape[0], 'mean', round(float(f.mean()), 3))
