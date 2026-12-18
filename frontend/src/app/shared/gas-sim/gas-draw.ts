// Drawing for GasSim: one function per view, each given a 2D context in logical pixels. The canvases stay light in
// every design and theme, like the module's figures (white plate). Colour means quantity (design_notes.md, section 2),
// in the university's colours (uni-blau first, then jura-rot): the isotherm and the adiabat one colour each, translation
// and rotation a pair (the dark and the light university blue), the gas's temperature a cold-to-warm
// scale (a helper), manometer liquids and pressures graphite. None of them is test yellow, target purple or a mark's
// green or orange.

import { ParticleGas } from './particle-gas';

export const NAVY = 'rgb(21, 50, 104)';
export const GRAPHITE = 'rgb(59, 59, 58)';
export const GREY = 'rgb(135, 135, 134)';
export const GRID = 'rgb(225, 227, 230)';
export const GLASS = 'rgb(150, 162, 176)';
export const GLASS_FILL = 'rgb(241, 245, 249)';
export const METAL = 'rgb(128, 134, 143)';
export const ISOTHERM = 'rgb(0, 95, 155)';          // uni-blau-2
export const ADIABAT = 'rgb(199, 13, 45)';          // jura-rot
export const TRANSLATION = 'rgb(21, 50, 104)';      // uni-blau-1, the molecules' own colour
export const ROTATION = 'rgb(0, 145, 200)';         // uni-blau-3
const ROTATION_RGB = '0, 145, 200';
export const WATER = 'rgb(168, 200, 228)';
export const OIL = 'rgb(214, 190, 120)';
export const GAS_FILL = 'rgb(232, 238, 246)';
export const FLOW = 'rgb(59, 59, 58)';
export const HEAT = 'rgb(205, 70, 40)';
const FONT = '13px "Segoe UI", Arial, sans-serif';
const FONT_SMALL = '11px "Segoe UI", Arial, sans-serif';
const FONT_BIG = 'bold 15px "Segoe UI", Arial, sans-serif';

export const de = (v: number, digits: number) => v.toFixed(digits).replace('.', ',').replace('-', '−');

/** sizes the canvas for the screen's pixel ratio; drawing then uses logical pixels */
export function setupCanvas(canvas: HTMLCanvasElement, w: number, h: number): CanvasRenderingContext2D | null {
    const ratio = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    if (canvas.width !== Math.round(w * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, w, h);
    return ctx;
}

function label(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, align: CanvasTextAlign = 'left',
    color = NAVY, font = FONT) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
}

function line(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, color = GRAPHITE, width = 1.5, dash: number[] = []) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
}

function arrow(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, color = FLOW, width = 2) {
    const a = Math.atan2(y2 - y1, x2 - x1), head = 7 + width;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - Math.cos(a) * head * 0.6, y2 - Math.sin(a) * head * 0.6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(a - 0.4), y2 - head * Math.sin(a - 0.4));
    ctx.lineTo(x2 - head * Math.cos(a + 0.4), y2 - head * Math.sin(a + 0.4));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string | null, stroke: string | null, width = 1.5) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
    ctx.restore();
}

/** a cold-to-warm colour for t in [0, 1] (blue-grey → amber → red) */
export function warmth(t: number): string {
    const u = Math.min(1, Math.max(0, t));
    const stops = [[70, 120, 190], [150, 150, 160], [225, 150, 50], [200, 45, 30]];
    const k = Math.min(stops.length - 2, Math.floor(u * (stops.length - 1)));
    const f = u * (stops.length - 1) - k;
    const c = stops[k].map((v, i) => Math.round(v + (stops[k + 1][i] - v) * f));
    return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

/** a gas's fill by its temperature: the plain gas fill at room temperature, tinted blue when colder and red when warmer
 *  (u from −1 to 1). Until 2026-12-18 the fills used warmth(), whose middle is brown, so a gas at room temperature
 *  looked hot (Carlo). */
export function gasTint(u: number): string {
    const k = Math.min(1, Math.abs(u)) * 0.8;
    const from = [232, 238, 246], to = u < 0 ? [70, 120, 190] : [200, 45, 30];
    const c = from.map((v, i) => Math.round(v + (to[i] - v) * k));
    return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

// ── a plot frame ───────────────────────────────────────────────────────────

export interface Frame { left: number; right: number; top: number; bottom: number; x0: number; x1: number; y0: number; y1: number }

const fx = (f: Frame, x: number) => f.left + (x - f.x0) / (f.x1 - f.x0) * (f.right - f.left);
const fy = (f: Frame, y: number) => f.bottom - (y - f.y0) / (f.y1 - f.y0) * (f.bottom - f.top);

/** 1, 2 or 5 × 10ⁿ: about `target` ticks over the range */
export function niceStep(span: number, target = 5): number {
    const raw = span / target, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    return [1, 2, 5, 10].map(m => m * mag).find(s => s >= raw * 0.999)!;
}

function axes(ctx: CanvasRenderingContext2D, f: Frame, xLabel: string, yLabel: string, xFmt = (v: number) => de(v, 0), yFmt = (v: number) => de(v, 0)) {
    const xs = niceStep(f.x1 - f.x0), ys = niceStep(f.y1 - f.y0);
    ctx.save();
    ctx.lineWidth = 1;
    ctx.font = FONT_SMALL;
    for (let x = Math.ceil(f.x0 / xs - 1e-9) * xs; x <= f.x1 + 1e-9; x += xs) {
        line(ctx, fx(f, x), f.top, fx(f, x), f.bottom, GRID, 1);
        label(ctx, xFmt(x), fx(f, x), f.bottom + 12, 'center', GRAPHITE, FONT_SMALL);
    }
    for (let y = Math.ceil(f.y0 / ys - 1e-9) * ys; y <= f.y1 + 1e-9; y += ys) {
        line(ctx, f.left, fy(f, y), f.right, fy(f, y), GRID, 1);
        label(ctx, yFmt(y), f.left - 6, fy(f, y), 'right', GRAPHITE, FONT_SMALL);
    }
    ctx.strokeStyle = GRAPHITE;
    ctx.strokeRect(f.left, f.top, f.right - f.left, f.bottom - f.top);
    label(ctx, xLabel, (f.left + f.right) / 2, f.bottom + 30, 'center', NAVY, FONT);
    ctx.translate(14, (f.top + f.bottom) / 2);
    ctx.rotate(-Math.PI / 2);
    label(ctx, yLabel, 0, 0, 'center', NAVY, FONT);
    ctx.restore();
}

function curve(ctx: CanvasRenderingContext2D, f: Frame, fn: (x: number) => number, color: string, dash: number[] = [], width = 1.8) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(f.left, f.top, f.right - f.left, f.bottom - f.top);
    ctx.clip();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
        const x = f.x0 + (f.x1 - f.x0) * i / 120;
        const X = fx(f, x), Y = fy(f, fn(x));
        if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
    }
    ctx.stroke();
    ctx.restore();
}

