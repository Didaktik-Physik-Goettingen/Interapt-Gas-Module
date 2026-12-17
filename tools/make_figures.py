"""Generate the module's drawn figures (opaque white background, so they read the same in dark mode).
Colour means quantity, as in the simulation (frontend/src/app/shared/gas-sim/gas-draw.ts), in the university's colours
(uni-blau first, then jura-rot: Carlo, 2026-12-17): the isotherm uni-blau-2, the adiabat jura-rot, translation
uni-blau-1 and rotation uni-blau-3; apparatus, liquids and pressures graphite; text and measured points navy.
Labelling figures use graphite only. None of the apparatus' numbers are the lab's.
Usage: python3 tools/make_figures.py frontend/src/assets/images"""
import math, sys, os, random

OUT = sys.argv[1]
NAVY = 'rgb(21,50,104)'
GRAPH = 'rgb(59,59,58)'
GREY = 'rgb(135,135,134)'
PALE = 'rgb(236,238,242)'
GLASS = 'rgb(150,162,176)'
METAL = 'rgb(128,134,143)'
GAS = 'rgb(232,238,246)'
WATER = 'rgb(168,200,228)'
OIL = 'rgb(214,190,120)'
ISO = 'rgb(0,95,155)'        # uni-blau-2
ADI = 'rgb(199,13,45)'       # jura-rot
TRANS = 'rgb(21,50,104)'     # uni-blau-1
ROT = 'rgb(0,145,200)'       # uni-blau-3
HEAT = 'rgb(205,70,40)'
FONT = 'font-family="Helvetica, Arial, sans-serif"'

COLOURS = {'navy': NAVY, 'graph': GRAPH, 'iso': ISO, 'adi': ADI, 'rot': ROT, 'heat': HEAT, 'grey': GREY, 'trans': TRANS}


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">\n'
            f'<defs>{markers()}</defs>\n'
            f'<rect width="{w}" height="{h}" fill="white"/>\n{body}\n</svg>\n')


def markers():
    out = ''
    for name, col in COLOURS.items():
        out += (f'<marker id="arr-{name}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" '
                f'orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{col}"/></marker>')
    return out


def key_of(col):
    return next(k for k, c in COLOURS.items() if c == col)


def arrow(x1, y1, x2, y2, col=GRAPH, w=3, both=False):
    start = f' marker-start="url(#arr-{key_of(col)})"' if both else ''
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="{w}" '
            f'stroke-linecap="round" marker-end="url(#arr-{key_of(col)})"{start}/>')


def line(x1, y1, x2, y2, col=GRAPH, w=2, dash=''):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="{w}"{d}/>'


def polyline(pts, col, w=2, dash='', fill='none', opacity=1):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    p = ' '.join(f'{x:.1f},{y:.1f}' for x, y in pts)
    return (f'<polyline points="{p}" fill="{fill}" fill-opacity="{opacity}" stroke="{col}" stroke-width="{w}"{d} '
            f'stroke-linejoin="round" stroke-linecap="round"/>')


def polygon(pts, fill, stroke='none', w=0, opacity=1):
    p = ' '.join(f'{x:.1f},{y:.1f}' for x, y in pts)
    return f'<polygon points="{p}" fill="{fill}" fill-opacity="{opacity}" stroke="{stroke}" stroke-width="{w}"/>'


def rect(x, y, w, h, fill='none', stroke=GRAPH, sw=2, rx=0, opacity=1):
    return (f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}" '
            f'fill-opacity="{opacity}" stroke="{stroke}" stroke-width="{sw}"/>')


def circle(cx, cy, r, fill='none', stroke=GRAPH, sw=2):
    return f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'


def text(x, y, s, col=NAVY, size=17, anchor='start', style='normal', weight='normal'):
    return (f'<text x="{x:.1f}" y="{y:.1f}" fill="{col}" font-size="{size}" font-style="{style}" font-weight="{weight}" '
            f'text-anchor="{anchor}" {FONT}>{s}</text>')


def sym(x, y, s, sub=None, col=NAVY, size=18, anchor='start'):
    """an italic symbol with an optional upright subscript"""
    t = s + (f'<tspan font-size="{size * 0.68:.0f}" font-style="normal" dy="{size * 0.25:.0f}">{sub}</tspan>' if sub else '')
    return text(x, y, t, col, size, anchor, style='italic')


def marker(x, y, n):
    """numbered marker for a labelling task"""
    return circle(x, y, 13, 'white', GRAPH, 2.2) + text(x, y + 6, str(n), GRAPH, 17, 'middle', weight='bold')


def write(name, content):
    path = os.path.join(OUT, name)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w') as f:
        f.write(content)
    print('wrote', path)


def pv_axes(left, top, w, h, size=19):
    b = line(left, top + h, left + w + 10, top + h, GRAPH, 2) + line(left, top + h, left, top - 10, GRAPH, 2)
    b += polygon([(left + w + 16, top + h), (left + w + 6, top + h - 5), (left + w + 6, top + h + 5)], GRAPH)
    b += polygon([(left, top - 16), (left - 5, top - 6), (left + 5, top - 6)], GRAPH)
    b += sym(left + w + 8, top + h + 26, 'V', None, NAVY, size, 'end') + sym(left - 12, top - 4, 'p', None, NAVY, size, 'end')
    return b


