"""AEV-ART-CHR-0001-V004: Eleanor Voss character continuity sheet (candidate).

Authored entirely from the written brief in
docs/art/production/AEV-ART-CHR-0001-V004.md. No images (third-party,
historical, or earlier Aevor candidates) were viewed, supplied or used.
Every shape below is a number typed into this file.

Usage:  python3 scripts/art/aev_art_chr_0001_v004.py OUT.svg
Render: node scripts/art/render_svg.js OUT.svg OUT.png 3400 2200
"""
from __future__ import annotations

import sys
from functools import reduce
from math import cos, exp, pi, sin, sqrt
from typing import NamedTuple, Tuple

from figure3d import (Bump, Material, Tube, ang_diff, band_path, cast_shadow, clamp, curve_svg, deg,
                      defs, fmt, grid, keyed, lathe, mix, paint, patch_svg, poly_svg, project, region_rows,
                      rnd, rnd_range, rotate, silhouette, smooth01, smooth_d, strokes, view_samples)

ASSET_ID = "AEV-ART-CHR-0001-V004"
W, H = 3400, 2200

# --------------------------------------------------------------------------
# Palette (authored values; the sheet's swatches show exactly these)
# --------------------------------------------------------------------------
SKIN = Material("#e6c2a6", "#c79a7f", "#a8775f", "#f6e0cc", t_shade=0.36, t_deep=0.14, t_light=0.82,
                stroke_density=1 / 18.0, stroke_len=(4, 11), stroke_w=(1.4, 3.0), stroke_alpha=(0.16, 0.38),
                jitter=6, blur=2)
HAIR = Material("#4e2d1e", "#311b11", "#1d0f09", "#7e5236", t_shade=0.34, t_deep=0.12, t_light=0.80,
                stroke_density=1 / 30.0, stroke_len=(8, 20), stroke_w=(1.0, 2.6), stroke_alpha=(0.25, 0.55),
                jitter=9, blur=2)
JACKET = Material("#3b3c42", "#26272c", "#18181c", "#5f616a", stroke_density=1 / 26.0, jitter=8,
                stroke_len=(8, 24), stroke_w=(2.2, 5.0), stroke_alpha=(0.2, 0.5))
BLOUSE = Material("#eee5d3", "#cbbea6", "#ab9c84", "#fbf6ea", stroke_density=1 / 34.0, jitter=5,
                  stroke_len=(5, 12))
SKIRT = Material("#23494d", "#163033", "#0d2022", "#3e6a6c", stroke_density=1 / 26.0, jitter=8,
               stroke_len=(10, 28), stroke_w=(2.2, 5.0), stroke_alpha=(0.2, 0.5))
STOCKING = Material("#c9a487", "#a57e66", "#86614d", "#e7cbb2", t_light=0.74, stroke_density=1 / 30.0,
                    stroke_len=(6, 14), stroke_w=(1.0, 2.2), jitter=5)
SHOE = Material("#5a3a25", "#3a2416", "#22140c", "#8f6440", t_light=0.7, stroke_density=1 / 18.0,
                stroke_len=(3, 8), stroke_w=(1.0, 2.0), jitter=6, blur=1)
SOLE = Material("#2a1c14", "#1a110c", "#100a07", "#4a3424", stroke_density=1 / 20.0, blur=1)

IRIS = "#6e8574"
LIP_UP, LIP_LO, LIP_HI, LIP_LINE = "#a45b55", "#b97168", "#d9a194", "#6a3530"
BROW = "#3b2216"
FRECKLE = "#9a6a52"
TIE = "#783b40"
INK = "#1f2226"
PAPER = "#efe5d1"
RULE = "#b6a78a"

FIG_H = 1110.0  # 5 ft 6 in


class Expr(NamedTuple):
    lid: float = 0.0        # upper lid lowering, 0..0.5
    raise_l: float = 0.0    # her-left brow raise (units)
    raise_r: float = 0.0
    knit: float = 0.0       # inner brows drawn together and down
    smile_l: float = 0.0    # mouth-corner lift on her left
    smile_r: float = 0.0
    gaze: float = 0.0       # iris shift in degrees (positive: toward her left)


NEUTRAL = Expr()

# --------------------------------------------------------------------------
# Figure model (figure units: head top y=0, floor y=1110, +x her left, +z front)
# --------------------------------------------------------------------------
def head_tube() -> Tube:
    w = keyed((0, 3), (4, 22), (10, 33), (20, 42), (32, 47), (46, 49.5), (60, 50), (72, 50), (86, 49.5),
              (100, 47), (112, 43.5), (124, 39), (134, 33.5), (142, 27), (148, 19), (152, 10), (155, 1))
    f = keyed((0, 3), (4, 18), (10, 28), (20, 37), (32, 43), (46, 46), (60, 47), (72, 45), (86, 46),
              (100, 46.5), (112, 47), (124, 47.5), (134, 46), (142, 44), (148, 41), (152, 36), (155, 30))
    k = keyed((0, 3), (4, 26), (10, 38), (20, 49), (32, 55), (46, 57), (60, 56.5), (72, 55), (86, 52),
              (100, 46), (112, 40), (124, 33), (134, 26), (142, 20), (148, 14), (152, 8), (155, 2))
    front = pi / 2
    bumps = (
        Bump(front, 0.16, keyed((66, 0), (72, 2.5), (80, 5), (92, 10), (102, 14), (106, 13.5), (110, 7), (113, 2), (116, 0))),
        Bump(front - deg(10), 0.12, keyed((100, 0), (104, 3.5), (109, 4), (113, 1), (115, 0))),
        Bump(front + deg(10), 0.12, keyed((100, 0), (104, 3.5), (109, 4), (113, 1), (115, 0))),
        Bump(front, 0.32, keyed((114, 0), (118, 2.5), (121, 3.4), (124, 2.0), (127, 3.2), (131, 1.5), (134, 0))),
        Bump(front, 0.42, keyed((132, 0), (138, 2.5), (144, 4), (149, 3), (153, 0))),
        Bump(front, 0.9, keyed((52, 0), (60, 1.6), (66, 0.5), (70, 0))),
        Bump(front - deg(27), 0.2, keyed((62, 0), (68, -2.4), (76, -1.6), (84, -0.8), (88, 0))),
        Bump(front + deg(27), 0.2, keyed((62, 0), (68, -2.4), (76, -1.6), (84, -0.8), (88, 0))),
        Bump(front - deg(52), 0.3, keyed((76, 0), (86, 2.4), (96, 1.4), (104, 0))),
        Bump(front + deg(52), 0.3, keyed((76, 0), (86, 2.4), (96, 1.4), (104, 0))),
        Bump(front - deg(80), 0.3, keyed((118, 0), (132, 1.4), (140, 0))),
        Bump(front + deg(80), 0.3, keyed((118, 0), (132, 1.4), (140, 0))),
    )
    return lathe("head", 0, 155, 1.25, w=w, f=f, k=k, bumps=bumps)


def hair_tube() -> Tube:
    w = keyed((-10, 2), (-6, 25), (0, 38.5), (10, 49.5), (26, 55.5), (44, 57), (62, 58), (80, 59), (100, 60),
              (120, 62), (140, 64.5), (153, 67))
    f = keyed((-10, 2), (-6, 18), (0, 32), (10, 41.5), (26, 47.5), (44, 52.5), (62, 53), (80, 52), (100, 50),
              (120, 48), (140, 46), (153, 45))
    k = keyed((-10, 2), (-6, 28), (0, 46.5), (10, 58), (26, 63.5), (44, 65), (62, 65), (80, 63), (100, 60),
              (120, 57), (140, 53), (153, 49))

    def waves(y: float, phi: float) -> float:
        side = smooth01((y - 40) / 40)
        return side * (3.4 * sin(y / 10.0 + 1.9 * cos(phi) + 0.6) + 0.8 * sin(y / 4.6 + 3 * phi))

    return lathe("hair", -10, 153, 1.5, w=w, f=f, k=k, extra=waves)


HAIR_LO = keyed((27, 74), (32, 64), (38, 54), (44, 42), (50, 32), (56, 24), (62, 19), (70, 16), (120, 15), (140, 19), (153, 22))
HAIR_HI = keyed((27, 78), (32, 86), (38, 94), (44, 102), (50, 112), (56, 124), (62, 138), (68, 150), (80, 163),
                (120, 165), (140, 161), (153, 158))


