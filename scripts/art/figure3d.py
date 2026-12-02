"""Lathe-section figure renderer for Aevor original artwork.

The renderer builds a figure from horizontal cross-sections (a "lathe" model),
projects it orthographically at any turn angle and paints it as layered SVG:
flat base colour, form shading from a fixed studio light, painterly brush
strokes that follow the form, and surface features (seams, eyes, lapels)
projected from the same model. Because every view is projected from one
model, front, three-quarter, profile and back views stay consistent.

Every function is pure: inputs are immutable values (tuples, NamedTuples,
closures over immutable data) and outputs are new values or SVG strings.
Randomness is a pure hash of integer keys, so renders are reproducible.

No image inputs of any kind are used. All geometry is authored as numbers.
"""
from __future__ import annotations

from bisect import bisect_right
from functools import reduce
from math import cos, exp, pi, radians, sin, sqrt
from typing import Callable, NamedTuple, Sequence, Tuple

Vec3 = Tuple[float, float, float]
Vec2 = Tuple[float, float]

# --------------------------------------------------------------------------
# Deterministic randomness (pure)
# --------------------------------------------------------------------------
_M64 = (1 << 64) - 1


def _splitmix(x: int) -> int:
    z = (x + 0x9E3779B97F4A7C15) & _M64
    z = ((z ^ (z >> 30)) * 0xBF58476D1CE4E5B9) & _M64
    z = ((z ^ (z >> 27)) * 0x94D049BB133111EB) & _M64
    return z ^ (z >> 31)


def rnd(*keys: int) -> float:
    """Uniform [0,1) value that is a pure function of the integer keys."""
    return reduce(lambda acc, k: _splitmix(acc ^ (k & _M64)), keys, 0x51A7E) / 2.0**64


def rnd_range(lo: float, hi: float, *keys: int) -> float:
    return lo + (hi - lo) * rnd(*keys)


# --------------------------------------------------------------------------
# Small numeric helpers
# --------------------------------------------------------------------------
def clamp(v: float, lo: float, hi: float) -> float:
    return lo if v < lo else hi if v > hi else v


def smooth01(t: float) -> float:
    t = clamp(t, 0.0, 1.0)
    return t * t * (3 - 2 * t)


def ang_diff(a: float, b: float) -> float:
    """Signed smallest difference between two angles in radians."""
    d = (a - b) % (2 * pi)
    return d - 2 * pi if d > pi else d


def deg(d: float) -> float:
    return radians(d)


def pchip(points: Sequence[Tuple[float, float]]) -> Callable[[float], float]:
    """Monotone piecewise cubic interpolation (Fritsch-Carlson); clamps ends."""
    xs = tuple(p[0] for p in points)
    ys = tuple(p[1] for p in points)
    n = len(xs)
    if n == 1:
        return lambda _x: ys[0]
    hs = tuple(xs[i + 1] - xs[i] for i in range(n - 1))
    ds = tuple((ys[i + 1] - ys[i]) / hs[i] for i in range(n - 1))

    def slope(i: int) -> float:
        if i == 0:
            return ds[0]
        if i == n - 1:
            return ds[-1]
        a, b = ds[i - 1], ds[i]
        if a * b <= 0:
            return 0.0
        w1 = 2 * hs[i] + hs[i - 1]
        w2 = hs[i] + 2 * hs[i - 1]
        return (w1 + w2) / (w1 / a + w2 / b)

    ms = tuple(slope(i) for i in range(n))

    def f(x: float) -> float:
        if x <= xs[0]:
            return ys[0]
        if x >= xs[-1]:
            return ys[-1]
        i = bisect_right(xs, x) - 1
        h = hs[i]
        t = (x - xs[i]) / h
        t2, t3 = t * t, t * t * t
        return ((2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * ms[i]
                + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * ms[i + 1])

    return f


def keyed(*pairs: Tuple[float, float]) -> Callable[[float], float]:
    return pchip(pairs)


# --------------------------------------------------------------------------
# Colour helpers
# --------------------------------------------------------------------------
def hex_rgb(h: str) -> Tuple[int, int, int]:
    h = h.lstrip("#")
    return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)


def rgb_hex(c: Tuple[float, float, float]) -> str:
    return "#%02x%02x%02x" % tuple(int(clamp(round(v), 0, 255)) for v in c)