function polyline(ctx: CanvasRenderingContext2D, f: Frame, pts: [number, number][], color: string, width = 2) {
    if (pts.length < 2) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(f.left, f.top, f.right - f.left, f.bottom - f.top);
    ctx.clip();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(fx(f, x), fy(f, y)) : ctx.moveTo(fx(f, x), fy(f, y))));
    ctx.stroke();
    ctx.restore();
}

export type Marker = 'circle' | 'square' | 'triangle';

function marker(ctx: CanvasRenderingContext2D, x: number, y: number, kind: Marker, color = GRAPHITE, filled = false) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = filled ? color : 'white';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    if (kind === 'circle') ctx.arc(x, y, 4, 0, 2 * Math.PI);
    else if (kind === 'square') ctx.rect(x - 3.6, y - 3.6, 7.2, 7.2);
    else { ctx.moveTo(x, y - 4.6); ctx.lineTo(x + 4.4, y + 3.4); ctx.lineTo(x - 4.4, y + 3.4); ctx.closePath(); }
    ctx.fill();
    ctx.stroke();
    ctx.restore();
}

function legend(ctx: CanvasRenderingContext2D, x: number, y: number, items: { text: string; color: string; dash?: number[]; marker?: Marker }[]) {
    items.forEach((it, i) => {
        const yy = y + i * 17;
        if (it.marker) marker(ctx, x + 9, yy, it.marker, it.color);
        else line(ctx, x, yy, x + 18, yy, it.color, 2, it.dash ?? []);
        label(ctx, it.text, x + 24, yy, 'left', GRAPHITE, FONT_SMALL);
    });
}

// ── particles in 3D ────────────────────────────────────────────────────────

export interface ParticleView {
    gas: ParticleGas;
    yaw: number;
    pitch: number;
    extent: number;                 // the largest x the box reaches (framing)
    reference: number;              // the reduced temperature that maps to the middle of the warmth scale
    trace: [number, number, number][] | null;
    traced: number;
    rotation: boolean;              // Rotation hervorheben
    tempColor: boolean;             // Temperaturfarbe
    title: string;
}

export function drawParticles(ctx: CanvasRenderingContext2D, W: number, H: number, v: ParticleView) {
    const g = v.gas;
    const cx0 = v.extent / 2, cy0 = g.ly / 2, cz0 = g.lz / 2;
    const cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pitch), sp = Math.sin(v.pitch);
    const dist = 2.6 * Math.max(v.extent, 1.2);
    const focal = Math.min(W, H - 30) * (v.extent > 1 ? 1.0 : 0.72) * dist / (Math.max(v.extent, 1) * 1.35);
    const X0 = W / 2, Y0 = (H + 22) / 2;
    const project = (x: number, y: number, z: number): [number, number, number] => {
        let px = x - cx0, py = y - cy0, pz = z - cz0;
        // yaw about the vertical (y) axis, then pitch about the screen's horizontal
        const qx = cy * px + sy * pz, qz = -sy * px + cy * pz;
        const ry = cp * py - sp * qz, rz = sp * py + cp * qz;
        const s = focal / (dist - rz);
        return [X0 + qx * s, Y0 - ry * s, s];
    };

    label(ctx, v.title, 12, 16, 'left', NAVY, FONT_BIG);

    // the box: edges, the piston's face shaded
    const L = g.piston, ly = g.ly, lz = g.lz;
    const corners: [number, number, number][] = [
        [0, 0, 0], [L, 0, 0], [L, ly, 0], [0, ly, 0], [0, 0, lz], [L, 0, lz], [L, ly, lz], [0, ly, lz],
    ].map(([x, y, z]) => project(x, y, z));
    const edges = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    // the walls' colour shows heat exchange (a warm tint for hot walls)
    const piston = [1, 2, 6, 5].map(i => corners[i]);
    ctx.save();
    ctx.fillStyle = 'rgba(128, 134, 143, 0.22)';
    ctx.beginPath();
    piston.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    for (const [a, b] of edges) {
        const onPiston = [1, 2, 5, 6].includes(a) && [1, 2, 5, 6].includes(b);
        line(ctx, corners[a][0], corners[a][1], corners[b][0], corners[b][1], onPiston ? METAL : GLASS, onPiston ? 2.5 : 1.3);
    }

    // molecules, far ones first
    const order = Array.from({ length: g.n }, (_, i) => i);
    const depth = new Float64Array(g.n), sx = new Float64Array(g.n), syy = new Float64Array(g.n), sc = new Float64Array(g.n);
    for (let i = 0; i < g.n; i++) {
        const [px, py, s] = project(g.x[i], g.y[i], g.z[i]);
        sx[i] = px; syy[i] = py; sc[i] = s; depth[i] = s;
    }
    order.sort((a, b) => depth[a] - depth[b]);
    const base = focal / dist;
    const r0 = 2.6;
    for (const i of order) {
        const k = sc[i] / base;             // nearer: larger and darker
        const shade = Math.min(1, Math.max(0.45, 0.55 + 0.5 * (k - 1) * 3));
        let color = `rgba(21, 50, 104, ${shade.toFixed(2)})`;
        if (v.tempColor) {
            const e = 0.5 * (g.vx[i] ** 2 + g.vy[i] ** 2 + g.vz[i] ** 2) + (g.diatomic ? g.erot[i] : 0);
            const mean = (g.diatomic ? 2.5 : 1.5) * v.reference;
            color = warmth(0.5 + 0.5 * Math.tanh((e / mean - 1) * 0.9));
        }
        if (g.diatomic) {
            const half = 0.022;
            const [ax, ay] = project(g.x[i] + g.ax[i] * half, g.y[i] + g.ay[i] * half, g.z[i] + g.az[i] * half);
            const [bx, by] = project(g.x[i] - g.ax[i] * half, g.y[i] - g.ay[i] * half, g.z[i] - g.az[i] * half);
            if (v.rotation) {
                // Rotation hervorheben: the whole dumbbell in the rotation's colour, from faint (hardly turning) to full
                // (2.5 k_B T or more; the mean of the two rotational degrees of freedom is k_B T, exponentially spread),
                // so the spread between molecules shows. Until 2026-12-17 only the bar was coloured, under the navy
                // atoms: hardly visible (Carlo).
                const t = Math.min(1, g.erot[i] / (2.5 * v.reference));
                const rot = `rgba(${ROTATION_RGB}, ${(0.15 + 0.85 * t).toFixed(2)})`;
                line(ctx, ax, ay, bx, by, rot, 3 * k);
                ctx.fillStyle = rot;
                ctx.beginPath(); ctx.arc(ax, ay, r0 * k * 0.8, 0, 2 * Math.PI); ctx.fill();
                ctx.beginPath(); ctx.arc(bx, by, r0 * k * 0.8, 0, 2 * Math.PI); ctx.fill();
            } else {
                line(ctx, ax, ay, bx, by, color, 1.6 * k);
                ctx.fillStyle = color;
                ctx.beginPath(); ctx.arc(ax, ay, r0 * k * 0.85, 0, 2 * Math.PI); ctx.fill();
                ctx.beginPath(); ctx.arc(bx, by, r0 * k * 0.85, 0, 2 * Math.PI); ctx.fill();
            }
        } else {
            ctx.fillStyle = color;
            ctx.beginPath(); ctx.arc(sx[i], syy[i], r0 * k, 0, 2 * Math.PI); ctx.fill();
        }
    }

    if (v.trace && v.trace.length > 1) {
        ctx.save();
        ctx.strokeStyle = 'rgba(199, 13, 45, 0.8)';   // ADIABAT's jura-rot, as an accent
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        v.trace.forEach(([x, y, z], i) => { const [px, py] = project(x, y, z); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); });
        ctx.stroke();
        const i = v.traced;
        ctx.fillStyle = 'white';
        ctx.strokeStyle = ADIABAT;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(sx[i], syy[i], 5.5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        ctx.restore();
    }

    label(ctx, 'Ziehen dreht die Ansicht', W - 10, H - 10, 'right', GREY, FONT_SMALL);
}