# ── Versuch 5: the gas thermometer (Bild 5.1) ────────────────────────────────

def thermometer():
    W, H = 640, 400
    b = rect(70, 330, 380, 30, 'rgb(190,192,196)', GRAPH, 2, 4)
    b += rect(100, 120, 320, 208, WATER, 'none', 0)
    b += line(100, 96, 100, 328, GLASS, 3) + line(420, 96, 420, 328, GLASS, 3) + line(100, 328, 420, 328, GLASS, 3)
    b += circle(240, 240, 62, GAS, METAL, 4)
    b += polyline([(240, 178), (240, 60), (470, 60)], METAL, 4)
    b += rect(470, 34, 130, 52, 'rgb(40,44,52)', GRAPH, 2, 4) + text(535, 68, '1021 hPa', 'rgb(160,235,170)', 18, 'middle', weight='bold')
    b += rect(370, 60, 12, 250, 'white', GRAPH, 1.5, 6) + rect(373, 200, 6, 105, 'rgb(200,45,30)', 'none', 0)
    b += line(132, 40, 132, 315, METAL, 4) + line(118, 315, 146, 315, METAL, 4)
    b += text(240, 246, 'Metallkugel', GRAPH, 15, 'middle') + text(240, 266, '(Gas, V konstant)', GRAPH, 13, 'middle')
    b += text(535, 110, 'Manometer', NAVY, 16, 'middle') + text(300, 140, 'Wasserbad', NAVY, 16, 'middle')
    b += text(260, 350, 'Heizplatte', 'white', 15, 'middle') + text(366, 100, 'Thermometer', NAVY, 16, 'end')
    b += text(140, 34, 'Rührstab', NAVY, 16)
    write('w1_setup/thermometer.svg', svg(W, H, b))


# ── Versuch 5: the cylinder with heating wire (Bild 5.2) ─────────────────────

def cylinder(numbered):
    W, H = 690, 380
    b = rect(30, 230, 120, 110, PALE, GRAPH, 2, 6) + circle(90, 270, 24, 'white', GRAPH, 2)
    b += text(90, 276, 'V', GRAPH, 18, 'middle') + line(90, 270, 104, 258, GRAPH, 2)
    b += line(150, 285, 205, 285) + line(205, 262, 205, 308, GRAPH, 4) + line(219, 262, 219, 308, GRAPH, 4) + line(219, 285, 260, 285)
    b += polygon([(260, 278), (312, 262), (316, 274), (264, 290)], 'white', GRAPH, 2) + circle(276, 280, 5, GREY, 'none', 0)
    b += polyline([(314, 268), (340, 268), (340, 180), (380, 180)], GRAPH, 2)
    b += rect(380, 110, 200, 140, GAS, GRAPH, 3, 14)
    b += polyline([(380, 180)] + [(395 + 10 * k, 180 + (8 if k % 2 else -8)) for k in range(18)] + [(580, 180)], GRAPH, 1.8)
    b += line(430, 110, 430, 78, METAL, 5) + line(418, 92, 442, 92, GRAPH, 4)
    b += polyline([(580, 200), (610, 200)], METAL, 5)
    b += rect(608, 150, 26, 190, 'none', GLASS, 2) + rect(650, 60, 8, 280, 'none', GLASS, 2)
    b += rect(609, 262, 24, 78, WATER, 'none', 0) + rect(651, 238, 6, 102, WATER, 'none', 0) + rect(609, 338, 49, 10, WATER, 'none', 0)
    if numbered:
        b += marker(480, 140, 1) + marker(480, 222, 2) + marker(458, 70, 3) + marker(670, 120, 4)
        b += marker(212, 240, 5) + marker(290, 312, 6) + marker(90, 322, 7)
    else:
        b += text(480, 140, 'Zylinder (Luft)', NAVY, 16, 'middle') + text(480, 225, 'Heizdraht', NAVY, 15, 'middle')
        b += text(448, 72, 'Ventil', NAVY, 15) + text(662, 46, 'Wassermanometer', NAVY, 15, 'end')
        b += sym(212, 252, 'C', None, NAVY, 18, 'middle') + text(212, 330, 'Kondensator', NAVY, 14, 'middle')
        b += text(290, 312, 'Quecksilberschalter', NAVY, 14) + text(90, 358, 'Spannungsquelle', NAVY, 14, 'middle')
    write(f'w1_setup/cylinder{"_beschriften" if numbered else ""}.svg', svg(W, H, b))


# ── Versuch 6: Rüchardt's apparatus and Clément-Desormes' bottle ─────────────