def hair_end(phi: float) -> float:
    back = smooth01((-sin(phi) + 0.2) / 0.9)
    return 151.5 - 7 * back + 1.6 * sin(5 * phi)


def hair_mask(y: float, phi: float) -> bool:
    if y > hair_end(phi):
        return True
    if y < 27:
        return False
    d = (phi % (2 * pi)) * 180 / pi
    wave = 3.5 * sin(y / 10.0 + 0.6) * smooth01((y - 70) / 30)
    return HAIR_LO(y) - wave < d < HAIR_HI(y) + wave


def neck_tube() -> Tube:
    return lathe("neck", 112, 216, 2,
                 w=keyed((112, 27), (150, 26.5), (180, 27.5), (200, 32), (216, 38)),
                 f=keyed((112, 22), (150, 23), (180, 25), (200, 28), (216, 30)),
                 k=keyed((112, 25), (150, 26), (180, 28), (200, 31), (216, 34)),
                 cz=keyed((112, -10), (150, -6), (200, -2)))


def blouse_tube(ymax: float = 440) -> Tube:
    return lathe("blouse", 182, min(440, ymax), 2,
                 w=keyed((182, 29), (186, 30), (196, 31), (210, 68), (230, 87), (280, 88), (330, 86), (400, 86), (440, 88)),
                 f=keyed((182, 25), (186, 26), (196, 29), (210, 37), (230, 51), (280, 61), (330, 56), (400, 51), (440, 51)),
                 k=keyed((182, 27), (186, 27), (196, 29), (210, 37), (230, 43), (280, 45), (330, 43), (400, 43), (440, 45)),
                 cz=keyed((182, -4), (186, -3), (210, -1), (230, 0)))


def jacket_tube(ymax: float = 586) -> Tube:
    return lathe("jacket", 190, min(586, ymax), 2,
                 w=keyed((190, 31), (197, 42), (205, 61), (213, 79), (222, 90), (234, 93), (250, 93), (280, 93), (330, 94),
                         (390, 96), (450, 102), (510, 108), (586, 111)),
                 f=keyed((190, 26), (197, 29), (205, 35), (213, 42), (222, 50), (240, 60), (280, 68), (330, 63),
                         (390, 58), (450, 58), (510, 60), (586, 61)),
                 k=keyed((190, 28), (197, 31), (205, 37), (213, 44), (222, 48), (240, 50), (280, 50), (330, 48),
                         (390, 48), (450, 52), (510, 58), (586, 60)),
                 cz=keyed((190, -3), (205, -2), (222, 0)))


def lin(*pairs):
    xs = tuple(p[0] for p in pairs)
    ys = tuple(p[1] for p in pairs)

    def f(x: float) -> float:
        if x <= xs[0]:
            return ys[0]
        if x >= xs[-1]:
            return ys[-1]
        i = max(j for j in range(len(xs) - 1) if xs[j] <= x)
        t = (x - xs[i]) / (xs[i + 1] - xs[i])
        return ys[i] + (ys[i + 1] - ys[i]) * t
    return f


OPEN_H = lin((190, 75), (200, 50), (215, 34), (240, 26), (280, 19), (330, 13), (380, 7), (420, 2.5), (432, 0))
LAPEL_W = lin((198, 8), (215, 13), (235, 16), (246, 17), (249, 9), (253, 7), (257, 19), (280, 17), (330, 12.5),
              (380, 7.5), (420, 2.5), (432, 0))


def jacket_mask(y: float, phi: float) -> bool:
    if y < 190 or y > 432:
        return False
    return abs(ang_diff(phi, pi / 2)) < deg(OPEN_H(y))


def sleeve_tube(side: float, ymax: float = 557) -> Tube:
    r = keyed((214, 8), (220, 16), (234, 18.5), (300, 17.5), (390, 15.5), (470, 14.8), (557, 14.2))
    return lathe("sleeve%+d" % side, 214, min(557, ymax), 2,
                 w=lambda y: r(y) * 0.95, f=lambda y: r(y) * 1.05, k=lambda y: r(y) * 1.05,
                 cx=lambda y, c=keyed((214, 86), (220, 92), (234, 99), (300, 105), (390, 109), (470, 111), (557, 113)): side * c(y),
                 cz=keyed((214, -2), (234, -2), (300, 0), (390, 3), (470, 6), (557, 9)))


def hand_tube(side: float) -> Tube:
    thumb = Bump(pi / 2 + side * deg(25), 0.45, keyed((570, 0), (584, 5), (600, 6), (612, 3), (618, 0)))
    return lathe("hand%+d" % side, 552, 657, 1.5,
                 w=keyed((552, 9.5), (566, 8.8), (580, 9.6), (600, 9.4), (620, 8.2), (635, 7), (648, 5.2), (655, 2.5), (657, 0.5)),
                 f=keyed((552, 9), (566, 10), (580, 13), (600, 14.5), (620, 13.5), (635, 12), (648, 9), (655, 4), (657, 1)),
                 k=keyed((552, 8), (566, 9), (580, 11), (600, 12), (620, 11), (635, 9), (648, 7), (655, 3), (657, 1)),
                 cx=lambda y: side * (114.5 - 4.5 * smooth01((y - 600) / 55)), cz=lambda y: 10.0 + 3 * smooth01((y - 600) / 55),
                 bumps=(thumb,))


def skirt_tube() -> Tube:
    return lathe("skirt", 560, 832, 2,
                 w=keyed((560, 104), (600, 105), (700, 103), (832, 100)),
                 f=keyed((560, 60), (600, 60), (700, 59), (832, 57)),
                 k=keyed((560, 60), (600, 62), (700, 60), (832, 56)))


def leg_tube(side: float) -> Tube:
    return lathe("leg%+d" % side, 798, 1064, 2,
                 w=keyed((798, 29), (830, 27), (870, 28), (905, 27.5), (950, 23), (1000, 17.5), (1035, 14), (1052, 14), (1064, 15)),
                 f=keyed((798, 30), (830, 28), (870, 30), (905, 28), (950, 24), (1000, 19), (1035, 16), (1052, 16.5), (1064, 18)),
                 k=keyed((798, 30), (830, 30), (870, 36), (905, 37), (950, 28), (1000, 21), (1035, 17), (1052, 17), (1064, 18)),
                 cx=lambda y, c=keyed((798, 44), (1064, 40)): side * c(y),
                 cz=keyed((798, 0), (900, -4), (1052, -2)))


TURNOUT = deg(9)


def shoe_tube(side: float) -> Tube:
    return lathe("shoe%+d" % side, 1056, 1110, 1,
                 w=keyed((1056, 16), (1063, 17.5), (1072, 19.5), (1084, 21), (1096, 22.5), (1104, 23), (1110, 22)),
                 f=keyed((1056, 18), (1063, 32), (1072, 58), (1084, 90), (1096, 110), (1104, 115), (1110, 113)),
                 k=keyed((1056, 18.5), (1063, 25), (1072, 30), (1084, 33), (1096, 35), (1104, 36), (1110, 35)),
                 v0=keyed((1056, 0), (1063, 3), (1072, 6), (1084, 9), (1096, 10), (1110, 10)),
                 cx=lambda y: side * 40.0, cz=lambda y: -2.0, yaw=TURNOUT, side=side)


def heel_tube(side: float) -> Tube:
    return lathe("heel%+d" % side, 1093, 1110, 1,
                 w=lambda y: 12.0, f=lambda y: 10.0, k=lambda y: 9.0,
                 v0=lambda y: -20.0, cx=lambda y: side * 40.0, cz=lambda y: -2.0, yaw=TURNOUT, side=side)


class Model(NamedTuple):
    tubes: dict
    grids: dict


def build_model(ymax: float = 1200) -> Model:
    tubes = {
        "head": head_tube(), "hair": hair_tube(), "neck": neck_tube(),
        "blouse": blouse_tube(ymax), "jacket": jacket_tube(ymax),
        "sleeveL": sleeve_tube(1, ymax), "sleeveR": sleeve_tube(-1, ymax),
    }
    if ymax > 600:
        tubes = {**tubes,
                 "handL": hand_tube(1), "handR": hand_tube(-1), "skirt": skirt_tube(),
                 "legL": leg_tube(1), "legR": leg_tube(-1), "shoeL": shoe_tube(1), "shoeR": shoe_tube(-1),
                 "heelL": heel_tube(1), "heelR": heel_tube(-1)}
    return Model(tubes, {k: grid(t) for k, t in tubes.items()})