def mix(a: str, b: str, t: float) -> str:
    ca, cb = hex_rgb(a), hex_rgb(b)
    return rgb_hex(tuple(x + (y - x) * clamp(t, 0, 1) for x, y in zip(ca, cb)))


def jitter_colour(c: str, amount: float, *keys: int) -> str:
    r, g, b = hex_rgb(c)
    j = (rnd(*keys, 1) - 0.5) * 2 * amount
    w = (rnd(*keys, 2) - 0.5) * amount  # slight warm/cool drift
    return rgb_hex((r + j + w, g + j, b + j - w))


# --------------------------------------------------------------------------
# Lathe tubes
# --------------------------------------------------------------------------
class Bump(NamedTuple):
    phi: float                     # centre angle (radians); pi/2 faces front
    sigma: float                   # angular width (radians)
    amp: Callable[[float], float]  # radial amplitude as a function of y


class Tube(NamedTuple):
    name: str
    y0: float
    y1: float
    dy: float
    point: Callable[[float, float], Vec3]
    centre: Callable[[float], Vec2]


def zero(_y: float) -> float:
    return 0.0


def lathe(name: str, y0: float, y1: float, dy: float, *,
          w: Callable[[float], float], f: Callable[[float], float],
          k: Callable[[float], float],
          cx: Callable[[float], float] = zero, cz: Callable[[float], float] = zero,
          bumps: Tuple[Bump, ...] = (),
          extra: Callable[[float, float], float] = lambda _y, _p: 0.0,
          yaw: float = 0.0, side: float = 1.0,
          v0: Callable[[float], float] = zero) -> Tube:
    """Tube whose section at height y is an asymmetric ellipse plus bumps.

    phi = 0 points to the figure's own left (+x, viewer's right in front view);
    phi = pi/2 points to the front (+z, toward the viewer in front view).
    yaw turns the section's front axis toward +side*x (e.g. turned-out feet).
    """
    ax = (cos(yaw), -side * sin(yaw))
    fw = (side * sin(yaw), cos(yaw))

    def radius(y: float, phi: float) -> float:
        c, s = cos(phi), sin(phi)
        ww = max(w(y), 0.05)
        bb = max(f(y) if s >= 0 else k(y), 0.05)
        r = 1.0 / sqrt((c / ww) ** 2 + (s / bb) ** 2)
        r += sum(b.amp(y) * exp(-(ang_diff(phi, b.phi) / b.sigma) ** 2) for b in bumps)
        return max(r + extra(y, phi), 0.0)

    def point(y: float, phi: float) -> Vec3:
        r = radius(y, phi)
        u, v = r * cos(phi), r * sin(phi) + v0(y)
        return (cx(y) + u * ax[0] + v * fw[0], y, cz(y) + u * ax[1] + v * fw[1])

    return Tube(name, y0, y1, dy, point, lambda y: (cx(y), cz(y)))


def normal(tube: Tube, y: float, phi: float) -> Vec3:
    e = 0.35
    pa, pb = tube.point(y, phi + 0.01), tube.point(y, phi - 0.01)
    ya, yb = tube.point(min(y + e, tube.y1), phi), tube.point(max(y - e, tube.y0), phi)
    tp = tuple(a - b for a, b in zip(pa, pb))
    ty = tuple(a - b for a, b in zip(ya, yb))
    n = (ty[1] * tp[2] - ty[2] * tp[1], ty[2] * tp[0] - ty[0] * tp[2], ty[0] * tp[1] - ty[1] * tp[0])
    ln = sqrt(sum(c * c for c in n))
    if ln < 1e-9:
        p = tube.point(y, phi)
        c = tube.centre(y)
        rx, rz = p[0] - c[0], p[2] - c[1]
        lr = sqrt(rx * rx + rz * rz) or 1.0
        return (rx / lr, 0.0, rz / lr)
    return (n[0] / ln, n[1] / ln, n[2] / ln)


N_PHI = 144
PHIS = tuple(2 * pi * i / N_PHI for i in range(N_PHI))


class GridPt(NamedTuple):
    y: float
    phi: float
    p: Vec3
    n: Vec3