def ruechardt(numbered):
    W, H = 600, 480
    cx, cy, r = 260, 380, 72
    b = circle(cx, cy, r, GAS, GLASS, 3) + rect(cx - 11, 40, 22, cy - r - 36, GAS, 'none', 0)
    b += line(cx - 11, 40, cx - 11, cy - r + 4, GLASS, 3) + line(cx + 11, 40, cx + 11, 190, GLASS, 3) + line(cx + 11, 202, cx + 11, cy - r + 4, GLASS, 3)
    b += rect(cx - 9, 150, 18, 24, 'rgb(70,76,86)', 'none', 0, 3)
    b += rect(cx - 40, 188, 16, 16, 'rgb(60,60,60)', 'none', 0, 2) + rect(cx + 24, 188, 16, 16, 'rgb(60,60,60)', 'none', 0, 2)
    b += line(cx - 24, 196, cx + 24, 196, 'rgb(200,45,30)', 1.5, '3,2')
    b += polyline([(cx + r - 6, 400), (520, 400), (520, 470)], METAL, 4) + rect(430, 386, 30, 28, PALE, GRAPH, 2, 4)
    b += line(cx - 50, cy - 52, cx - 92, cy - 90, METAL, 4) + line(cx - 104, cy - 80, cx - 80, cy - 100, GRAPH, 3)
    b += rect(400, 60, 160, 64, 'rgb(40,44,52)', GRAPH, 2, 6) + text(480, 100, '10 × : 6,712 s', 'rgb(160,235,170)', 16, 'middle', weight='bold')
    b += line(cx + 40, 196, 400, 110, GRAPH, 1.2, '4,3')
    if numbered:
        b += marker(cx, cy + 10, 1) + marker(cx - 40, 100, 2) + marker(cx + 40, 160, 3) + marker(cx + 56, 220, 4)
        b += marker(cx - 64, 220, 5) + marker(445, 434, 6) + marker(cx - 112, cy - 108, 7) + marker(480, 146, 8)
    else:
        b += text(cx, cy + 6, 'Glaskolben', NAVY, 16, 'middle') + text(cx - 20, 64, 'Glasrohr', NAVY, 15, 'end')
        b += text(cx + 18, 160, 'Schwingkörper', NAVY, 15) + text(cx + 46, 226, 'Schlitz (Austrittsöffnung)', NAVY, 14)
        b += text(cx - 46, 230, 'Lichtschranke', NAVY, 14, 'end') + text(445, 440, 'Gasregulierventil', NAVY, 14, 'middle')
        b += text(cx - 110, cy - 108, 'Entlüftungsventil', NAVY, 14, 'middle') + text(480, 146, 'Zähler', NAVY, 15, 'middle')
    write(f'k1_setup/ruechardt{"_beschriften" if numbered else ""}.svg', svg(W, H, b))


def clement():
    W, H = 600, 440
    b = rect(120, 120, 220, 280, GAS, GLASS, 3, 22) + rect(205, 88, 50, 34, 'rgb(150,120,90)', GRAPH, 1.5, 4)
    b += line(230, 88, 230, 52, METAL, 5) + line(216, 66, 244, 66, GRAPH, 4) + text(254, 58, 'Entlüftungsventil', NAVY, 15)
    b += polyline([(120, 330), (70, 330)], METAL, 5) + line(94, 318, 94, 342, GRAPH, 4)
    b += polygon([(20, 300), (40, 310), (20, 320), (40, 330), (20, 340), (20, 360), (70, 340), (70, 320)], 'rgb(200,190,175)', GRAPH, 1.5)
    b += text(46, 390, 'Blasebalg', NAVY, 15, 'middle') + text(100, 306, 'Ventil', NAVY, 14)
    b += polyline([(340, 170), (420, 170), (420, 100)], METAL, 5)
    b += rect(400, 50, 150, 330, 'rgb(246,248,250)', GREY, 1)
    b += rect(415, 100, 10, 260, 'none', GLASS, 2) + rect(515, 60, 10, 300, 'none', GLASS, 2)
    b += rect(416, 250, 8, 110, OIL, 'none', 0) + rect(516, 170, 8, 190, OIL, 'none', 0) + rect(416, 356, 108, 10, OIL, 'none', 0)
    for k in range(13):
        y = 80 + 22 * k
        b += line(435, y, 445 if k % 5 else 450, y, GRAPH, 1) + line(495, y, 505 if k % 5 else 500, y, GRAPH, 1)
    b += text(230, 260, 'Flasche', NAVY, 16, 'middle') + sym(230, 286, 'V', '0', NAVY, 18, 'middle')
    b += text(475, 410, 'Ölmanometer mit Spiegelskala', NAVY, 14, 'middle')
    write('k1_setup/clement.svg', svg(W, H, b))


# ── p-V figures ──────────────────────────────────────────────────────────────