# --------------------------------------------------------------------------
# Face features
# --------------------------------------------------------------------------
def fcurve(*args, **kw) -> str:
    """Facial feature line: hidden once it turns toward the silhouette."""
    return curve_svg(*args, **{"vis_eps": 0.2, **kw})


# --------------------------------------------------------------------------
def D(d: float) -> float:
    return deg(d)


def eye_svg(t: Tube, th: float, side: int, ex: Expr, uid: str) -> str:
    pc = 90 - side * 27
    inner, outer = pc + side * 12.2, pc - side * 12.2
    lid = ex.lid
    n = 16
    ts = tuple(i / n for i in range(n + 1))
    tilt = lambda u: -0.9 * (1 - u) + 0.4 * u
    smile = ex.smile_l if side > 0 else ex.smile_r
    up = tuple((76 + tilt(u) - 5.4 * (1 - lid) * sin(pi * u ** 0.85), D(outer + (inner - outer) * u)) for u in ts)
    lo = tuple((76 + tilt(u) + (2.9 - 1.3 * smile) * sin(pi * u), D(outer + (inner - outer) * u)) for u in ts)
    if project(t, th, 76, D(pc))[2] < 0.08:
        return ""
    outline = up + tuple(reversed(lo))
    pts = tuple(project(t, th, y, p, 0.3) for y, p in outline)
    d = smooth_d(tuple((q[0], q[1]) for q in pts), closed=True)
    r_ang = 4.9 / 46.0
    ic_y, ic_p = 75.7 + lid * 1.2, D(pc) + D(ex.gaze) * -1
    iris_pts = tuple(project(t, th, ic_y + 4.9 * sin(a), ic_p + r_ang * cos(a), 0.3)
                     for a in (2 * pi * j / 24 for j in range(24)))
    pupil_pts = tuple(project(t, th, ic_y + 1.9 * sin(a), ic_p + (1.9 / 46) * cos(a), 0.35)
                      for a in (2 * pi * j / 16 for j in range(16)))
    ic = project(t, th, ic_y, ic_p, 0.4)
    cid = "eye%s%d" % (uid, side)
    socket = patch_svg(t, th, tuple((73 + 7.5 * sin(a), D(pc + 15 * cos(a))) for a in (2 * pi * j / 20 for j in range(20))),
                       SKIN.shade, 0.32, extra='filter="url(#blur3)"', min_visible=0.3)
    crease = fcurve(t, th, tuple((76 + tilt(u) - (8.6 - lid * 2) * sin(pi * u), D(outer + (inner - outer) * u))
                                    for u in ts[1:-1]), "#a87862", 0.75, 0.55)
    lash = fcurve(t, th, up, "#24150e", 1.45, 0.95)
    flick_a = up[0]
    flick = fcurve(t, th, (flick_a, (flick_a[0] - 1.6, flick_a[1] - D(side * 2.6))), "#24150e", 1.1, 0.85)
    lower = fcurve(t, th, lo, "#8d6252", 0.55, 0.55)
    lidshadow = fcurve(t, th, tuple((y + 1.0, p) for y, p in up), "#3c2a22", 2.2, 0.35,
                          extra='filter="url(#blur1)"')
    return ('%s<clipPath id="%s"><path d="%s"/></clipPath><path d="%s" fill="#ebe2d6"/>'
            '<g clip-path="url(#%s)">'
            '<path d="%s" fill="%s"/><path d="%s" fill="none" stroke="#3f5146" stroke-width="0.8"/>'
            '<path d="%s" fill="#1c1916"/>'
            '<circle cx="%s" cy="%s" r="0.85" fill="#fffaf0"/>%s</g>%s%s%s%s') % (
        socket, cid, d, d, cid,
        smooth_d(tuple((q[0], q[1]) for q in iris_pts), True), IRIS,
        smooth_d(tuple((q[0], q[1]) for q in iris_pts), True),
        smooth_d(tuple((q[0], q[1]) for q in pupil_pts), True),
        fmt(ic[0] - 1.3), fmt(ic[1] - 1.5), lidshadow, crease, lash, flick, lower)


def brow_svg(t: Tube, th: float, side: int, ex: Expr) -> str:
    raise_ = ex.raise_l if side > 0 else ex.raise_r
    arch = 5.4 if side > 0 else 6.3      # asymmetric brows: her right arches higher
    n = 14

    def centre(u: float):
        y = 62.6 - raise_ + (u - 0.62) ** 2 * 14 - arch * (1 - ((u - 0.62) / 0.62) ** 2 * 0.0)
        y = 64.2 - raise_ + ((u - 0.62) ** 2) * 14 - arch + (ex.knit * 2.6 * (1 - u) ** 2)
        p = 90 - side * (9 - ex.knit * 2 + 37 * u)
        return y, p

    cs = tuple(centre(i / n) for i in range(n + 1))
    th_ = tuple(3.9 * (1 - i / n) + 1.3 * (i / n) for i in range(n + 1))
    upper = tuple((y - w / 2, D(p)) for (y, p), w in zip(cs, th_))
    lower = tuple((y + w / 2, D(p)) for (y, p), w in zip(cs, th_))
    shape = patch_svg(t, th, upper + tuple(reversed(lower)), BROW, 0.86, lift=0.6, min_visible=0.5)
    hairs = "".join(fcurve(t, th, ((y + 0.9, D(p + side * 1.5)), (y - 0.9, D(p - side * 1.8))), "#5a3423", 0.6, 0.6)
                    for (y, p) in cs[1:-2:2])
    return shape + hairs


def mouth_svg(t: Tube, th: float, ex: Expr) -> str:
    sl, sr = ex.smile_l, ex.smile_r
    cl = (124 - 4.2 * sl, D(90 - 19 - 2.5 * sl))   # her-left corner (phi < 90)
    cr = (124 - 4.2 * sr, D(90 + 19 + 2.5 * sr))
    upper_top = (cl, (121.2, D(79)), (119.4, D(86)), (120.5, D(90)), (119.4, D(94)), (121.2, D(101)), cr)
    line = (cr, (124.2 - 0.9 * sr, D(99.5)), (124.8, D(90)), (124.2 - 0.9 * sl, D(80.5)), cl)
    lower_bot = (cl, (127.8 - 0.5 * sl, D(78)), (130.6, D(86)), (130.6, D(94)), (127.8 - 0.5 * sr, D(102)), cr)
    up = patch_svg(t, th, upper_top + line[1:-1], LIP_UP, 0.92, min_visible=0.3)
    lo = patch_svg(t, th, line + lower_bot[1:-1], LIP_LO, 0.9, min_visible=0.3)
    hi = patch_svg(t, th, tuple((127.2 + 1.3 * sin(a), D(90 + 5 * cos(a))) for a in (2 * pi * j / 12 for j in range(12))),
                   LIP_HI, 0.55, min_visible=0.3, extra='filter="url(#blur1)"')
    ln = fcurve(t, th, line, LIP_LINE, 0.95, 0.85)
    corners = "".join(fcurve(t, th, (c, (c[0] + 1.6, c[1] + D(s * 1.6))), LIP_LINE, 0.7, 0.5)
                      for c, s in ((cl, -1), (cr, 1)))
    philtrum = "".join(fcurve(t, th, ((112.5, D(90 + s * 2.2)), (119.4, D(90 + s * 3.2))), SKIN.shade, 0.7, 0.35)
                       for s in (-1, 1))
    naso = "".join(fcurve(t, th, ((105.5, D(90 + s * 12)), (114, D(90 + s * 16)), (122, D(90 + s * 18.5))),
                             SKIN.deep, 1.1, 0.5 * sm)
                   for s, sm in ((-1, sl), (1, sr)) if sm > 0.05)
    shade_under = patch_svg(t, th, tuple((133.5 + 1.8 * sin(a), D(90 + 9 * cos(a))) for a in (2 * pi * j / 12 for j in range(12))),
                            SKIN.shade, 0.35, min_visible=0.3, extra='filter="url(#blur2)"')
    return shade_under + philtrum + naso + up + lo + hi + ln + corners