def grid(tube: Tube) -> Tuple[Tuple[GridPt, ...], ...]:
    steps = max(int(round((tube.y1 - tube.y0) / tube.dy)), 1)
    ys = tuple(tube.y0 + (tube.y1 - tube.y0) * i / steps for i in range(steps + 1))
    return tuple(tuple(GridPt(y, ph, tube.point(y, ph), normal(tube, y, ph)) for ph in PHIS) for y in ys)


# --------------------------------------------------------------------------
# Viewing and lighting
# --------------------------------------------------------------------------
_LRAW = (-0.52, -0.56, 0.65)
_LN = sqrt(sum(c * c for c in _LRAW))
LIGHT = tuple(c / _LN for c in _LRAW)


def rotate(v: Vec3, theta: float) -> Vec3:
    """Turn the figure by theta; theta = +90 degrees shows her right profile facing viewer-left."""
    c, s = cos(theta), sin(theta)
    return (v[0] * c - v[2] * s, v[1], v[0] * s + v[2] * c)


def lambert(n: Vec3) -> float:
    return max(0.0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2])


class Sample(NamedTuple):
    i: int
    k: int
    y: float
    phi: float
    x: float      # projected x
    sy: float     # projected y
    z: float      # depth toward viewer
    lam: float
    vis: bool
    masked: bool


Mask = Callable[[float, float], bool]


def no_mask(_y: float, _phi: float) -> bool:
    return False


def view_samples(g, theta: float, mask: Mask = no_mask, vis_eps: float = 0.0):
    def s(i, k, gp: GridPt) -> Sample:
        p, n = rotate(gp.p, theta), rotate(gp.n, theta)
        return Sample(i, k, gp.y, gp.phi, p[0], p[1], p[2], lambert(n), n[2] > vis_eps, mask(gp.y, gp.phi))
    return tuple(tuple(s(i, k, gp) for k, gp in enumerate(row)) for i, row in enumerate(g))


def runs(row: Sequence[Sample], pred: Callable[[Sample], bool]) -> Tuple[Tuple[float, float], ...]:
    """Intervals of projected x for circular runs of samples satisfying pred."""
    flags = tuple(pred(s) for s in row)
    n = len(row)
    if all(flags):
        xs = tuple(s.x for s in row)
        return ((min(xs), max(xs)),)
    if not any(flags):
        return ()
    start = next(i for i in range(n) if not flags[i])
    order = tuple((start + j) % n for j in range(1, n + 1))

    def step(acc, idx):
        done, cur = acc
        if flags[idx]:
            return done, cur + (row[idx].x,)
        return (done + ((min(cur), max(cur)),) if cur else done), ()

    done, cur = reduce(step, order, ((), ()))
    done = done + (((min(cur), max(cur)),) if cur else ())
    return tuple(sorted(done))


def fmt(v: float) -> str:
    return ("%.1f" % v).rstrip("0").rstrip(".") if abs(v) < 1e6 else "0"


def band_path(rows: Sequence[Tuple[float, Tuple[Tuple[float, float], ...]]], pad: float = 0.25) -> str:
    """Single nonzero-filled path made of trapezoids between consecutive rows.

    Each interval is joined to its best-overlapping neighbour in the next row;
    intervals of the next row that nobody chose are joined backwards, so
    splits and merges (e.g. a hairline opening) leave no slivers.
    """
    def best(a, cands):
        ov = tuple((min(a[1], b[1]) - max(a[0], b[0]), b) for b in cands)
        good = tuple(o for o in ov if o[0] > -2.0)
        return max(good, key=lambda o: o[0])[1] if good else None

    def quad(a, ya, b, yb) -> str:
        return "M%s %sL%s %sL%s %sL%s %sZ" % (
            fmt(a[0] - pad), fmt(ya), fmt(a[1] + pad), fmt(ya),
            fmt(b[1] + pad), fmt(yb), fmt(b[0] - pad), fmt(yb))

    def quads(pair) -> str:
        (ya, ia), (yb, ib) = pair
        ia = tuple(a for a in ia if a[1] - a[0] > 0.05)
        ib = tuple(b for b in ib if b[1] - b[0] > 0.05)
        fwd = tuple((a, best(a, ib)) for a in ia)
        chosen = frozenset(b for _, b in fwd if b is not None)
        back = tuple((best(b, ia), b) for b in ib if b not in chosen)
        yb2 = yb + 0.15
        half = ya + (yb - ya) * 0.5
        return ("".join(quad(a, ya, b, yb2) if b is not None else quad(a, ya, a, half) for a, b in fwd)
                + "".join(quad(a, ya, b, yb2) if a is not None else quad(b, half, b, yb2) for a, b in back))

    rows = tuple(rows)
    return "".join(quads(p) for p in zip(rows, rows[1:]))