def changes():
    """isotherm, isochore and isobar through one point"""
    left, top, w, h = 80, 40, 440, 280
    b = pv_axes(left, top, w, h)
    X = lambda V: left + (V - 0.3) / 2.7 * w
    Y = lambda p: top + h - p / 3.2 * h
    V0, p0 = 1.2, 1.5
    b += polyline([(X(V), Y(V0 * p0 / V)) for V in [0.6 + 0.02 * k for k in range(121)]], ISO, 3, '9,6')
    b += line(X(V0), Y(0.25), X(V0), Y(3.0), GRAPH, 3) + line(X(0.45), Y(p0), X(2.9), Y(p0), GRAPH, 3, '2,5')
    b += circle(X(V0), Y(p0), 6, NAVY, 'white', 2)
    # the label below the curve, clear of it (on it until 2026-12-17)
    b += text(X(2.4), Y(0.34), 'Isotherme', ISO, 17, 'middle') + text(X(2.4), Y(0.34) + 17, '(T konstant)', ISO, 14, 'middle')
    b += text(X(V0) + 10, Y(2.9), 'Isochore (V konstant)', GRAPH, 16) + text(X(2.3), Y(p0) - 10, 'Isobare (p konstant)', GRAPH, 16, 'middle')
    write('s1_ideal_gas/zustandsaenderungen.svg', svg(560, 380, b))


def work_area():
    left, top, w, h = 80, 40, 440, 280
    b = pv_axes(left, top, w, h)
    X = lambda V: left + (V - 0.3) / 2.7 * w
    Y = lambda p: top + h - p / 3.2 * h
    V1, V2, c = 0.9, 2.4, 2.2
    pts = [(X(V), Y(c / V)) for V in [V1 + (V2 - V1) * k / 60 for k in range(61)]]
    b += polygon([(X(V1), Y(0))] + pts + [(X(V2), Y(0))], ISO, opacity=0.18)
    b += polyline([(X(V), Y(c / V)) for V in [0.7 + 0.02 * k for k in range(116)]], ISO, 3)
    b += arrow(X(1.5), Y(c / 1.5) - 14, X(1.9), Y(c / 1.9) - 14, ISO, 2.5)
    b += line(X(V1), Y(0), X(V1), Y(c / V1), GREY, 1.5, '5,4') + line(X(V2), Y(0), X(V2), Y(c / V2), GREY, 1.5, '5,4')
    b += sym(X(V1), top + h + 26, 'V', '1', NAVY, 18, 'middle') + sym(X(V2), top + h + 26, 'V', '2', NAVY, 18, 'middle')
    b += text(X(1.65), Y(0.45), 'W = ∫ p dV', NAVY, 18, 'middle', 'italic')
    write('s1_ideal_gas/arbeit.svg', svg(560, 380, b))


def pv_choice():
    """three small p-V diagrams for the image question (image questions have three options): which one shows heating at
    constant volume?"""
    for key, kind in [('a', 'isobar'), ('b', 'isochore_up'), ('c', 'isochore_down')]:
        W, H, left, top, w, h = 260, 220, 46, 26, 180, 150
        b = pv_axes(left, top, w, h, 17)
        X = lambda V: left + V * w
        Y = lambda p: top + h - p * h
        if kind == 'isochore_up':
            b += arrow(X(0.45), Y(0.25), X(0.45), Y(0.8), GRAPH, 3)
        elif kind == 'isochore_down':
            b += arrow(X(0.45), Y(0.8), X(0.45), Y(0.25), GRAPH, 3)
        elif kind == 'isobar':
            b += arrow(X(0.2), Y(0.5), X(0.8), Y(0.5), GRAPH, 3)
        else:
            pts = [(X(v), Y(0.16 / v)) for v in [0.22 + 0.01 * k for k in range(63)]]
            b += polyline(pts[:-3], GRAPH, 3) + arrow(pts[-4][0], pts[-4][1], pts[-1][0], pts[-1][1], GRAPH, 3)
        write(f's1_ideal_gas/frage_{key}.svg', svg(W, H, b))


def iso_adiabat():
    left, top, w, h = 80, 40, 440, 280
    b = pv_axes(left, top, w, h)
    X = lambda V: left + (V - 0.3) / 2.7 * w
    Y = lambda p: top + h - p / 3.2 * h
    V0, p0 = 0.8, 2.6
    Vs = [0.55 + 0.02 * k for k in range(118)]
    b += polyline([(X(V), Y(p0 * V0 / V)) for V in Vs if p0 * V0 / V < 3.1], ISO, 3, '9,6')
    b += polyline([(X(V), Y(p0 * (V0 / V) ** 1.4)) for V in Vs if p0 * (V0 / V) ** 1.4 < 3.1], ADI, 3.2, '2,5')
    b += circle(X(V0), Y(p0), 6, NAVY, 'white', 2)
    b += text(X(2.55), Y(p0 * V0 / 2.55) - 12, 'Isotherme', ISO, 17, 'middle')
    b += text(X(2.45), Y(p0 * (V0 / 2.45) ** 1.4) + 26, 'Adiabate', ADI, 17, 'middle')
    b += text(X(V0) + 14, Y(p0) - 6, 'Start', NAVY, 15)
    write('s2_energy/isotherme_adiabate.svg', svg(560, 380, b))