def nose_svg(t: Tube, th: float) -> str:
    nostrils = "".join(fcurve(t, th, ((108.2, D(90 + s * 2.3)), (107.7, D(90 + s * 5.2)), (106.3, D(90 + s * 7.4))),
                                 "#7a4b3d", 1.05, 0.8) for s in (-1, 1))
    alae = "".join(fcurve(t, th, ((101.5, D(90 + s * 9.8)), (105, D(90 + s * 11.6)), (108.4, D(90 + s * 10.2))),
                             SKIN.deep, 0.8, 0.45) for s in (-1, 1))
    tip = patch_svg(t, th, tuple((101.2 + 2.0 * sin(a), D(88.5 + 2.6 * cos(a))) for a in (2 * pi * j / 12 for j in range(12))),
                    SKIN.light, 0.5, lift=1.2, min_visible=0.3, extra='filter="url(#blur1)"')
    bridge = fcurve(t, th, ((77, D(87.5)), (88, D(87.8)), (97, D(88.2))), SKIN.light, 1.8, 0.35,
                       extra='filter="url(#blur1)"')
    return alae + nostrils + bridge + tip


def freckles_svg(t: Tube, th: float) -> str:
    def one(i: int) -> str:
        y = rnd_range(79, 110, 901, i)
        p = 90 + (rnd(902, i) - 0.5) * 84
        near_eye = abs(y - 76) < 6.5 and min(abs(p - 63), abs(p - 117)) < 14
        if near_eye or rnd(903, i) > exp(-((p - 90) / 26) ** 2 * 1.2 - ((y - 90) / 14) ** 2 * 0.6):
            return ""
        q = project(t, th, y, D(p), 0.5)
        if q[2] < 0.15:
            return ""
        return '<circle cx="%s" cy="%s" r="%s" fill="%s" fill-opacity="%.2f"/>' % (
            fmt(q[0]), fmt(q[1]), fmt(rnd_range(0.3, 0.7, 904, i)), FRECKLE, rnd_range(0.18, 0.42, 905, i))
    return "".join(one(i) for i in range(95))


def blush_svg(t: Tube, th: float, ex: Expr) -> str:
    return "".join(patch_svg(t, th, tuple((99 - 2 * sm + 8 * sin(a), D(90 + s * 36 + 12 * cos(a))) for a in (2 * pi * j / 16 for j in range(16))),
                             "#d98a7c", 0.2 + 0.12 * sm, min_visible=0.4, extra='filter="url(#blur4)"')
                   for s, sm in ((-1, ex.smile_l), (1, ex.smile_r)))


def face_svg(t: Tube, th: float, ex: Expr, uid: str) -> str:
    return (blush_svg(t, th, ex) + nose_svg(t, th) + mouth_svg(t, th, ex) + freckles_svg(t, th)
            + eye_svg(t, th, 1, ex, uid) + eye_svg(t, th, -1, ex, uid)
            + brow_svg(t, th, 1, ex) + brow_svg(t, th, -1, ex))