def region_rows(samples, pred) -> Tuple[Tuple[float, Tuple[Tuple[float, float], ...]], ...]:
    return tuple((row[0].sy, runs(row, pred)) for row in samples)


# --------------------------------------------------------------------------
# Materials and painting
# --------------------------------------------------------------------------
class Material(NamedTuple):
    base: str
    shade: str
    deep: str
    light: str
    t_shade: float = 0.34
    t_deep: float = 0.12
    t_light: float = 0.80
    stroke_density: float = 1 / 55.0
    stroke_len: Tuple[float, float] = (7.0, 18.0)
    stroke_w: Tuple[float, float] = (1.8, 3.6)
    stroke_alpha: Tuple[float, float] = (0.18, 0.42)
    flow: str = "y"          # brush direction: along "y" or around "phi"
    jitter: float = 10.0
    blur: float = 2.6


def tone(m: Material, lam: float) -> str:
    if lam < m.t_deep:
        return mix(m.deep, m.shade, lam / max(m.t_deep, 1e-3))
    if lam < m.t_shade:
        return mix(m.shade, m.base, (lam - m.t_deep) / (m.t_shade - m.t_deep))
    if lam < m.t_light:
        return mix(m.base, m.light, ((lam - m.t_shade) / (m.t_light - m.t_shade)) ** 2 * 0.55)
    return mix(m.base, m.light, 0.55 + 0.45 * (lam - m.t_light) / (1 - m.t_light))


def area(rows) -> float:
    rs = tuple(rows)
    return sum(sum(b - a for a, b in iv) * abs(y1 - y0) for (y0, iv), (y1, _) in zip(rs, rs[1:]))


def strokes(samples, ok: Callable[[Sample], bool], m: Material, count: int, seed: int,
            ang_bias: float = 0.0) -> str:
    nrow = len(samples)
    if nrow < 2:
        return ""

    def one(t: int) -> str:
        i = int(rnd(seed, t, 11) * (nrow - 1))
        k = int(rnd(seed, t, 12) * N_PHI)
        s = samples[i][k]
        if not ok(s):
            return ""
        if m.flow == "y":
            nb = samples[i + 1][k]
        else:
            nb = samples[i][(k + 1) % N_PHI]
        dx, dy = nb.x - s.x, nb.sy - s.sy
        ln = sqrt(dx * dx + dy * dy)
        if ln < 1e-6:
            return ""
        a = (rnd(seed, t, 13) - 0.5) * 0.5 + ang_bias
        ux, uy = dx / ln, dy / ln
        ux, uy = ux * cos(a) - uy * sin(a), ux * sin(a) + uy * cos(a)
        L = rnd_range(*m.stroke_len, seed, t, 14)
        bend = (rnd(seed, t, 15) - 0.5) * L * 0.35
        x0, y0 = s.x - ux * L / 2, s.sy - uy * L / 2
        x1, y1 = s.x + ux * L / 2, s.sy + uy * L / 2
        mx, my = s.x - uy * bend, s.sy + ux * bend
        col = jitter_colour(tone(m, clamp(s.lam + (rnd(seed, t, 16) - 0.5) * 0.18, 0, 1)), m.jitter, seed, t)
        wdt = rnd_range(*m.stroke_w, seed, t, 17)
        alp = rnd_range(*m.stroke_alpha, seed, t, 18)
        return ('<path d="M%s %sQ%s %s %s %s" stroke="%s" stroke-width="%s" stroke-opacity="%.2f"/>'
                % (fmt(x0), fmt(y0), fmt(mx), fmt(my), fmt(x1), fmt(y1), col, fmt(wdt), alp))

    body = "".join(one(t) for t in range(count))
    return '<g fill="none" stroke-linecap="round">%s</g>' % body