def clement_states():
    """Clément-Desormes' states a–d for the gas that was in the bottle: a → b adiabatic, b = c, c → d isochoric"""
    left, top, w, h = 90, 40, 420, 300
    b = pv_axes(left, top, w, h)
    V0, Vb, pa, pb = 1.0, 1.6, 2.6, 1.3
    kappa = math.log(pa / pb) / math.log(Vb / V0)
    X = lambda V: left + (V - 0.7) / 1.3 * w
    Y = lambda p: top + h - (p - 0.8) / 2.2 * h
    pd = pa * V0 / Vb
    Vs = [0.85 + 0.01 * k for k in range(105)]
    b += polyline([(X(V), Y(pa * V0 / V)) for V in Vs if pa * V0 / V < 3.0], ISO, 2.5, '9,6')
    b += polyline([(X(V), Y(pa * (V0 / V) ** kappa)) for V in Vs if pa * (V0 / V) ** kappa < 3.0], ADI, 2.5, '2,5')
    path = [(X(V), Y(pa * (V0 / V) ** kappa)) for V in [V0 + (Vb - V0) * k / 40 for k in range(41)]]
    b += polyline(path[:-2], ADI, 3.4) + arrow(path[-3][0], path[-3][1], path[-1][0] - 3, path[-1][1] - 2, ADI, 3.4)
    b += arrow(X(Vb), Y(pb) - 8, X(Vb), Y(pd) + 10, GRAPH, 3)
    b += line(left, Y(1.3), left + w, Y(1.3), GREY, 1.2, '4,4') + text(left + 6, Y(1.3) + 18, 'Luftdruck b', GREY, 14)
    for name, V, p, dx, dy in [('a', V0, pa, -22, -4), ('b, c', Vb, pb, 10, 22), ('d', Vb, pd, 12, -6)]:
        b += circle(X(V), Y(p), 6, NAVY, 'white', 2) + text(X(V) + dx, Y(p) + dy, name, NAVY, 19, weight='bold')
    b += text(X(1.32), Y(2.05), 'adiabatisch', ADI, 15) + text(X(Vb) - 12, Y((pb + pd) / 2) + 5, 'isochor', GRAPH, 15, 'end')
    b += text(X(1.92), Y(pa * V0 / 1.92) - 16, 'Isotherme', ISO, 15, 'middle')
    b += text(X(1.85), Y(pa * (V0 / 1.85) ** kappa) + 26, 'Adiabate', ADI, 15, 'middle')
    write('k3_clement/zustaende.svg', svg(560, 400, b))


# ── degrees of freedom ───────────────────────────────────────────────────────

def dumbbell():
    W, H = 560, 300
    cx, cy = 280, 160
    b = line(cx - 190, cy, cx + 190, cy, GREY, 2, '7,5') + text(cx + 196, cy + 6, 'x', GREY, 18, 'start', 'italic')
    b += line(cx, cy + 110, cx, cy - 120, ROT, 2.5) + text(cx + 8, cy - 124, 'y', ROT, 18, 'start', 'italic')
    b += line(cx - 60, cy + 70, cx + 60, cy - 70, ROT, 2.5) + text(cx + 66, cy - 76, 'z', ROT, 18, 'start', 'italic')
    b += line(cx - 70, cy, cx + 70, cy, GRAPH, 5) + circle(cx - 80, cy, 22, 'rgb(90,100,120)', 'none', 0) + circle(cx + 80, cy, 22, 'rgb(90,100,120)', 'none', 0)
    b += f'<path d="M {cx - 26} {cy - 96} A 30 10 0 1 0 {cx + 26} {cy - 96}" fill="none" stroke="{ROT}" stroke-width="2.5" marker-end="url(#arr-rot)"/>'
    b += text(cx + 150, cy + 40, 'zählt nicht', GREY, 15, 'middle')
    b += text(cx - 150, cy - 90, 'Rotation zählt', ROT, 15, 'middle') + text(cx - 150, cy - 72, '(zwei Achsen)', ROT, 14, 'middle')
    write('s2_energy/hantel.svg', svg(W, H, b))


def h2_cv():
    left, top, w, h = 80, 30, 440, 240
    b = line(left, top + h, left + w, top + h, GRAPH, 2) + line(left, top + h, left, top - 6, GRAPH, 2)
    X = lambda T: left + (math.log10(T) - 1) / 3.6 * w
    Y = lambda c: top + h - (c - 1) / 3 * h

    def cv(T):
        rot = 1 / (1 + math.exp(-(math.log(T) - math.log(90)) * 3.2))
        vib = 1 / (1 + math.exp(-(math.log(T) - math.log(3000)) * 2.6))
        return 1.5 + rot + vib
    Ts = [10 ** (1 + 3.6 * k / 200) for k in range(201)]
    for c, lab in [(1.5, '3/2'), (2.5, '5/2'), (3.5, '7/2')]:
        b += line(left, Y(c), left + w, Y(c), GREY, 1, '4,4') + text(left - 8, Y(c) + 5, lab, NAVY, 15, 'end')
    b += polyline([(X(T), Y(cv(T))) for T in Ts], GRAPH, 3)
    for T in [10, 100, 1000, 10000]:
        b += line(X(T), top + h, X(T), top + h + 6, GRAPH, 1.5) + text(X(T), top + h + 24, str(T), GRAPH, 14, 'middle')
    b += sym(left - 30, top - 10, 'c', 'V', NAVY, 18, 'end') + text(left - 28, top - 10, '/R', NAVY, 16)
    b += text(left + w, top + h + 46, 'T / K (logarithmisch)', NAVY, 16, 'end')
    b += text(X(14), Y(1.5) - 10, 'Translation', TRANS, 14) + text(X(400), Y(2.5) - 10, '+ Rotation', ROT, 14, 'middle')
    b += text(X(20000), Y(3.5) - 10, '+ Schwingung', GRAPH, 14, 'middle')
    b += line(X(293), top + h, X(293), Y(2.5), ADI, 1.5, '5,4') + text(X(293) + 4, top + h - 8, 'Raumtemperatur', ADI, 13)
    write('s2_energy/h2_cv.svg', svg(560, 340, b))