// ── energy per degree of freedom ───────────────────────────────────────────

export interface EnergyView {
    dof: number[];              // reduced energy per degree of freedom
    unit: number;               // reduced energy of ½ k_B T₀
    title: string;
}

export function drawEnergy(ctx: CanvasRenderingContext2D, W: number, H: number, v: EnergyView) {
    label(ctx, v.title, 12, 16, 'left', NAVY, FONT_BIG);
    const f: Frame = { left: 56, right: W - 14, top: 40, bottom: H - 62, x0: 0, x1: 5, y0: 0, y1: 2 };
    const ys = 0.5;
    for (let y = 0; y <= f.y1 + 1e-9; y += ys) {
        line(ctx, f.left, fy(f, y), f.right, fy(f, y), GRID, 1);
        label(ctx, de(y, 1), f.left - 6, fy(f, y), 'right', GRAPHITE, FONT_SMALL);
    }
    line(ctx, f.left, fy(f, 1), f.right, fy(f, 1), GREY, 1.2, [5, 4]);
    const names = ['x', 'y', 'z', 'Rot. 1', 'Rot. 2'];
    const slot = (f.right - f.left) / 5;
    for (let k = 0; k < 5; k++) {
        const x = f.left + slot * (k + 0.2), w = slot * 0.6;
        const value = v.dof[k];
        if (value === undefined) {
            label(ctx, '–', x + w / 2, f.bottom - 10, 'center', GREY);
        } else {
            const h = Math.min(f.y1, value / v.unit);
            ctx.fillStyle = k < 3 ? TRANSLATION : ROTATION;
            ctx.fillRect(x, fy(f, h), w, f.bottom - fy(f, h));
        }
        label(ctx, names[k], x + w / 2, f.bottom + 12, 'center', GRAPHITE, FONT_SMALL);
    }
    line(ctx, f.left, f.bottom, f.right, f.bottom, GRAPHITE, 1);
    label(ctx, 'Translation', f.left + slot * 1.5, f.bottom + 30, 'center', TRANSLATION, FONT);
    label(ctx, 'Rotation', f.left + slot * 4, f.bottom + 30, 'center', ROTATION, FONT);
    ctx.save();
    ctx.translate(14, (f.top + f.bottom) / 2);
    ctx.rotate(-Math.PI / 2);
    label(ctx, 'Energie in ½ k_B · 300 K', 0, 0, 'center', NAVY, FONT_SMALL);
    ctx.restore();
}

// ── the p-V diagram ────────────────────────────────────────────────────────

export interface PVView {
    trace: [number, number][];      // (V, p) in the view's units
    point: [number, number] | null;
    x0: number; x1: number; y0: number; y1: number;
    xLabel: string; yLabel: string;
    xDigits: number; yDigits: number;
    isotherm: ((V: number) => number) | null;
    adiabat: ((V: number) => number) | null;
    states: { name: string; V: number; p: number }[];
    title: string;
}