# --------------------------------------------------------------------------
# Hair strands
# --------------------------------------------------------------------------
def strands_svg(t: Tube, th: float, seed: int, count: int = 360) -> str:
    part = 60.0

    def split_runs(pts):
        def step(acc, q):
            done, cur = acc
            if hair_mask(q[0], q[1]):
                return (done + (cur,) if len(cur) > 2 else done), ()
            return done, cur + (q,)
        done, cur = reduce(step, pts, ((), ()))
        return done + ((cur,) if len(cur) > 2 else ())

    def path_of(j: int) -> str:
        p0 = (j / count) * 360 + rnd_range(-0.7, 0.7, seed, j)
        rel = (p0 - part) % 360
        sweep = 36 * smooth01(1 - abs(rel - 70) / 110) if rel < 200 else -8 * smooth01((rel - 200) / 60)
        ph = rnd(seed, j, 3) * 0.8
        ystart = rnd_range(-7, 3, seed, j, 4)
        pts = tuple((y, D(p0 + sweep * smooth01((y + 4) / 64) + 3.0 * sin(y / 10.0 + ph) * smooth01((y - 30) / 30)))
                    for y in (ystart + 2.5 * s for s in range(70)))
        pts = tuple(q for q in pts if q[0] <= hair_end(q[1]) - 0.5)

        def draw(run, idx):
            q = project(t, th, run[len(run) // 2][0], run[len(run) // 2][1])
            col = mix(HAIR.deep, HAIR.light, clamp(q[3] * 1.2 + rnd_range(-0.25, 0.2, seed, j, 5, idx), 0, 1) ** 1.25)
            return curve_svg(t, th, run, col, rnd_range(0.7, 2.6, seed, j, 6), rnd_range(0.3, 0.7, seed, j, 7), lift=0.8)

        return "".join(draw(r, i) for i, r in enumerate(split_runs(pts)))

    return "".join(path_of(j) for j in range(count))


# --------------------------------------------------------------------------
# Costume features
# --------------------------------------------------------------------------
def blouse_features(t: Tube, th: float) -> str:
    def collar(side: int) -> str:
        pts = ((191.5, D(90 - side * 3)), (187.5, D(90 - side * 22)), (188.5, D(90 - side * 40)),
               (203, D(90 - side * 33)), (223, D(90 - side * 21)), (205, D(90 - side * 7)))
        shadow = patch_svg(t, th, tuple((y + 2.5, p + D(side * -1.5)) for y, p in pts), BLOUSE.deep, 0.5,
                           extra='filter="url(#blur2)"', min_visible=0.3)
        return (shadow + patch_svg(t, th, pts, "#f6efe0", 1.0, lift=1.2, min_visible=0.3)
                + curve_svg(t, th, pts + (pts[0],), BLOUSE.deep, 0.6, 0.5, lift=1.3))
    tie_tail = ((200, D(87.6)), (240, D(87.3)), (290, D(86.6)), (305, D(90)), (290, D(93.4)), (240, D(92.7)), (200, D(92.4)))
    knot = tuple((198 + 5 * sin(a), D(90 + 3.6 * cos(a))) for a in (2 * pi * j / 14 for j in range(14)))
    return (collar(1) + collar(-1)
            + patch_svg(t, th, tuple((y + 2, p + D(1.2)) for y, p in tie_tail), BLOUSE.deep, 0.45,
                        extra='filter="url(#blur2)"', min_visible=0.3)
            + poly_svg(t, th, tie_tail, TIE, 1.0, lift=1.4, min_visible=0.3)
            + curve_svg(t, th, ((205, D(89.5)), (296, D(89.0))), "#5a2a2f", 0.7, 0.5, lift=1.5)
            + patch_svg(t, th, knot, "#6a3237", 1.0, lift=1.8, min_visible=0.3))


def jacket_features(t: Tube, th: float, uid: str) -> str:
    def lapel(side: int) -> str:
        ys = tuple(198 + i * 2.0 for i in range(118))  # 198..432
        inner = tuple((y, D(90 - side * OPEN_H(y))) for y in ys)
        outer = tuple((y, D(90 - side * (OPEN_H(y) + LAPEL_W(y)))) for y in reversed(ys))
        poly = inner + outer
        drop = poly_svg(t, th, tuple((y + 3, p - D(side * 2)) for y, p in poly), "#111114", 0.55,
                        extra='filter="url(#blur3)"', min_visible=0.2)
        face = poly_svg(t, th, poly, "#46474e", 1.0, lift=1.6, min_visible=0.2)
        roll = curve_svg(t, th, inner[2:-4], "#6b6d75", 1.2, 0.55, lift=1.8)
        edge = curve_svg(t, th, outer, "#16161a", 0.9, 0.7, lift=1.8)
        notch = curve_svg(t, th, ((249, D(90 - side * (OPEN_H(249) + 9))), (251.5, D(90 - side * (OPEN_H(251.5) + 2.5)))),
                          "#111114", 1.1, 0.8, lift=1.9)
        return drop + face + roll + edge + notch

    def pocket(side: int) -> str:
        a, b = 26, 60
        box = ((478, D(90 - side * a)), (478, D(90 - side * b)), (548, D(90 - side * (b + 1))), (548, D(90 - side * (a - 1))))
        flap = ((478, D(90 - side * a)), (478, D(90 - side * b)), (493, D(90 - side * b)), (493, D(90 - side * a)))
        flap_shadow = curve_svg(t, th, tuple((496, D(90 - side * (a + (b - a) * u / 8))) for u in range(9)),
                                "#141417", 2.6, 0.45, extra='filter="url(#blur1)"')
        return (curve_svg(t, th, box + (box[0],), "#1b1b1f", 0.9, 0.65, smooth=False)
                + poly_svg(t, th, flap, "#404148", 0.65, lift=0.8, min_visible=0.4)
                + curve_svg(t, th, flap[1:3] + (flap[3],), "#17171a", 0.9, 0.8, smooth=False) + flap_shadow)

    front_edge = ((432, D(90)), (500, D(89.5)), (560, D(88.5)), (578, D(84)), (586, D(76)))
    button = project(t, th, 432, D(90), 2.0)
    btn = ('<circle cx="%s" cy="%s" r="4" fill="#1a1918"/><circle cx="%s" cy="%s" r="1.4" fill="#6c6a66"/>'
           % (fmt(button[0]), fmt(button[1]), fmt(button[0] - 1.2), fmt(button[1] - 1.2))) if button[2] > 0.05 else ""
    hem = curve_svg(t, th, tuple((584.5, D(a)) for a in range(0, 362, 4)), "#141417", 1.6, 0.6)
    back_seam = curve_svg(t, th, tuple((y, D(270)) for y in range(204, 587, 8)), "#17171b", 1.0, 0.6)
    collar_roll = curve_svg(t, th, tuple((203 + 3 * sin(D(a)) ** 2, D(a)) for a in range(150, 392, 6)), "#16161a", 1.0, 0.55)
    return (lapel(1) + lapel(-1) + pocket(1) + pocket(-1)
            + curve_svg(t, th, front_edge, "#141417", 1.2, 0.75, lift=0.8) + btn + hem + back_seam + collar_roll)


def sleeve_features(t: Tube, th: float, side: int) -> str:
    cuff = curve_svg(t, th, tuple((530, D(a)) for a in range(0, 362, 6)), "#17171b", 0.9, 0.55)
    hem = curve_svg(t, th, tuple((556, D(a)) for a in range(0, 362, 6)), "#111114", 1.4, 0.6)
    pb = 90 + side * 150
    buttons = "".join(
        ('<circle cx="%s" cy="%s" r="2.2" fill="#1a1918"/>' % (fmt(q[0]), fmt(q[1]))) if q[2] > 0.1 else ""
        for q in (project(t, th, y, D(pb), 1.0) for y in (538, 547)))
    return cuff + hem + buttons


def hand_features(t: Tube, th: float, side: int) -> str:
    po = 0 if side > 0 else 180
    return "".join(curve_svg(t, th, ((620, D(po + o)), (636, D(po + o * 1.05)), (650, D(po + o * 1.1))),
                             SKIN.deep, 0.65, 0.5) for o in (-24, -8, 8))


def skirt_features(t: Tube, th: float) -> str:
    recess = poly_svg(t, th, ((640, D(89.6)), (640, D(90.4)), (831, D(92.8)), (831, D(87.2))), "#0c1c1e", 0.55,
                      min_visible=0.5, extra='filter="url(#blur1)"')
    folds = "".join(curve_svg(t, th, ((640, D(90 + s * 0.6)), (735, D(90 + s * 2)), (831, D(90 + s * 3.4))),
                              "#0d1f21", 0.9, 0.75) for s in (-1, 1))
    hi = "".join(curve_svg(t, th, ((660, D(90 + s * 4.2)), (831, D(90 + s * 5.5))), SKIRT.light, 1.3, 0.35)
                 for s in (-1, 1))
    hem = curve_svg(t, th, tuple((829.5, D(a)) for a in range(0, 362, 4)), "#0b1a1c", 1.5, 0.6)
    kick = curve_svg(t, th, ((740, D(270)), (831, D(270))), "#0b1a1c", 1.0, 0.7)
    return recess + folds + hi + hem + kick


def leg_features(t: Tube, th: float) -> str:
    seam = curve_svg(t, th, tuple((y, D(270)) for y in range(832, 1060, 6)), "#8a6450", 0.75, 0.7)
    return seam


def shoe_features(t: Tube, th: float, side: int) -> str:
    eyelets = "".join(curve_svg(t, th, ((y, D(81)), (y + 3.2, D(99))), "#2b1a10", 0.9, 0.85)
                      + curve_svg(t, th, ((y, D(99)), (y + 3.2, D(81))), "#2b1a10", 0.9, 0.6)
                      for y in (1060, 1065, 1070))
    facing = curve_svg(t, th, ((1058, D(78)), (1072, D(84)), (1075, D(90)), (1072, D(96)), (1058, D(102))),
                       "#24160d", 0.8, 0.7)
    cap = curve_svg(t, th, tuple((1093 - 6 * sin(D(a)) ** 3, D(a)) for a in range(30, 152, 6)), "#24160d", 0.8, 0.65)
    welt = curve_svg(t, th, tuple((1105, D(a)) for a in range(0, 362, 6)), "#1a100a", 1.0, 0.6)
    return facing + eyelets + cap + welt


# --------------------------------------------------------------------------
# Figure assembly
# --------------------------------------------------------------------------
def depth_of(tube: Tube, th: float, y: float) -> float:
    c = tube.centre(y)
    return rotate((c[0], y, c[1]), th)[2]


def contour(p, colour: str, alpha: float) -> str:
    """Hand-drawn style contour around a painted region (edge filter, then paint wobble)."""
    if not p.region_d:
        return ""
    return '<path d="%s" fill="%s" opacity="%.2f" filter="url(#edge)"/>' % (p.region_d, colour, alpha)


def figure_svg(model: Model, th_deg: float, ex: Expr, uid: str, seed: int, body: bool = True) -> str:
    th = deg(th_deg)
    T, G = model.tubes, model.grids
    masks = {"hair": hair_mask, "jacket": jacket_mask}
    S = {name: view_samples(G[name], th, masks.get(name, lambda y, p: False)) for name in T}
    mats = {"head": SKIN, "neck": SKIN, "hair": HAIR, "blouse": BLOUSE, "jacket": JACKET, "skirt": SKIRT,
            "legL": STOCKING, "legR": STOCKING, "handL": SKIN, "handR": SKIN, "sleeveL": JACKET, "sleeveR": JACKET,
            "heelL": SOLE, "heelR": SOLE}
    P = {name: paint("%s_%s" % (uid, name), S[name], m, seed + 13 * i)
         for i, (name, m) in enumerate(sorted(mats.items())) if name in T}
    if body:
        P = {**P,
             **{"shoe" + n: paint("%s_shoe%s" % (uid, n), S["shoe" + n], SHOE, seed + 300 + i,
                                  extra_ok=lambda q: q.y < 1104.5) for i, n in enumerate("LR")},
             **{"sole" + n: paint("%s_sole%s" % (uid, n), S["shoe" + n], SOLE, seed + 310 + i,
                                  extra_ok=lambda q: q.y >= 1104.5) for i, n in enumerate("LR")}}
    sh = lambda src, dst, dx, dy, col, a, b: cast_shadow(P[src].region_d, P[dst].clip_id, dx, dy, col, a, b)
    side_name = lambda s: "L" if s > 0 else "R"
    far = tuple(s for s in (1, -1) if depth_of(T["sleeve" + side_name(s)], th, 380) < -25)
    near = tuple(s for s in (1, -1) if s not in far)

    def leg(s: int) -> str:
        n = side_name(s)
        return (P["leg" + n].svg + sh("skirt", "leg" + n, 2, 6, "#3c2a20", 0.45, 4) + contour(P["leg" + n], "#6e4c3a", 0.35)
                + leg_features(T["leg" + n], th) + P["heel" + n].svg + P["shoe" + n].svg + P["sole" + n].svg
                + contour(P["shoe" + n], "#1e120a", 0.5) + shoe_features(T["shoe" + n], th, s))

    def arm(s: int) -> str:
        n = side_name(s)
        hand = (P["hand" + n].svg + sh("sleeve" + n, "hand" + n, 1, 5, "#5a3a2c", 0.5, 2)
                + contour(P["hand" + n], "#8a5a46", 0.45) + hand_features(T["hand" + n], th, s)) if body else ""
        return hand + P["sleeve" + n].svg + contour(P["sleeve" + n], "#0e0e10", 0.5) + sleeve_features(T["sleeve" + n], th, s)

    back = silhouette(S["hair"], lambda q: not q.masked)
    floor = ('<ellipse cx="%s" cy="1112" rx="%s" ry="16" fill="#5b4a37" opacity="0.28" filter="url(#blur8)"/>'
             % (fmt(rotate((0, 0, 30), th)[0]), fmt(110 + 40 * abs(sin(th)))))
    legs = sorted((1, -1), key=lambda s: depth_of(T["leg" + side_name(s)], th, 900)) if body else ()
    lower = ((floor + "".join(leg(s) for s in legs) + P["skirt"].svg + sh("jacket", "skirt", 2, 7, "#081517", 0.6, 4)
              + "".join(sh("hand" + side_name(s), "skirt", 5, 3, "#081517", 0.35, 3) for s in near)
              + contour(P["skirt"], "#081517", 0.5) + skirt_features(T["skirt"], th)) if body else "")
    torso = (P["neck"].svg + sh("head", "neck", 2, 9, "#7b5444", 0.6, 4) + contour(P["neck"], "#8a5a46", 0.35)
             + P["blouse"].svg + sh("jacket", "blouse", 2, 2.5, "#6f6352", 0.55, 2) + blouse_features(T["blouse"], th)
             + P["jacket"].svg
             + "".join(sh("sleeve" + side_name(s), "jacket", 5, 3, "#111114", 0.45, 4) for s in near)
             + '<g clip-path="url(#%s)"><path d="%s" fill="#0e0e10" opacity="0.4" transform="translate(3 6)" '
               'filter="url(#blur4)"/></g>' % (P["jacket"].clip_id, back)
             + contour(P["jacket"], "#0b0b0d", 0.55) + jacket_features(T["jacket"], th, uid))
    head = ('<path d="%s" fill="%s"/>' % (back, mix(HAIR.deep, HAIR.shade, 0.55))
            + P["head"].svg + sh("hair", "head", 3, 4, "#6d4433", 0.5, 3) + contour(P["head"], "#8a5a46", 0.3)
            + face_svg(T["head"], th, ex, uid)
            + P["hair"].svg + contour(P["hair"], "#1a0d07", 0.45) + strands_svg(T["hair"], th, seed + 7)
            + curve_svg(T["hair"], th, tuple((y, D(60)) for y in range(0, 22, 3)), "#b98d72", 0.9, 0.55, lift=0.6))
    return lower + "".join(arm(s) for s in far) + torso + "".join(arm(s) for s in near) + head


# --------------------------------------------------------------------------
# Props (2D, hand-authored)
# --------------------------------------------------------------------------
def painted2d(uid: str, d: str, bbox, base: str, light: str, shade: str, seed: int, density: float = 1 / 60.0,
              flow: float = 0.0, edge: str = "#1b120c") -> str:
    x0, y0, x1, y1 = bbox
    n = int((x1 - x0) * (y1 - y0) * density)

    def stroke(i: int) -> str:
        x = rnd_range(x0, x1, seed, i, 1)
        y = rnd_range(y0, y1, seed, i, 2)
        tt = clamp(((x - x0) / (x1 - x0) * 0.5 + (y - y0) / (y1 - y0) * 0.5), 0, 1)
        col = mix(light, shade, tt + rnd_range(-0.25, 0.25, seed, i, 3))
        a = flow + rnd_range(-0.35, 0.35, seed, i, 4)
        L = rnd_range(6, 16, seed, i, 5)
        return '<path d="M%s %sl%s %s" stroke="%s" stroke-width="%s" stroke-opacity="%.2f"/>' % (
            fmt(x), fmt(y), fmt(L * cos(a)), fmt(L * sin(a)), col, fmt(rnd_range(1.5, 3.5, seed, i, 6)),
            rnd_range(0.15, 0.4, seed, i, 7))

    gid = "g_" + uid
    return ('<linearGradient id="%s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="%s"/>'
            '<stop offset="0.55" stop-color="%s"/><stop offset="1" stop-color="%s"/></linearGradient>'
            '<clipPath id="c%s"><path d="%s"/></clipPath>'
            '<path d="%s" fill="url(#%s)"/>'
            '<g clip-path="url(#c%s)" fill="none" stroke-linecap="round">%s</g>'
            '<path d="%s" fill="none" stroke="%s" stroke-width="1.6" stroke-opacity="0.55"/>') % (
        gid, light, base, shade, gid, d, d, gid, gid, "".join(stroke(i) for i in range(n)), d, edge)


def instrument_case() -> str:
    body = "M34 62H326Q342 62 342 78V238Q342 254 326 254H34Q18 254 18 238V78Q18 62 34 62Z"
    lid = "M18 108H342"
    corners = "".join('<path d="%s" fill="#b89a60" stroke="#6e5a2f" stroke-width="1"/>' % d for d in (
        "M18 92V78Q18 62 34 62H48V70H36Q26 70 26 80V92Z", "M342 92V78Q342 62 326 62H312V70H324Q334 70 334 80V92Z",
        "M18 224V238Q18 254 34 254H48V246H36Q26 246 26 236V224Z", "M342 224V238Q342 254 326 254H312V246H324Q334 246 334 236V224Z"))
    handle = ('<path d="M138 64C138 22 222 22 222 64" fill="none" stroke="#4e2f1b" stroke-width="15" stroke-linecap="round"/>'
              '<path d="M142 58C144 30 216 30 218 58" fill="none" stroke="#86593a" stroke-width="3" stroke-opacity="0.7"/>'
              '<rect x="128" y="56" width="20" height="14" rx="3" fill="#b89a60" stroke="#6e5a2f"/>'
              '<rect x="212" y="56" width="20" height="14" rx="3" fill="#b89a60" stroke="#6e5a2f"/>')
    clasp = ('<rect x="160" y="96" width="40" height="26" rx="4" fill="#c2a56a" stroke="#6e5a2f" stroke-width="1.2"/>'
             '<circle cx="180" cy="106" r="3" fill="#3d3220"/><rect x="179" y="107" width="2" height="7" fill="#3d3220"/>')
    stitch = ('<path d="M30 74H330V242H30Z" fill="none" stroke="#d8c39a" stroke-width="1.2" stroke-dasharray="4 4" stroke-opacity="0.7"/>'
              '<path d="M30 102H330M30 114H330" fill="none" stroke="#d8c39a" stroke-width="1.1" stroke-dasharray="4 4" stroke-opacity="0.6"/>')
    rings = ('<path d="M18 120h-8a10 10 0 0 0 0 20h8" fill="none" stroke="#b89a60" stroke-width="3.5"/>'
             '<path d="M342 120h8a10 10 0 0 1 0 20h-8" fill="none" stroke="#b89a60" stroke-width="3.5"/>')
    shadow = '<ellipse cx="180" cy="262" rx="170" ry="12" fill="#5b4a37" opacity="0.3" filter="url(#blur6)"/>'
    return (shadow + handle + painted2d("case", body, (18, 62, 342, 254), "#7a4a2a", "#a46d43", "#4a2a17", 31)
            + '<path d="%s" stroke="#3a2212" stroke-width="2.2" fill="none"/>' % lid + stitch + corners + clasp + rings)


def meter() -> str:
    box = "M22 22H238Q250 22 250 34V206Q250 218 238 218H22Q10 218 10 206V34Q10 22 22 22Z"
    grain = "".join('<path d="M14 %s C80 %s 170 %s 246 %s" fill="none" stroke="#2e1c10" stroke-width="0.8" stroke-opacity="0.35"/>'
                    % (fmt(y), fmt(y + rnd_range(-4, 4, 70, i)), fmt(y + rnd_range(-4, 4, 71, i)), fmt(y + rnd_range(-2, 2, 72, i)))
                    for i, y in enumerate(range(30, 216, 9)))
    cx, cy, R = 130, 104, 76
    px, py, ra = 130, 150, 70

    def at(a: float, r: float):
        return px + r * cos(a), py - r * sin(a)

    def tick(v: int) -> str:
        a = deg(150 - 120 * v / 150)
        major = v % 25 == 0
        x0, y0 = at(a, ra)
        x1, y1 = at(a, ra - (10 if major else 5))
        return '<path d="M%s %sL%s %s" stroke="#2a2520" stroke-width="%s"/>' % (
            fmt(x0), fmt(y0), fmt(x1), fmt(y1), "1.4" if major else "0.8")

    labels = "".join('<text x="%s" y="%s" font-family="Bitstream Charter, serif" font-size="10" fill="#2a2520" '
                     'text-anchor="middle">%d</text>' % (fmt(at(deg(150 - 120 * v / 150), ra - 20)[0]),
                                                         fmt(at(deg(150 - 120 * v / 150), ra - 20)[1] + 3.5), v)
                     for v in (0, 50, 100, 150))
    arc_a, arc_b = at(deg(150), ra), at(deg(30), ra)
    arc = '<path d="M%s %sA%s %s 0 0 1 %s %s" fill="none" stroke="#2a2520" stroke-width="1"/>' % (
        fmt(arc_a[0]), fmt(arc_a[1]), ra, ra, fmt(arc_b[0]), fmt(arc_b[1]))
    na = deg(150 - 120 * 62 / 150)
    nx, ny = at(na, ra + 2)
    needle = ('<path d="M%s %sL%s %s" stroke="#1a1714" stroke-width="1.6"/>'
              '<circle cx="%s" cy="%s" r="6.5" fill="#1d1a17"/><circle cx="%s" cy="%s" r="2" fill="#6e6a62"/>'
              % (px, py, fmt(nx), fmt(ny), px, py, px - 1.5, py - 1.5))
    dial = ('<circle cx="%d" cy="%d" r="%d" fill="#efe6cf"/>' % (cx, cy, R)
            + '<circle cx="%d" cy="%d" r="%d" fill="none" stroke="#e3d8bf" stroke-width="10" opacity="0.6"/>' % (cx, cy, R - 6)
            + arc + "".join(tick(v) for v in range(0, 151, 5)) + labels
            + '<text x="130" y="134" font-family="Bitstream Charter, serif" font-size="10" letter-spacing="2" '
              'fill="#2a2520" text-anchor="middle">VOLTS</text>'
            + needle
            + '<path d="M78 70A70 70 0 0 1 150 38" fill="none" stroke="#ffffff" stroke-width="5" stroke-opacity="0.35" stroke-linecap="round"/>'
            + '<circle cx="%d" cy="%d" r="%d" fill="none" stroke="#b89a60" stroke-width="8"/>' % (cx, cy, R + 3)
            + '<circle cx="%d" cy="%d" r="%d" fill="none" stroke="#7d6638" stroke-width="1.2"/>' % (cx, cy, R + 7))
    posts = "".join('<circle cx="%d" cy="200" r="11" fill="#b89a60" stroke="#6e5a2f" stroke-width="1.2"/>'
                    '<circle cx="%d" cy="198" r="4" fill="#e0c88e"/>'
                    '<text x="%d" y="184" font-family="Bitstream Charter, serif" font-size="13" fill="#e8d9b5" '
                    'text-anchor="middle">%s</text>' % (x, x - 2, x, lab) for x, lab in ((70, "+"), (190, "−")))
    leads = ('<path d="M70 206C64 250 20 262 30 300C40 330 110 316 120 300" fill="none" stroke="#7d2a24" stroke-width="5" stroke-linecap="round"/>'
             '<path d="M190 206C200 252 250 250 236 296C226 326 160 330 150 310" fill="none" stroke="#1e1e1e" stroke-width="5" stroke-linecap="round"/>'
             '<path d="M120 300l26 -12" stroke="#2a2520" stroke-width="9" stroke-linecap="round"/>'
             '<path d="M146 288l14 -6" stroke="#b9b3a6" stroke-width="2.4" stroke-linecap="round"/>'
             '<path d="M150 310l-26 8" stroke="#2a2520" stroke-width="9" stroke-linecap="round"/>'
             '<path d="M124 318l-14 4" stroke="#b9b3a6" stroke-width="2.4" stroke-linecap="round"/>')
    shadow = '<ellipse cx="130" cy="226" rx="122" ry="10" fill="#5b4a37" opacity="0.3" filter="url(#blur6)"/>'
    return (shadow + painted2d("meter", box, (10, 22, 250, 218), "#5a3a26", "#87593a", "#33200f", 41) + grain
            + dial + posts + leads)


def notebook_and_pen() -> str:
    cover = "M44 26H258Q266 26 266 34V206Q266 214 258 214H44Z"
    paper = '<path d="M48 30H262Q272 30 272 40V210Q272 220 262 220H48Z" fill="#eadfc8" stroke="#bfb08f" stroke-width="1"/>'
    pages = "".join('<path d="M%s 36V214" stroke="#cdbf9f" stroke-width="0.6"/>' % fmt(266 + i * 1.2) for i in range(4))
    spine = '<path d="M30 26H70V214H30Q22 214 22 206V34Q22 26 30 26Z" fill="#4b2c1c"/>'
    spine_hi = '<path d="M36 30V210" stroke="#7a4e33" stroke-width="3" stroke-opacity="0.6"/>'
    corners = ('<path d="M232 26H258Q266 26 266 34V60Z" fill="#4b2c1c"/>'
               '<path d="M232 214H258Q266 214 266 206V180Z" fill="#4b2c1c"/>')
    label = ('<rect x="128" y="74" width="92" height="40" rx="3" fill="#efe6cf" stroke="#8d7c5a" stroke-width="1"/>'
             '<path d="M138 88H210M138 100H196" stroke="#a69676" stroke-width="0.8"/>')
    ribbon = '<path d="M196 214v34l6 -8 6 8v-34" fill="#783b40"/>'
    book = ('<g transform="rotate(-5 150 120)">' + paper + pages + ribbon
            + painted2d("note", cover, (44, 26, 266, 214), "#23494d", "#3e6b6d", "#13292b", 51)
            + spine + spine_hi + corners + label + "</g>")
    pen = ('<g transform="translate(70 238) rotate(-17)">'
           '<rect x="0" y="-7" width="150" height="14" rx="7" fill="#1d1b1a"/>'
           '<rect x="150" y="-6" width="70" height="12" rx="5" fill="#252220"/>'
           '<path d="M220 -5L246 0L220 5Z" fill="#c4a15e"/>'
           '<rect x="146" y="-7.5" width="6" height="15" fill="#c4a15e"/>'
           '<rect x="8" y="-9" width="58" height="4" rx="2" fill="#c4a15e"/>'
           '<path d="M6 -3H210" stroke="#7d7a74" stroke-width="1.6" stroke-opacity="0.6"/></g>')
    shadow = '<ellipse cx="160" cy="236" rx="130" ry="12" fill="#5b4a37" opacity="0.3" filter="url(#blur6)"/>'
    return shadow + book + pen


def cloche() -> str:
    crown = "M44 150C34 62 92 22 150 22C214 24 256 72 250 150Z"
    brim = "M22 150C64 140 220 138 268 148C264 160 252 166 238 164C170 158 96 162 44 180C30 176 20 166 22 150Z"
    band = "M38 124C100 112 200 112 252 124L253 146C200 136 100 136 40 148Z"
    pleat = '<path d="M64 118 l-10 30 l18 -4 z" fill="#1a3537"/><path d="M60 120l-4 22" stroke="#3e6a6c" stroke-width="1.5"/>'
    shadow = '<ellipse cx="145" cy="184" rx="125" ry="10" fill="#5b4a37" opacity="0.3" filter="url(#blur6)"/>'
    return (shadow + painted2d("crown", crown, (34, 22, 256, 150), "#3d3d42", "#63646b", "#222226", 61)
            + painted2d("band", band, (38, 112, 253, 148), "#23494d", "#3e6a6c", "#152d30", 62, flow=0.0)
            + pleat + painted2d("brim", brim, (20, 138, 268, 180), "#38383d", "#5a5b61", "#1f1f23", 63))


# --------------------------------------------------------------------------
# Sheet layout
# --------------------------------------------------------------------------
def text(x, y, s, size=20, family="Inter, sans-serif", fill=INK, anchor="start", weight="400", spacing="0",
         style="normal", opacity=1.0) -> str:
    return ('<text x="%s" y="%s" font-family="%s" font-size="%s" fill="%s" text-anchor="%s" font-weight="%s" '
            'letter-spacing="%s" font-style="%s" fill-opacity="%.2f">%s</text>'
            % (fmt(x), fmt(y), family, fmt(size), fill, anchor, weight, spacing, style, opacity, s))


SERIF = "Bitstream Charter, Caladea, serif"


def swatch(x: float, y: float, colour: str, label: str, sub: str, i: int) -> str:
    d = "M%s %sh150v84h-150Z" % (fmt(x), fmt(y))
    return (painted2d("sw%d" % i, d, (x, y, x + 150, y + 84), colour, mix(colour, "#ffffff", 0.18),
                      mix(colour, "#000000", 0.25), 80 + i, density=1 / 40.0, edge=mix(colour, "#000000", 0.4))
            + text(x, y + 108, label, 17, SERIF, INK) + text(x, y + 130, sub, 14, "JetBrains Mono, monospace", "#5d5545"))


def sheet() -> str:
    full = build_model()
    headm = build_model(ymax=330)
    scale = 1.2
    top = 300
    views = ((330, 0, "FRONT"), (800, 35, "THREE-QUARTER"), (1270, 90, "PROFILE"), (1740, 180, "BACK"))
    figs = "".join('<g transform="translate(%s %s) scale(%s)" filter="url(#paint)">%s</g>'
                   % (fmt(cx), fmt(top), scale, figure_svg(full, th, NEUTRAL, "v%d" % i, 1000 + i * 100))
                   + text(cx, top + FIG_H * scale + 70, lab, 22, "Inter, sans-serif", INK, "middle", "600", "4")
                   for i, (cx, th, lab) in enumerate(views))
    guide_ys = (0, 150, 300, 450, 600, 750, 900, 1050, FIG_H)
    guides = "".join('<path d="M80 %sH1990" stroke="%s" stroke-width="%s" stroke-dasharray="%s"/>'
                     % (fmt(top + y * scale), RULE, "1.6" if y in (0, FIG_H) else "0.8",
                        "none" if y in (0, FIG_H) else "6 8") for y in guide_ys)
    scale_bar = ('<path d="M100 %sV%s" stroke="%s" stroke-width="2"/>' % (fmt(top), fmt(top + FIG_H * scale), INK)
                 + "".join('<path d="M92 %sH108" stroke="%s" stroke-width="1.5"/>' % (fmt(top + FIG_H * scale - f * scale * FIG_H / 66), INK)
                           for f in range(0, 67, 12))
                 + text(118, top + 22, "5 ft 6 in", 18, SERIF, INK, "start", "400", "0", "italic")
                 + text(118, top + FIG_H * scale - 10, "0", 16, SERIF, INK))

    studies = ((0, Expr(raise_l=0.6, raise_r=0.8), "Attentive"),
               (32, Expr(lid=0.22, knit=0.9, raise_l=-0.4, raise_r=0.4, gaze=-4), "Concentrating"),
               (-24, Expr(smile_l=0.25, smile_r=0.85, raise_r=1.6, lid=0.1, gaze=3), "Wry amusement"))
    hs = 1.85
    heads = "".join(
        '<clipPath id="hc%d"><rect x="%s" y="250" width="410" height="500" rx="6"/></clipPath>'
        '<g clip-path="url(#hc%d)"><rect x="%s" y="250" width="410" height="500" fill="#e9dec7"/>'
        '<g transform="translate(%s 300) scale(%s)" filter="url(#paint)">%s</g></g>'
        '<rect x="%s" y="250" width="410" height="500" rx="6" fill="none" stroke="%s" stroke-width="1.2"/>'
        % (i, fmt(x), i, fmt(x), fmt(x + 205), hs, figure_svg(headm, th, ex, "h%d" % i, 2000 + i * 50, body=False),
           fmt(x), RULE)
        + text(x + 205, 785, lab, 21, SERIF, INK, "middle", "400", "0.5", "italic")
        for i, (x, (th, ex, lab)) in enumerate(zip((2070, 2500, 2930), studies)))

    props = ('<g transform="translate(2070 880)">%s</g>' % instrument_case()
             + text(2250, 1170, "Leather instrument case", 19, SERIF, INK, "middle")
             + text(2250, 1194, "brass fittings, carry strap rings", 14, "Inter, sans-serif", "#5d5545", "middle")
             + '<g transform="translate(2480 860)">%s</g>' % meter()
             + text(2610, 1214, "Portable test meter with leads", 19, SERIF, INK, "middle")
             + text(2610, 1238, "generic original design, not a specific maker", 14, "Inter, sans-serif", "#5d5545", "middle")
             + '<g transform="translate(2930 880)">%s</g>' % notebook_and_pen()
             + text(3080, 1170, "Clothbound notebook, fountain pen", 19, SERIF, INK, "middle")
             + '<g transform="translate(2120 1290)">%s</g>' % cloche()
             + text(2265, 1500, "Felt cloche (outdoor wear)", 19, SERIF, INK, "middle"))

    sw = (("#3b3c42", "Jacket", "charcoal wool #3b3c42"), ("#23494d", "Skirt", "deep petrol wool #23494d"),
          ("#eee5d3", "Blouse", "ivory cotton #eee5d3"), ("#783b40", "Tie", "oxblood ribbon #783b40"),
          ("#5a3a25", "Oxfords", "brown calf #5a3a25"), ("#c9a487", "Stockings", "seamed, tan #c9a487"),
          ("#5b3422", "Hair", "chestnut #5b3422"), ("#6e8574", "Eyes", "gray-green #6e8574"))
    swatches = "".join(swatch(2520 + (i % 4) * 210, 1300 + (i // 4) * 170, c, a, b, i) for i, (c, a, b) in enumerate(sw))

    notes = (
        "Age 26 · 5 ft 6 in · medium build · electrical engineer",
        "Angular oval face, defined cheekbones, straight nose, gray-green eyes, fair freckled skin, asymmetric brows",
        "Chin-length side-parted chestnut bob with soft waves; part on her left, fringe swept to her right",
        "Hip-length unbelted charcoal jacket, notched lapels, single low button, patch pockets with flaps",
        "Ivory cotton blouse with soft pointed collar and narrow oxblood tie",
        "Straight deep-petrol wool skirt with front inverted pleat; hem just below the knee",
        "Seamed tan stockings; low-heeled brown oxfords",
    )
    note_block = (text(80, 1880, "CONTINUITY NOTES", 18, "Inter, sans-serif", INK, "start", "600", "3")
                  + "".join(text(80, 1918 + i * 30, s, 19, SERIF, "#2e2a22") for i, s in enumerate(notes[:4]))
                  + "".join(text(1060, 1918 + i * 30, s, 19, SERIF, "#2e2a22") for i, s in enumerate(notes[4:])))
    method = text(1060, 2008, "Four views projected from one figure model · studio light from upper left",
                  16, "Inter, sans-serif", "#5d5545")

    title = (text(80, 130, "ELEANOR VOSS", 76, SERIF, INK, "start", "400", "10")
             + text(84, 182, "Character continuity sheet · electrical engineer · 1927", 26, SERIF, "#3a3428",
                    "start", "400", "1", "italic")
             + '<path d="M80 214H3320" stroke="%s" stroke-width="1.4"/>' % RULE
             + text(3320, 110, ASSET_ID, 22, "JetBrains Mono, monospace", "#4a4232", "end")
             + text(3320, 146, "CANDIDATE · NOT APPROVED · NOT FOR PUBLICATION", 17,
                    "Inter, sans-serif", "#783b40", "end", "600", "2.5")
             + text(3320, 178, "Original work authored from written brief; no image inputs", 15,
                    "Inter, sans-serif", "#5d5545", "end"))
    divider = '<path d="M2030 250V2140" stroke="%s" stroke-width="1"/>' % RULE
    section_labels = (text(2070, 236, "EXPRESSIONS", 16, "Inter, sans-serif", "#5d5545", "start", "600", "3")
                      + text(2070, 852, "EQUIPMENT AND ACCESSORIES", 16, "Inter, sans-serif", "#5d5545", "start", "600", "3")
                      + text(2520, 1280, "MATERIAL COLOURS (AUTHORED VALUES)", 16, "Inter, sans-serif", "#5d5545", "start", "600", "3"))

    background = ('<rect width="%d" height="%d" fill="%s"/>' % (W, H, PAPER)
                  + '<rect width="%d" height="%d" filter="url(#mottle)" opacity="0.5"/>' % (W, H)
                  + '<rect width="%d" height="%d" filter="url(#paper)" opacity="0.45"/>' % (W, H)
                  + '<radialGradient id="vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stop-color="#000" stop-opacity="0"/>'
                    '<stop offset="1" stop-color="#3b2a14" stop-opacity="0.22"/></radialGradient>'
                  + '<rect width="%d" height="%d" fill="url(#vig)"/>' % (W, H))
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d">'
            '<title>Eleanor Voss continuity sheet (%s, candidate)</title>%s%s%s%s%s%s%s%s%s%s%s%s%s</svg>'
            % (W, H, W, H, ASSET_ID, defs(), background, guides, scale_bar, figs, divider, section_labels, heads,
               props, swatches, title, note_block, method))


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "sheet.svg"
    svg = sheet()
    with open(out, "w", encoding="utf-8") as fh:
        fh.write(svg)
    print("wrote", out, len(svg), "bytes")