def co2_modes():
    W, H = 760, 340

    def molecule(y, label_text, arrows):
        out = line(150, y, 450, y, GRAPH, 4)
        for x, r, name in [(170, 20, 'O'), (300, 24, 'C'), (430, 20, 'O')]:
            out += circle(x, y, r, 'rgb(90,100,120)' if name == 'C' else 'rgb(150,70,60)', 'none', 0) + text(x, y + 6, name, 'white', 16, 'middle', weight='bold')
        for x1, y1, x2, y2 in arrows:
            out += arrow(x1, y1, x2, y2, GRAPH, 2.5)
        return out + text(500, y + 6, label_text, NAVY, 15)
    b = molecule(60, 'symmetrische Streckschwingung', [(150, 60, 112, 60), (450, 60, 488, 60)])
    b += molecule(160, 'asymmetrische Streckschwingung', [(150, 160, 112, 160), (300, 132, 336, 132), (450, 160, 412, 160)])
    b += molecule(270, 'Biegeschwingung (zwei Richtungen)', [(170, 246, 170, 216), (300, 296, 300, 326), (430, 246, 430, 216)])
    b += text(20, 262, 'weich:', ADI, 15) + text(20, 282, 'bei Raum-', ADI, 13) + text(20, 298, 'temperatur', ADI, 13) + text(20, 314, 'teils angeregt', ADI, 13)
    write('s2_energy/co2_schwingungen.svg', svg(W, H, b))


# ── Versuch 5 A: data and extrapolation ─────────────────────────────────────

def regression(pts):
    n = len(pts); mx = sum(t for t, _ in pts) / n; my = sum(p for _, p in pts) / n
    b = sum((t - mx) * (p - my) for t, p in pts) / sum((t - mx) ** 2 for t, _ in pts)
    return my - b * mx, b


def extrapolation():
    W, H, left, top, w, h = 600, 380, 80, 30, 490, 290
    X = lambda t: left + (t + 300) / 400 * w
    Y = lambda p: top + h - p / 1300 * h
    b = line(left, Y(0), left + w, Y(0), GRAPH, 2) + line(X(0), top + h, X(0), top - 6, GREY, 1.2, '4,4') + line(left, top + h, left, top - 6, GRAPH, 2)
    for t in range(-300, 101, 100):
        b += line(X(t), Y(0), X(t), Y(0) + 6, GRAPH, 1.5) + text(X(t), Y(0) + 24, str(t).replace('-', '−'), GRAPH, 14, 'middle')
    for p in range(0, 1301, 400):
        b += line(left - 6, Y(p), left, Y(p), GRAPH, 1.5) + text(left - 10, Y(p) + 5, str(p), GRAPH, 14, 'end')
    rnd = random.Random(3)
    pts = [(t, 950 * (1 + t / 273.15) + rnd.gauss(0, 2.0)) for t in range(5, 80, 5)]
    a, bb = regression(pts)
    zero = -a / bb
    b += line(X(zero), Y(0), X(100), Y(a + bb * 100), GRAPH, 2, '7,5')
    for t, p in pts:
        b += circle(X(t), Y(p), 4.5, 'white', NAVY, 2)
    b += circle(X(zero), Y(0), 6, NAVY, 'white', 2)
    # below the rising line, clear of it (through it until 2026-12-17)
    b += text(X(zero) + 55, Y(0) - 10, ('p = 0 bei ϑ ≈ %.0f °C' % zero).replace('-', '−'), NAVY, 15)
    b += text(left + w, Y(0) + 48, 'ϑ / °C', NAVY, 16, 'end') + text(left - 10, top - 10, 'p / hPa', NAVY, 16, 'end')
    b += text(X(40), Y(1250), 'Messpunkte', NAVY, 14, 'middle')
    write('w2_thermometer/extrapolation.svg', svg(W, H, b))