export function drawPV(ctx: CanvasRenderingContext2D, W: number, H: number, v: PVView) {
    label(ctx, v.title, 12, 16, 'left', NAVY, FONT_BIG);
    const f: Frame = { left: 66, right: W - 14, top: 34, bottom: H - 46, x0: v.x0, x1: v.x1, y0: v.y0, y1: v.y1 };
    axes(ctx, f, v.xLabel, v.yLabel, x => de(x, v.xDigits), y => de(y, v.yDigits));
    const items: { text: string; color: string; dash?: number[] }[] = [];
    if (v.isotherm) { curve(ctx, f, v.isotherm, ISOTHERM, [7, 5]); items.push({ text: 'Isotherme', color: ISOTHERM, dash: [7, 5] }); }
    if (v.adiabat) { curve(ctx, f, v.adiabat, ADIABAT, [2, 3], 2.2); items.push({ text: 'Adiabate', color: ADIABAT, dash: [2, 3] }); }
    polyline(ctx, f, v.trace, GRAPHITE, 2);
    for (const s of v.states) {
        const X = fx(f, s.V), Y = fy(f, s.p);
        marker(ctx, X, Y, 'circle', NAVY, true);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.fillRect(X + 6, Y - 17, 8 * s.name.length + 6, 15);
        label(ctx, s.name, X + 8, Y - 10, 'left', NAVY, 'bold 13px "Segoe UI", Arial, sans-serif');
    }
    if (v.point) {
        const X = fx(f, v.point[0]), Y = fy(f, v.point[1]);
        ctx.save();
        ctx.fillStyle = 'white';
        ctx.strokeStyle = GRAPHITE;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(X, Y, 5.5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        ctx.restore();
    }
    if (items.length) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.fillRect(f.right - 104, f.top + 4, 100, items.length * 17 + 6);
        legend(ctx, f.right - 98, f.top + 13, items);
    }
}

// ── 5 A: the gas thermometer ───────────────────────────────────────────────

export interface ThermometerView {
    bath: number; gas: number; plate: number;   // °C
    heater: boolean;
    pressure: number;                           // hPa
    showGas: boolean;
    inset: { x: number; y: number }[] | null;   // dots in the sphere, in [-1, 1]²
    title: string;
}

export function drawThermometer(ctx: CanvasRenderingContext2D, W: number, H: number, v: ThermometerView) {
    label(ctx, v.title, 12, 16, 'left', NAVY, FONT_BIG);
    const plateY = H - 54, beakerL = 40, beakerR = W - 120, beakerTop = 92;
    // hot plate
    const glow = Math.min(1, Math.max(0, (v.plate - v.bath) / 120));
    roundRect(ctx, beakerL - 16, plateY, beakerR - beakerL + 32, 26, 3, v.heater ? `rgb(${Math.round(150 + 90 * glow)}, ${Math.round(150 - 60 * glow)}, ${Math.round(150 - 90 * glow)})` : 'rgb(170, 172, 176)', GRAPHITE);
    label(ctx, v.heater ? 'Heizplatte: an' : 'Heizplatte: aus', (beakerL + beakerR) / 2, plateY + 13, 'center', 'white', FONT_SMALL);
    // beaker with water
    const waterTop = beakerTop + 26;
    ctx.fillStyle = WATER;
    ctx.fillRect(beakerL, waterTop, beakerR - beakerL, plateY - 2 - waterTop);
    ctx.strokeStyle = GLASS;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(beakerL, beakerTop); ctx.lineTo(beakerL, plateY - 2); ctx.lineTo(beakerR, plateY - 2); ctx.lineTo(beakerR, beakerTop);
    ctx.stroke();
    // the sphere (metal) with its gas
    const scx = (beakerL + beakerR) / 2 - 18, scy = (waterTop + plateY) / 2 + 6, sr = Math.min(56, (plateY - waterTop) / 2 - 10);
    ctx.fillStyle = v.showGas ? gasTint((v.gas - 20) / 60) : GAS_FILL;   // room temperature 20 °C: plain
    ctx.beginPath(); ctx.arc(scx, scy, sr, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = METAL; ctx.lineWidth = 3; ctx.stroke();
    if (v.inset) {
        ctx.fillStyle = NAVY;
        for (const d of v.inset) { ctx.beginPath(); ctx.arc(scx + d.x * (sr - 5), scy + d.y * (sr - 5), 2, 0, 2 * Math.PI); ctx.fill(); }
    }
    // the tube to the manometer
    const gx = W - 70, gy = 56;
    ctx.strokeStyle = METAL; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(scx, scy - sr); ctx.lineTo(scx, 62); ctx.lineTo(gx - 40, 62); ctx.stroke();
    roundRect(ctx, gx - 44, 38, 104, 44, 4, 'rgb(40, 44, 52)', GRAPHITE);
    label(ctx, `${Math.round(v.pressure)} hPa`, gx + 8, 60, 'center', 'rgb(160, 235, 170)', 'bold 16px "Consolas", monospace');
    label(ctx, 'Manometer', gx + 8, 92, 'center', GRAPHITE, FONT_SMALL);
    // thermometer in the bath
    const tx = beakerR - 26;
    roundRect(ctx, tx - 5, beakerTop - 30, 10, plateY - beakerTop + 10, 5, 'white', GRAPHITE, 1.2);
    const level = (v.bath + 10) / 110;
    ctx.fillStyle = 'rgb(200, 45, 30)';
    ctx.fillRect(tx - 2, plateY - 30 - level * (plateY - beakerTop - 20), 4, level * (plateY - beakerTop - 20) + 10);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillRect(tx - 60, beakerTop - 2, 52, 18);
    label(ctx, `${de(v.bath, 1)} °C`, tx - 10, beakerTop + 7, 'right', GRAPHITE, FONT);
    // the stirrer
    line(ctx, beakerL + 22, beakerTop - 20, beakerL + 22, plateY - 14, METAL, 3);
    line(ctx, beakerL + 12, plateY - 14, beakerL + 32, plateY - 14, METAL, 3);
    label(ctx, 'Rührer', beakerL + 30, beakerTop - 14, 'left', GRAPHITE, FONT_SMALL);
    if (v.showGas) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillRect(scx - 44, scy - 9, 88, 18);
        label(ctx, `Gas: ${de(v.gas, 1)} °C`, scx, scy, 'center', GRAPHITE, FONT_SMALL);
    }
}

