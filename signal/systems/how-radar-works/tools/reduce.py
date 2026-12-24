"""One-off: reduce one LiCSAR interferogram to the small grid the page draws (data.js).
Input: 20190704_20190710.geo.unw.tif, frame 064A_05410_131313, from
https://data.ceda.ac.uk/neodc/comet/data/licsar_products/64/064A_05410_131313/20190704_20190710/
Needs numpy, tifffile, imagecodecs. Usage: python reduce.py <unw.tif> <data.js>
Displacement towards the satellite = -phase * wavelength / (4 pi), in millimetres; -32768 = no data.
Each value is the mean of 5 x 5 pixels (about 500 m); a cell is dropped when under 60% of it is filled or when
the phase inside it spreads by more than 4 fringes, which happens along the rupture."""
import base64
import sys

import numpy as np
import tifffile

LAM = 299792458 / 5.405e9
W, E, S, N, K = -118.0, -117.1, 35.4, 36.1, 5

with tifffile.TiffFile(sys.argv[1]) as t:
    page = t.pages[0]
    a = page.asarray().astype(float)
    sx, sy = page.tags["ModelPixelScaleTag"].value[:2]
    x0, y0 = page.tags["ModelTiepointTag"].value[3:5]
c0, r0 = round((W - x0) / sx), round((y0 - N) / sy)
nx, ny = round((E - W) / sx) // K, round((N - S) / sy) // K
b = a[r0:r0 + ny * K, c0:c0 + nx * K]
b = np.where(b == 0, np.nan, b)
c = b.reshape(ny, K, nx, K).transpose(0, 2, 1, 3).reshape(ny, nx, K * K)
fill = np.isfinite(c).mean(2)
spread = np.nanmax(np.where(np.isfinite(c), c, -1e9), 2) - np.nanmin(np.where(np.isfinite(c), c, 1e9), 2)
m = np.nanmean(np.where(fill[:, :, None] > 0, c, 0), 2)
d = -m * LAM / (4 * np.pi) * 1000
bad = (fill < 0.6) | (spread > 4 * 2 * np.pi)
out = np.where(bad, -32768, np.round(d)).astype("<i2")
print("grid", nx, ny, "missing", round(float(bad.mean()), 4), "min", out[~bad].min(), "max", out.max())
gx = np.abs(np.diff(np.where(bad, np.nan, d), axis=1))
print("largest step between neighbours, mm: 99th percentile", np.nanpercentile(gx, 99).round(1))
iy, ix = np.unravel_index(np.argmax(np.where(bad, -1e9, d)), d.shape)
jy, jx = np.unravel_index(np.argmin(np.where(bad, 1e9, d)), d.shape)
print("max at", ix, iy, "min at", jx, jy)
s = base64.b64encode(out.tobytes()).decode()
with open(sys.argv[2], "w") as f:
    f.write("/* Ground motion towards the satellite, mm, 500 m grid, Ridgecrest (California), 4 to 10 July 2019. Made by tools/reduce.py.\n"
            "   LiCSAR contains modified Copernicus Sentinel data 2019 analysed by the Centre for the Observation and Modelling of Earthquakes, Volcanoes and Tectonics (COMET). Open Government Licence v3.\n"
            "   Lazecky, M.; Maghsoudi, Y. (2022): LiCSAR interferometry products. NERC EDS Centre for Environmental Data Analysis, 24 December 2026, https://catalogue.ceda.ac.uk/uuid/52cda2e0e6c04272ae15ac836c1e8493\n   LiCSAR uses JASMIN, the UK's collaborative data analysis environment (http://jasmin.ac.uk).\n   Changes: cropped, averaged to 500 m, unreliable cells near the rupture removed, phase converted to millimetres. */\n"
            "(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.RadarQuake = make(); })(typeof self !== 'undefined' ? self : this, () => (\n"
            f"  {{ nx: {nx}, ny: {ny}, west: {W}, east: {E}, south: {S}, north: {N}, none: -32768, b64: '{s}' }}));\n")