def extrapolation_choice():
    """the same data (another gas amount), three ways to extrapolate (image questions have three options); only b is
    right"""
    rnd = random.Random(7)
    p0 = 820
    pts = [(t, p0 * (1 + t / 273.15) + rnd.gauss(0, 2.0)) for t in range(10, 75, 8)]
    a, bb = regression(pts)
    for key in 'abc':
        W, H, left, top, w, h = 280, 210, 44, 18, 222, 150
        X = lambda t: left + (t + 300) / 400 * w
        Y = lambda p: top + h - p / 1200 * h
        b = line(left, Y(0), left + w, Y(0), GRAPH, 1.8) + line(left, top + h, left, top - 4, GRAPH, 1.8)
        b += line(X(0), top + h, X(0), top, GREY, 1, '3,3')
        for t in (-300, -200, -100, 0, 100):
            b += text(X(t), Y(0) + 18, str(t).replace('-', '−'), GRAPH, 11, 'middle')
        b += text(left + w, Y(0) + 34, 'ϑ / °C', NAVY, 12, 'end') + text(left - 4, top - 4, 'p', NAVY, 13, 'end', 'italic')
        if key == 'b':      # the regression line, out to p = 0 near −273 °C
            b += line(X(-a / bb), Y(0), X(100), Y(a + bb * 100), GRAPH, 2, '6,4')
        elif key == 'a':    # through the origin of the Celsius axes
            b += line(X(0), Y(0), X(100), Y(a + bb * 100) * 0 + Y(1150), GRAPH, 2, '6,4')
        else:               # a curve that bends down to zero just below the data
            b += polyline([(X(t), Y(1150 * max(0, (t + 40) / 140) ** 0.6)) for t in range(-40, 101, 4)], GRAPH, 2, '6,4')
        for t, p in pts:
            b += circle(X(t), Y(p), 3.2, 'white', NAVY, 1.6)
        write(f'w2_thermometer/frage_{key}.svg', svg(W, H, b))


# ── Versuch 5 B: the energy's way and the manometer ──────────────────────────

def energy_path():
    W, H = 740, 170
    boxes = [('Kondensator', '½ C U²'), ('Heizdraht', 'Joulesche Wärme'), ('Gas', 'ΔU und Arbeit'), ('Wände', 'Wärmeverlust')]
    b = ''
    for k, (name, sub_) in enumerate(boxes):
        x = 20 + k * 180
        b += rect(x, 40, 150, 80, PALE if k != 2 else GAS, GRAPH, 2, 8)
        b += text(x + 75, 74, name, NAVY, 17, 'middle', weight='bold') + text(x + 75, 98, sub_, GRAPH, 14, 'middle')
        if k < 3:
            b += arrow(x + 154, 80, x + 176, 80, HEAT if k == 2 else GRAPH, 3)
    b += text(20 + 2 * 180 + 75, 150, 'abgelesen: das Maximum von Δp', NAVY, 13, 'middle')
    b += text(20 + 3 * 180 + 75, 150, 'danach, langsamer', GREY, 13, 'middle')
    write('w3_heat/energieweg.svg', svg(W, H, b))


def manometer():
    W, H = 520, 370
    b = rect(40, 120, 150, 120, GAS, GRAPH, 3, 12) + text(115, 186, 'Gas', NAVY, 18, 'middle')
    b += polyline([(190, 200), (250, 200)], METAL, 5)
    b += rect(250, 120, 50, 200, 'none', GLASS, 2) + rect(380, 40, 14, 280, 'none', GLASS, 2)
    b += rect(251, 240, 48, 80, WATER, 'none', 0) + rect(381, 120, 12, 200, WATER, 'none', 0) + rect(251, 318, 143, 12, WATER, 'none', 0)
    b += line(240, 222, 310, 222, GREY, 1.2, '4,3') + line(370, 222, 404, 222, GREY, 1.2, '4,3')
    b += arrow(275, 224, 275, 236, GRAPH, 2) + arrow(387, 218, 387, 126, GRAPH, 2)
    b += sym(316, 238, 's', '2', NAVY, 16) + sym(400, 176, 's', '1', NAVY, 16)
    b += line(430, 120, 430, 240, NAVY, 2) + line(422, 120, 438, 120, NAVY, 2) + line(422, 240, 438, 240, NAVY, 2)
    b += text(442, 186, 'Δh', NAVY, 18, 'start', 'italic')
    b += sym(275, 112, 'r', '2', NAVY, 16, 'middle') + sym(387, 32, 'r', '1', NAVY, 16, 'middle')
    b += text(275, 352, 'weiter Schenkel', GRAPH, 13, 'middle') + text(400, 352, 'enger Schenkel', GRAPH, 13, 'middle')
    write('w3_heat/manometer.svg', svg(W, H, b))


# ── Versuch 6 A: the gas spring and the Selbststeuerung ─────────────────────