// ── 5 A: p against ϑ ───────────────────────────────────────────────────────

export interface PThetaView {
    heating: [number, number][];        // (ϑ in °C, p in hPa)
    cooling: [number, number][];
    fit: { a: number; b: number } | null;   // p = a + b ϑ, drawn out to p = 0 when shown
    title: string;
}

export function drawPTheta(ctx: CanvasRenderingContext2D, W: number, H: number, v: PThetaView) {
    label(ctx, v.title, 12, 16, 'left', NAVY, FONT_BIG);
    const all = [...v.heating, ...v.cooling];
    // with the line drawn the axes reach absolute zero; otherwise they frame the data
    const f: Frame = v.fit
        ? { left: 60, right: W - 14, top: 34, bottom: H - 46, x0: -300, x1: 100, y0: 0, y1: 1300 }
        : { left: 60, right: W - 14, top: 34, bottom: H - 46, x0: 0, x1: 100, y0: 900, y1: 1300 };
    axes(ctx, f, 'ϑ / °C', 'p / hPa');
    if (v.fit) {
        const { a, b } = v.fit;
        curve(ctx, f, x => a + b * x, GRAPHITE, [6, 4], 1.6);
        const zero = -a / b;
        if (zero > f.x0) {
            marker(ctx, fx(f, zero), fy(f, 0), 'triangle', ADIABAT, true);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.fillRect(fx(f, zero) + 6, fy(f, 0) - 26, 88, 16);
            label(ctx, `p = 0 bei ${de(zero, 0)} °C`, fx(f, zero) + 8, fy(f, 0) - 18, 'left', GRAPHITE, FONT_SMALL);
        }
    }
    for (const [x, y] of v.heating) marker(ctx, fx(f, x), fy(f, y), 'circle', HEAT);
    for (const [x, y] of v.cooling) marker(ctx, fx(f, x), fy(f, y), 'square', ISOTHERM);
    if (all.length) legend(ctx, f.left + 10, f.top + 12, [
        { text: 'beim Erwärmen', color: HEAT, marker: 'circle' },
        { text: 'beim Abkühlen', color: ISOTHERM, marker: 'square' },
    ]);
}

// ── 5 B: the cylinder with the water manometer ─────────────────────────────

export interface CylinderView {
    dh: number;             // mm water
    valveOpen: boolean;
    voltage: number;
    wire: number;           // 0 … 1: how hot the wire is now
    gasWarm: number;        // K above the room, for the helper
    showGas: boolean;
    title: string;
}

export function drawCylinder(ctx: CanvasRenderingContext2D, W: number, H: number, v: CylinderView) {
    label(ctx, v.title, 12, 16, 'left', NAVY, FONT_BIG);
    // the circuit: source, capacitor, switch
    const top = 60, cylL = 150, cylR = W - 150, cylT = 90, cylB = H - 70;
    roundRect(ctx, 14, top + 40, 64, 46, 4, 'rgb(236, 238, 242)', GRAPHITE);
    label(ctx, `${v.voltage} V`, 46, top + 63, 'center', GRAPHITE, 'bold 13px "Segoe UI", Arial, sans-serif');
    label(ctx, 'Quelle', 46, top + 98, 'center', GRAPHITE, FONT_SMALL);
    // capacitor plates
    const capX = 104;
    line(ctx, 78, top + 63, capX - 6, top + 63, GRAPHITE, 1.5);
    line(ctx, capX - 6, top + 46, capX - 6, top + 80, GRAPHITE, 3);
    line(ctx, capX + 4, top + 46, capX + 4, top + 80, GRAPHITE, 3);
    label(ctx, 'C', capX - 1, top + 34, 'center', NAVY, 'italic 14px "Segoe UI", Arial, sans-serif');
    line(ctx, capX + 4, top + 63, cylL - 18, top + 63, GRAPHITE, 1.5);
    // the switch symbol
    line(ctx, cylL - 30, top + 63, cylL - 14, top + 52, GRAPHITE, 1.8);
    label(ctx, 'Schalter', cylL - 22, top + 40, 'center', GRAPHITE, FONT_SMALL);
    // the cylinder
    roundRect(ctx, cylL, cylT, cylR - cylL, cylB - cylT, 10,
        v.showGas ? gasTint(v.gasWarm / 1.2) : GAS_FILL, GRAPHITE, 2.5);
    // the wire, glowing while it heats
    ctx.save();
    ctx.strokeStyle = v.wire > 0.02 ? `rgb(${Math.round(120 + 135 * v.wire)}, ${Math.round(110 - 40 * v.wire)}, 60)` : GRAPHITE;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    const wy = (cylT + cylB) / 2;
    ctx.moveTo(cylL - 12, top + 63);
    ctx.lineTo(cylL + 20, wy);
    for (let k = 0, x = cylL + 20; x <= cylR - 20; k++, x += 8) ctx.lineTo(x, wy + (k % 2 ? -8 : 8));
    ctx.stroke();
    ctx.restore();
    label(ctx, 'Heizdraht', (cylL + cylR) / 2, wy + 26, 'center', GRAPHITE, FONT_SMALL);
    if (v.showGas) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillRect((cylL + cylR) / 2 - 56, cylT + 10, 112, 18);
        label(ctx, `Gas: +${de(v.gasWarm, 2)} K`, (cylL + cylR) / 2, cylT + 19, 'center', GRAPHITE, FONT_SMALL);
    }
    // the valve on top
    const vx = cylL + 40;
    line(ctx, vx, cylT, vx, cylT - 26, METAL, 4);
    ctx.save();
    ctx.translate(vx, cylT - 14);
    ctx.rotate(v.valveOpen ? 0 : Math.PI / 2);
    line(ctx, -9, 0, 9, 0, GRAPHITE, 3);
    ctx.restore();
    label(ctx, v.valveOpen ? 'Ventil offen' : 'Ventil zu', vx + 14, cylT - 22, 'left', GRAPHITE, FONT_SMALL);
    if (v.valveOpen) arrow(ctx, vx, cylT - 30, vx, cylT - 46, GREY, 1.5);
    // the water manometer: wide limb on the gas side, narrow limb open
    const mBase = cylB - 6, mTop = 34;
    const wideX = cylR + 40, narrowX = cylR + 108, scale = 3;       // px per mm
    const zero = (mBase + mTop) / 2 + 30;
    const dhPx = v.dh * scale;
    const share = 2.0 ** 2 / (2.0 ** 2 + 9.2 ** 2);                // the wide limb moves by its share of Δh
    const wideLevel = zero + dhPx * share, narrowLevel = zero - dhPx * (1 - share);
    line(ctx, cylR, wy, wideX - 13, wy, METAL, 4);
    // liquid
    ctx.fillStyle = WATER;
    ctx.fillRect(wideX - 13, wideLevel, 26, mBase - wideLevel);
    ctx.fillRect(narrowX - 4, narrowLevel, 8, mBase - narrowLevel);
    ctx.fillRect(wideX - 13, mBase, narrowX + 4 - wideX + 13, 10);
    ctx.strokeStyle = GLASS; ctx.lineWidth = 2;
    ctx.strokeRect(wideX - 13, mTop + 40, 26, mBase - mTop - 30);
    ctx.strokeRect(narrowX - 4, mTop, 8, mBase - mTop + 10);
    // the scale
    for (let mm = -40; mm <= 40; mm += 5) {
        const y = zero - mm * scale;
        if (y < mTop || y > mBase) continue;
        line(ctx, narrowX + 8, y, narrowX + (mm % 10 ? 13 : 17), y, GRAPHITE, 1);
        if (mm % 20 === 0) label(ctx, String(mm), narrowX + 20, y, 'left', GRAPHITE, FONT_SMALL);
    }
    line(ctx, wideX - 20, narrowLevel, narrowX + 6, narrowLevel, GREY, 1, [3, 3]);
    label(ctx, `Δh = ${de(v.dh, 1)} mm`, narrowX - 10, mBase + 26, 'center', NAVY, FONT);
}