class Painted(NamedTuple):
    svg: str
    clip_id: str
    region_d: str


def paint(uid: str, samples, m: Material, seed: int,
          extra_ok: Callable[[Sample], bool] = lambda s: True,
          stroke_scale: float = 1.0, ang_bias: float = 0.0) -> Painted:
    ok = lambda s: s.vis and not s.masked and extra_ok(s)
    reg = region_rows(samples, ok)
    d = band_path(reg)
    if not d:
        return Painted("", "", "")
    shade = band_path(region_rows(samples, lambda s: ok(s) and s.lam < m.t_shade))
    deep = band_path(region_rows(samples, lambda s: ok(s) and s.lam < m.t_deep))
    light = band_path(region_rows(samples, lambda s: ok(s) and s.lam > m.t_light))
    n = int(area(reg) * m.stroke_density * stroke_scale)
    cid = "c_" + uid
    svg = ('<clipPath id="%s"><path d="%s"/></clipPath>'
           '<path d="%s" fill="%s"/>'
           '<g clip-path="url(#%s)">'
           '<path d="%s" fill="%s" opacity="0.9" filter="url(#blur%d)"/>'
           '<path d="%s" fill="%s" opacity="0.7" filter="url(#blur%d)"/>'
           '<path d="%s" fill="%s" opacity="0.55" filter="url(#blur%d)"/>'
           '%s</g>') % (cid, d, d, m.base, cid,
                        shade, m.shade, int(round(m.blur)),
                        deep, m.deep, int(round(m.blur)) + 1,
                        light, m.light, int(round(m.blur)) + 1,
                        strokes(samples, ok, m, n, seed, ang_bias))
    return Painted(svg, cid, d)


def silhouette(samples, pred: Callable[[Sample], bool] = lambda s: not s.masked) -> str:
    """Projected extent of all samples matching pred (ignores facing)."""
    return band_path(region_rows(samples, pred))


def cast_shadow(src_d: str, clip_id: str, dx: float, dy: float, colour: str,
                alpha: float, blur: int = 4) -> str:
    if not src_d or not clip_id:
        return ""
    return ('<g clip-path="url(#%s)"><path d="%s" fill="%s" opacity="%.2f" '
            'transform="translate(%s %s)" filter="url(#blur%d)"/></g>'
            % (clip_id, src_d, colour, alpha, fmt(dx), fmt(dy), blur))


# --------------------------------------------------------------------------
# Surface features
# --------------------------------------------------------------------------
def project(tube: Tube, theta: float, y: float, phi: float, lift: float = 0.0):
    p = tube.point(y, phi)
    n = normal(tube, y, phi)
    p = tuple(a + b * lift for a, b in zip(p, n))
    rp, rn = rotate(p, theta), rotate(n, theta)
    return (rp[0], rp[1], rn[2], lambert(rn))


def project_curve(tube: Tube, theta: float, pts: Sequence[Tuple[float, float]], lift: float = 0.4,
                  vis_eps: float = 0.02):
    """Return visible runs of projected (x, y) points for a (y, phi) curve."""
    pr = tuple(project(tube, theta, y, ph, lift) for y, ph in pts)

    def step(acc, q):
        done, cur = acc
        if q[2] > vis_eps:
            return done, cur + ((q[0], q[1]),)
        return (done + (cur,) if len(cur) > 1 else done), ()

    done, cur = reduce(step, pr, ((), ()))
    return done + ((cur,) if len(cur) > 1 else ())


def smooth_d(pts: Sequence[Vec2], closed: bool = False) -> str:
    """Catmull-Rom spline through points as cubic Bezier path data."""
    p = tuple(pts)
    n = len(p)
    if n < 2:
        return ""
    if n == 2:
        return "M%s %sL%s %s" % (fmt(p[0][0]), fmt(p[0][1]), fmt(p[1][0]), fmt(p[1][1]))
    get = (lambda i: p[i % n]) if closed else (lambda i: p[clamp(i, 0, n - 1)])
    segs = range(n) if closed else range(n - 1)

    def seg(i: int) -> str:
        p0, p1, p2, p3 = get(i - 1), get(i), get(i + 1), get(i + 2)
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        return "C%s %s %s %s %s %s" % (fmt(c1[0]), fmt(c1[1]), fmt(c2[0]), fmt(c2[1]), fmt(p2[0]), fmt(p2[1]))

    return "M%s %s" % (fmt(p[0][0]), fmt(p[0][1])) + "".join(seg(i) for i in segs) + ("Z" if closed else "")