def gas_spring():
    W, H = 560, 380
    cx = 200
    b = rect(cx - 24, 30, 48, 300, GAS, 'none', 0) + line(cx - 24, 30, cx - 24, 340, GLASS, 3) + line(cx + 24, 30, cx + 24, 340, GLASS, 3)
    b += rect(cx - 22, 120, 44, 36, 'rgb(70,76,86)', 'none', 0, 3) + sym(cx, 144, 'm', None, 'white', 18, 'middle')
    b += line(cx - 60, 156, cx - 30, 156, GREY, 1.5, '4,3') + line(cx - 60, 190, cx - 30, 190, GREY, 1.5, '4,3')
    b += arrow(cx - 46, 188, cx - 46, 160, GRAPH, 2) + sym(cx - 64, 178, 'Δx', None, NAVY, 16, 'end')
    b += arrow(cx, 60, cx, 112, GRAPH, 2.5) + sym(cx + 8, 86, 'b', None, NAVY, 18)
    b += arrow(cx, 230, cx, 164, GRAPH, 2.5) + sym(cx + 8, 214, 'p', None, NAVY, 18)
    b += sym(cx + 34, 140, 'A', None, NAVY, 18) + sym(cx, 300, 'V', None, NAVY, 20, 'middle')
    b += text(300, 120, 'Gleichgewicht (Gl. 6.1):', GRAPH, 14) + text(300, 140, 'Gewichtskraft + Luftdruck · Fläche', GRAPH, 14)
    b += text(300, 160, '= Gasdruck · Fläche', GRAPH, 14)
    write('k2_ruechardt/gasfeder.svg', svg(W, H, b))


def self_control():
    W, H = 760, 320
    b = ''
    phases = [
        ('1', 'unter dem Schlitz:', 'der Druck steigt', -30, 'up', False),
        ('2', 'der Körper steigt', 'über die Ruhelage', 0, 'up', False),
        ('3', 'über dem Schlitz:', 'Gas entweicht', 30, 'down', True),
        ('4', 'der Körper fällt', 'unter den Schlitz', 0, 'down', False),
    ]
    for k, (n, top_text, bottom_text, dx, direction, out) in enumerate(phases):
        x = 95 + k * 190
        slit = 150
        b += rect(x - 13, 40, 26, 220, GAS, 'none', 0)
        b += line(x - 14, 40, x - 14, 250, GLASS, 3) + line(x + 14, 40, x + 14, slit - 6, GLASS, 3) + line(x + 14, slit + 6, x + 14, 250, GLASS, 3)
        y = slit - 20 - dx
        b += rect(x - 12, y, 24, 22, 'rgb(70,76,86)', 'none', 0, 3)
        b += arrow(x + 34, y + 14, x + 34, y - 18 if direction == 'up' else y + 46, GRAPH, 2.5)
        b += arrow(x - 44, 262, x - 16, 246, GREY, 2)
        if out:
            b += arrow(x + 16, slit, x + 54, slit, GRAPH, 2.5)
        b += circle(x, 20, 13, 'white', GRAPH, 2) + text(x, 26, n, GRAPH, 16, 'middle', weight='bold')
        b += text(x, 284, top_text, NAVY, 14, 'middle') + text(x, 302, bottom_text, GRAPH, 13, 'middle')
    write('k2_ruechardt/selbststeuerung.svg', svg(W, H, b))


# ── Versuch 6 B: the U-tube ──────────────────────────────────────────────────

def u_tube():
    W, H = 480, 390
    lx, rx = 170, 310
    b = rect(120, 30, 250, 320, 'rgb(246,248,250)', GREY, 1)
    b += rect(lx - 6, 60, 12, 270, 'none', GLASS, 2) + rect(rx - 6, 40, 12, 290, 'none', GLASS, 2)
    b += rect(lx - 5, 230, 10, 100, OIL, 'none', 0) + rect(rx - 5, 130, 10, 200, OIL, 'none', 0) + rect(lx - 5, 326, rx - lx + 10, 10, OIL, 'none', 0)
    for k in range(14):
        y = 50 + 20 * k
        b += line(lx + 12, y, lx + (24 if k % 5 == 0 else 18), y, GRAPH, 1) + line(rx - 12, y, rx - (24 if k % 5 == 0 else 18), y, GRAPH, 1)
    b += arrow(lx, 40, lx, 56, GRAPH, 2.5) + text(lx, 26, 'zur Flasche', NAVY, 14, 'middle')
    b += line(80, 230, lx - 8, 230, NAVY, 1.5) + sym(74, 236, 'h', 'l', NAVY, 18, 'end')
    b += line(rx + 8, 130, 410, 130, NAVY, 1.5) + sym(416, 136, 'h', 'r', NAVY, 18)
    b += line(392, 130, 392, 230, NAVY, 2) + line(384, 230, 400, 230, NAVY, 2) + line(384, 130, 400, 130, NAVY, 2)
    b += line(rx + 8, 230, 400, 230, GREY, 1.2, '4,3') + text(404, 186, 'Δh', NAVY, 18, 'start', 'italic')
    b += text(245, 376, 'Spiegelskala: Auge, Meniskus und Spiegelbild auf einer Linie', GRAPH, 13, 'middle')
    write('k3_clement/u_rohr.svg', svg(W, H, b))


if __name__ == '__main__':
    thermometer()
    for numbered in (False, True):
        cylinder(numbered)
        ruechardt(numbered)
    clement()
    changes()
    work_area()
    pv_choice()
    iso_adiabat()
    clement_states()
    dumbbell()
    h2_cv()
    co2_modes()
    extrapolation()
    extrapolation_choice()
    energy_path()
    manometer()
    gas_spring()
    self_control()
    u_tube()