// ── 6 A: the gas spring and Rüchardt's apparatus ───────────────────────────

export interface TubeView {
    x: number;                  // m above the slit
    stopLow: number; stopHigh: number;
    slit: boolean;              // Rüchardt: the slit, the regulator, the light barrier and the counter
    slitOpen: boolean;
    excess: number;             // Pa: p − b
    showPressure: boolean;
    flows: { supply: number; slit: number; leak: number } | null;   // mol/s, drawn when the helper is on
    counter: string | null;
    ventOpen: boolean;
    gasLabel: string;
    title: string;
}

export function drawTube(ctx: CanvasRenderingContext2D, W: number, H: number, v: TubeView) {
    label(ctx, v.title, 12, 16, 'left', NAVY, FONT_BIG);
    const tx = W / 2 - (v.slit ? 30 : 0), tw = 20;
    const flaskCy = H - 86, flaskR = 62;
    const tubeTop = 40, tubeBottom = flaskCy - flaskR + 6;
    // x from stopLow to stopHigh maps onto the tube
    const yOf = (x: number) => tubeBottom - 20 - (x - v.stopLow) / (v.stopHigh - v.stopLow) * (tubeBottom - tubeTop - 50);
    const slitY = yOf(0);
    // the flask
    ctx.fillStyle = GAS_FILL;
    ctx.beginPath(); ctx.arc(tx, flaskCy, flaskR, 0, 2 * Math.PI); ctx.fill();
    ctx.fillRect(tx - tw / 2, tubeTop, tw, tubeBottom - tubeTop + 10);
    ctx.strokeStyle = GLASS; ctx.lineWidth = 2.5;
    ctx.beginPath();
    const a = Math.asin(tw / 2 / flaskR);
    ctx.arc(tx, flaskCy, flaskR, -Math.PI / 2 + a, 3 * Math.PI / 2 - a);
    ctx.stroke();
    line(ctx, tx - tw / 2, tubeTop, tx - tw / 2, flaskCy - Math.cos(a) * flaskR, GLASS, 2.5);
    if (v.slit) {
        line(ctx, tx + tw / 2, tubeTop, tx + tw / 2, slitY - 4, GLASS, 2.5);
        line(ctx, tx + tw / 2, slitY + 4, tx + tw / 2, flaskCy - Math.cos(a) * flaskR, GLASS, 2.5);
        label(ctx, v.slitOpen ? 'Schlitz' : 'Schlitz (zu)', tx + tw / 2 + 52, slitY - 14, 'left', GRAPHITE, FONT_SMALL);
        if (!v.slitOpen) line(ctx, tx + tw / 2 + 2, slitY - 6, tx + tw / 2 + 2, slitY + 6, GRAPHITE, 3);
        // the light barrier at the slit
        roundRect(ctx, tx - tw / 2 - 26, slitY - 7, 14, 14, 2, 'rgb(60, 60, 60)', null);
        roundRect(ctx, tx + tw / 2 + 12, slitY - 7, 14, 14, 2, 'rgb(60, 60, 60)', null);
        line(ctx, tx - tw / 2 - 12, slitY, tx + tw / 2 + 12, slitY, 'rgba(200, 45, 30, 0.55)', 1.2, [3, 2]);
        label(ctx, 'Lichtschranke', tx - tw / 2 - 30, slitY + 18, 'right', GRAPHITE, FONT_SMALL);
    } else {
        line(ctx, tx + tw / 2, tubeTop, tx + tw / 2, flaskCy - Math.cos(a) * flaskR, GLASS, 2.5);
        line(ctx, tx - tw / 2 - 18, slitY, tx - tw / 2 - 4, slitY, GREY, 1.2);
        label(ctx, 'Ruhelage', tx - tw / 2 - 22, slitY, 'right', GRAPHITE, FONT_SMALL);
    }
    // the body
    const by = yOf(v.x);
    roundRect(ctx, tx - tw / 2 + 1.5, by - 18, tw - 3, 18, 3, 'rgb(70, 76, 86)', null);
    label(ctx, 'm', tx, by - 9, 'center', 'white', 'italic 12px "Segoe UI", Arial, sans-serif');
    // the gas's excess pressure
    if (v.showPressure) {
        // shorter than the flask, so its two labels fit above the canvas's bottom edge (the value was cut off until
        // 2026-12-18; the flask ends 24 px above it)
        const bar = Math.max(-1, Math.min(1, v.excess / 2500));
        const px = tx - flaskR - 40;
        roundRect(ctx, px - 8, flaskCy - 46, 16, 92, 3, 'white', GRAPHITE, 1);
        ctx.fillStyle = GRAPHITE;
        const h = bar * 42;
        ctx.fillRect(px - 5, flaskCy - Math.max(h, 0), 10, Math.abs(h));
        line(ctx, px - 10, flaskCy, px + 10, flaskCy, GRAPHITE, 1);
        label(ctx, 'p − b', px, flaskCy + 57, 'center', GRAPHITE, FONT_SMALL);
        label(ctx, `${Math.round(v.excess)} Pa`, px, flaskCy + 71, 'center', GRAPHITE, FONT_SMALL);
    }
    label(ctx, v.gasLabel, tx, flaskCy + 6, 'center', GRAPHITE, FONT_SMALL);
    // the regulator and its supply, the vent
    if (v.slit) {
        const rx = tx + flaskR + 34, ry = flaskCy + 20;
        line(ctx, tx + flaskR - 4, ry, W - 20, ry, METAL, 4);
        roundRect(ctx, rx - 12, ry - 12, 24, 24, 4, 'rgb(236, 238, 242)', GRAPHITE);
        label(ctx, 'Regler', rx, ry + 24, 'center', GRAPHITE, FONT_SMALL);
        const vx = tx - flaskR * 0.6, vy = flaskCy - flaskR * 0.8;
        line(ctx, vx, vy, vx - 26, vy - 18, METAL, 4);
        label(ctx, v.ventOpen ? 'Entlüftung offen' : 'Entlüftung', vx - 30, vy - 28, 'right', GRAPHITE, FONT_SMALL);
        if (v.ventOpen) arrow(ctx, vx - 28, vy - 20, vx - 44, vy - 32, GREY, 1.5);
        if (v.flows) {
            const s = (q: number) => Math.min(4.5, 1 + 3.5 * q / 4e-6);
            if (v.flows.supply > 0) arrow(ctx, W - 28, ry - 10, rx + 18, ry - 10, FLOW, s(v.flows.supply));
            if (v.flows.slit > 1e-9) arrow(ctx, tx + tw / 2 + 2, slitY, tx + tw / 2 + 40, slitY, FLOW, s(v.flows.slit));
            if (v.flows.leak > 1e-9) arrow(ctx, tx - tw / 2 - 2, by - 10, tx - tw / 2 - 20, by - 22, GREY, 1.2);
        }
        if (v.counter !== null) {
            roundRect(ctx, W - 150, 34, 136, 50, 4, 'rgb(40, 44, 52)', GRAPHITE);
            label(ctx, v.counter, W - 82, 59, 'center', 'rgb(160, 235, 170)', 'bold 13px "Consolas", monospace');
            label(ctx, 'Zähler', W - 82, 96, 'center', GRAPHITE, FONT_SMALL);
        }
    }
}