def straight_d(pts: Sequence[Vec2]) -> str:
    return "M" + "L".join("%s %s" % (fmt(x), fmt(y)) for x, y in pts)


def curve_svg(tube: Tube, theta: float, pts, colour: str, width: float, alpha: float = 1.0,
              lift: float = 0.4, extra: str = "", vis_eps: float = 0.02, smooth: bool = True) -> str:
    draw = smooth_d if smooth else straight_d
    return "".join('<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-opacity="%.2f" '
                   'stroke-linecap="round" stroke-linejoin="round" %s/>'
                   % (draw(r), colour, fmt(width), alpha, extra)
                   for r in project_curve(tube, theta, pts, lift, vis_eps))


def patch_svg(tube: Tube, theta: float, pts, fill: str, alpha: float = 1.0, lift: float = 0.5,
              min_visible: float = 0.6, extra: str = "") -> str:
    """Filled closed (y, phi) polygon, drawn if enough of it faces the viewer."""
    pr = tuple(project(tube, theta, y, ph, lift) for y, ph in pts)
    if not pr:
        return ""
    vis = sum(1 for q in pr if q[2] > 0.0) / len(pr)
    if vis < min_visible:
        return ""
    return '<path d="%s" fill="%s" fill-opacity="%.2f" %s/>' % (
        smooth_d(tuple((q[0], q[1]) for q in pr), closed=True), fill, alpha, extra)


def poly_svg(tube: Tube, theta: float, pts, fill: str, alpha: float = 1.0, lift: float = 0.5,
             min_visible: float = 0.6, extra: str = "") -> str:
    """Like patch_svg but with straight edges (crisp tailoring details)."""
    pr = tuple(project(tube, theta, y, ph, lift) for y, ph in pts)
    if not pr or sum(1 for q in pr if q[2] > 0.0) / len(pr) < min_visible:
        return ""
    d = "M" + "L".join("%s %s" % (fmt(q[0]), fmt(q[1])) for q in pr) + "Z"
    return '<path d="%s" fill="%s" fill-opacity="%.2f" %s/>' % (d, fill, alpha, extra)


def facing(tube: Tube, theta: float, y: float, phi: float) -> float:
    return project(tube, theta, y, phi)[2]


# --------------------------------------------------------------------------
# Shared SVG definitions
# --------------------------------------------------------------------------
def defs(seed: int = 7) -> str:
    blurs = "".join('<filter id="blur%d" x="-30%%" y="-30%%" width="160%%" height="160%%">'
                    '<feGaussianBlur stdDeviation="%s"/></filter>' % (i, fmt(i * 0.9))
                    for i in range(1, 14))
    return ("<defs>%s"
            '<filter id="paint" x="-5%%" y="-5%%" width="110%%" height="110%%">'
            '<feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="%d" result="n"/>'
            '<feDisplacementMap in="SourceGraphic" in2="n" scale="3.0" xChannelSelector="R" yChannelSelector="G"/>'
            "</filter>"
            '<filter id="edge" x="-5%%" y="-5%%" width="110%%" height="110%%">'
            '<feMorphology in="SourceAlpha" operator="erode" radius="1.2" result="e"/>'
            '<feComposite in="SourceGraphic" in2="e" operator="out"/></filter>'
            '<filter id="paper" x="0" y="0" width="100%%" height="100%%">'
            '<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="%d" result="f"/>'
            '<feColorMatrix in="f" type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.33  0 0 0 0 0.22  0 0 0 0.55 -0.12"/>'
            "</filter>"
            '<filter id="mottle" x="0" y="0" width="100%%" height="100%%">'
            '<feTurbulence type="fractalNoise" baseFrequency="0.0035 0.005" numOctaves="4" seed="%d" result="m"/>'
            '<feColorMatrix in="m" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.30  0 0 0 0.9 -0.32"/>'
            "</filter>"
            "</defs>") % (blurs, seed, seed + 1, seed + 2)