// ── 6 B: the bottle ────────────────────────────────────────────────────────

export interface BottleView {
    dh: number;             // cm oil
    ventOpen: boolean;
    pumping: boolean;
    gasWarm: number;        // K relative to the room
    showGas: boolean;
    title: string;
}

export function drawBottle(ctx: CanvasRenderingContext2D, W: number, H: number, v: BottleView) {
    label(ctx, v.title, 12, 16, 'left', NAVY, FONT_BIG);
    const bx = 150, bw = 170, by = 96, bh = H - by - 40;
    // the bottle
    const fill = v.showGas ? gasTint(v.gasWarm / 2) : GAS_FILL;
    roundRect(ctx, bx - bw / 2, by, bw, bh, 18, fill, GLASS, 2.5);
    roundRect(ctx, bx - 26, by - 26, 52, 30, 4, 'rgb(150, 120, 90)', GRAPHITE, 1.2);
    if (v.showGas) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillRect(bx - 62, by + bh / 2 - 10, 124, 20);
        label(ctx, `Gas: ${v.gasWarm >= 0 ? '+' : ''}${de(v.gasWarm, 2)} K`, bx, by + bh / 2, 'center', GRAPHITE, FONT);
    }
    // the vent on top
    line(ctx, bx, by - 26, bx, by - 50, METAL, 4);
    ctx.save(); ctx.translate(bx, by - 40); ctx.rotate(v.ventOpen ? 0 : Math.PI / 2); line(ctx, -9, 0, 9, 0, GRAPHITE, 3); ctx.restore();
    label(ctx, v.ventOpen ? 'Entlüftungsventil: offen' : 'Entlüftungsventil', bx + 14, by - 46, 'left', GRAPHITE, FONT_SMALL);
    if (v.ventOpen) arrow(ctx, bx, by - 54, bx, by - 76, FLOW, 2.5);
    // the bellows on the left
    const pumpY = by + bh - 40;
    line(ctx, bx - bw / 2, pumpY, 40, pumpY, METAL, 4);
    ctx.save();
    ctx.strokeStyle = GRAPHITE; ctx.lineWidth = 1.5; ctx.fillStyle = 'rgb(200, 190, 175)';
    const squeeze = v.pumping ? 8 : 0;
    ctx.beginPath();
    ctx.moveTo(14, pumpY - 26 + squeeze);
    for (let k = 0; k <= 4; k++) ctx.lineTo(14 + (k % 2 ? 8 : 0), pumpY - 26 + squeeze + k * (52 - 2 * squeeze) / 4);
    ctx.lineTo(40, pumpY + 10); ctx.lineTo(40, pumpY - 10); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
    label(ctx, 'Blasebalg', 28, pumpY + 42, 'center', GRAPHITE, FONT_SMALL);
    if (v.pumping) arrow(ctx, 48, pumpY - 12, bx - bw / 2 - 6, pumpY - 12, FLOW, 2);
    // the oil manometer with its mirror scale, on the right
    const lx = W - 150, rx = W - 90, mTop = 40, mBot = H - 40;
    const zero = (mTop + mBot) / 2 + 10;
    const scale = Math.min(6, (zero - mTop - 10) / 30);               // px per cm, ±30 cm
    const half = v.dh * scale / 2;
    const left = zero + half, right = zero - half;                     // the gas side (left) is pushed down
    line(ctx, bx + bw / 2, by + 30, lx, by + 30, METAL, 4);
    line(ctx, lx, by + 30, lx, mTop + 20, METAL, 4);
    ctx.fillStyle = 'rgb(248, 250, 252)';
    ctx.fillRect(lx - 30, mTop, rx - lx + 70, mBot - mTop + 16);         // the mirror
    ctx.fillStyle = OIL;
    ctx.fillRect(lx - 4, left, 8, mBot - left);
    ctx.fillRect(rx - 4, right, 8, mBot - right);
    ctx.fillRect(lx - 4, mBot, rx - lx + 8, 8);
    ctx.strokeStyle = GLASS; ctx.lineWidth = 1.6;
    ctx.strokeRect(lx - 4, mTop + 20, 8, mBot - mTop - 12);
    ctx.strokeRect(rx - 4, mTop, 8, mBot - mTop + 8);
    for (let cm = -30; cm <= 30; cm += 2) {
        const y = zero - cm * scale / 2;
        if (y < mTop || y > mBot) continue;
        line(ctx, rx + 10, y, rx + (cm % 10 ? 15 : 20), y, GRAPHITE, 1);
        line(ctx, lx - 10, y, lx - (cm % 10 ? 15 : 20), y, GRAPHITE, 1);
    }
    line(ctx, lx - 22, left, lx + 6, left, GREY, 1, [3, 3]);
    line(ctx, rx - 6, right, rx + 22, right, GREY, 1, [3, 3]);
    label(ctx, 'h_l', lx - 26, left, 'right', NAVY, 'italic 13px "Segoe UI", Arial, sans-serif');
    label(ctx, 'h_r', rx + 26, right, 'left', NAVY, 'italic 13px "Segoe UI", Arial, sans-serif');
    label(ctx, `Δh = ${de(v.dh, 1)} cm`, (lx + rx) / 2, mBot + 26, 'center', NAVY, FONT);
}

// ── Zeitverlauf ─────────────────────────────────────────────────────────────

export interface TimelineSeries { points: [number, number][]; color: string; label: string; dash?: number[] }

export interface TimelineView {
    series: TimelineSeries[];       // the first one sets the left axis
    secondary: TimelineSeries | null;
    t1: number;                     // the window's end
    window: number;
    yLabel: string;
    secondaryLabel: string;
    yRange: [number, number];
    secondaryRange: [number, number];
    yDigits: number;
    marks: { t: number; y: number; text: string }[];
    title: string;
}

export function drawTimeline(ctx: CanvasRenderingContext2D, W: number, H: number, v: TimelineView) {
    label(ctx, v.title, 12, 16, 'left', NAVY, FONT_BIG);
    const right = v.secondary ? W - 58 : W - 14;
    const t0 = Math.max(0, v.t1 - v.window);
    const f: Frame = { left: 62, right, top: 34, bottom: H - 46, x0: t0, x1: t0 + v.window, y0: v.yRange[0], y1: v.yRange[1] };
    axes(ctx, f, 't / s', v.yLabel, x => de(x, 0), y => de(y, v.yDigits));
    if (f.y0 < 0 && f.y1 > 0) line(ctx, f.left, fy(f, 0), f.right, fy(f, 0), GREY, 1);
    for (const s of v.series) polyline(ctx, f, s.points.filter(p => p[0] >= t0 - 1), s.color, 2);
    for (const m of v.marks) {
        if (m.t < t0) continue;
        marker(ctx, fx(f, m.t), fy(f, m.y), 'triangle', ADIABAT, true);
        label(ctx, m.text, fx(f, m.t) + 8, fy(f, m.y) - 8, 'left', ADIABAT, FONT_SMALL);
    }
    if (v.secondary) {
        const g: Frame = { ...f, y0: v.secondaryRange[0], y1: v.secondaryRange[1] };
        const ys = niceStep(g.y1 - g.y0, 4);
        for (let y = Math.ceil(g.y0 / ys) * ys; y <= g.y1 + 1e-9; y += ys) label(ctx, de(y, ys < 1 ? 1 : 0), right + 6, fy(g, y), 'left', HEAT, FONT_SMALL);
        polyline(ctx, g, v.secondary.points.filter(p => p[0] >= t0 - 1), HEAT, 1.6);
        ctx.save();
        ctx.translate(W - 10, (f.top + f.bottom) / 2);
        ctx.rotate(-Math.PI / 2);
        label(ctx, v.secondaryLabel, 0, 0, 'center', HEAT, FONT_SMALL);
        ctx.restore();
    }
}

// ── κ against the opening time ──────────────────────────────────────────────

export function drawKappa(ctx: CanvasRenderingContext2D, W: number, H: number, points: [number, number][], title: string) {
    label(ctx, title, 12, 16, 'left', NAVY, FONT_BIG);
    const f: Frame = { left: 60, right: W - 14, top: 34, bottom: H - 46, x0: 0, x1: 10, y0: 0.9, y1: 1.7 };
    axes(ctx, f, 'Öffnungszeit / s', 'κ aus Gl. 6.16', x => de(x, 0), y => de(y, 1));
    line(ctx, f.left, fy(f, 1), f.right, fy(f, 1), ISOTHERM, 1.4, [7, 5]);
    label(ctx, 'κ = 1 (isotherm)', f.right - 6, fy(f, 1) - 10, 'right', ISOTHERM, FONT_SMALL);
    for (const [t, k] of points) marker(ctx, fx(f, Math.min(t, 10)), fy(f, Math.max(f.y0, Math.min(f.y1, k))), 'circle', GRAPHITE);
    if (!points.length) label(ctx, 'Noch keine vollständige Messung', (f.left + f.right) / 2, (f.top + f.bottom) / 2, 'center', GREY);
}
