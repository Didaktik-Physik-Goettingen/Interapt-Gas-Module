// Closed forms and the four apparatus of Versuch 5 and 6 as pure models (design_notes.md, section 4.1): SI units, no
// Angular, no canvas. The views and every readout come from these functions, and the specs test the physics directly.
// The apparatus have proportions of the lab's order, never its values (the lab's m, d, V and volumes are given at the
// apparatus and stay out of the module): every number marked ASSUMED in APPARATUS is the module's own.

export const R = 8.314462618;           // J/(mol K)
export const KB = 1.380649e-23;         // J/K
export const G = 9.81;                  // m/s²
export const T0_CELSIUS = 273.15;       // K
export const T_ROOM = 293.15;           // K, 20 °C
export const B_ROOM = 101_300;          // Pa, the room pressure b of the models

// ── gases ───────────────────────────────────────────────────────────────────

export type GasId = 'he' | 'ar' | 'n2' | 'air' | 'co2' | 'test';

export interface Gas {
    id: GasId;
    name: string;
    formula: string;        // plain text with Unicode subscripts, for the panel
    f: number;              // degrees of freedom as the model uses them (CO₂: partly excited bending vibration)
}

/** κ for air, Ar, He, N₂ as (f + 2)/f; CO₂ at room temperature from its literature value κ ≈ 1.29 (f ≈ 6.9) */
export const GASES: Record<Exclude<GasId, 'test'>, Gas> = {
    he: { id: 'he', name: 'Helium', formula: 'He', f: 3 },
    ar: { id: 'ar', name: 'Argon', formula: 'Ar', f: 3 },
    n2: { id: 'n2', name: 'Stickstoff', formula: 'N₂', f: 5 },
    air: { id: 'air', name: 'Luft', formula: 'Luft', f: 5 },
    co2: { id: 'co2', name: 'Kohlendioxid', formula: 'CO₂', f: 2 / (1.29 - 1) },
};

export const kappaOf = (f: number) => (f + 2) / f;
export const fOfKappa = (kappa: number) => 2 / (kappa - 1);
export const cV = (f: number) => (f / 2) * R;
export const cP = (f: number) => (f / 2 + 1) * R;

/** the isotherm through (p0, V0) */
export const isotherm = (p0: number, V0: number) => (V: number) => p0 * V0 / V;
/** the adiabat through (p0, V0): pV^κ = const */
export const adiabat = (p0: number, V0: number, kappa: number) => (V: number) => p0 * Math.pow(V0 / V, kappa);

/** a capacitor's energy, ½CU² */
export const capacitorEnergy = (C: number, U: number) => 0.5 * C * U * U;

/** Gl. 5.3: f/2 = (ΔQ − pΔV)/(VΔp + pΔV) */
export const fFromPulse = (dQ: number, p: number, V: number, dp: number, dV: number) =>
    2 * (dQ - p * dV) / (V * dp + p * dV);

/** Gl. 6.6: κ = 4π² m V/(A² p T²), A = πd²/4, also Gl. 6.15: 64 m V/(T² p d⁴) */
export const kappaRuechardt = (m: number, V: number, d: number, p: number, T: number) =>
    64 * m * V / (T * T * p * Math.pow(d, 4));

/** Gl. 6.5: T = 2π √(mV/(κA²p)) */
export const periodRuechardt = (m: number, V: number, d: number, p: number, kappa: number) => {
    const A = Math.PI * d * d / 4;
    return 2 * Math.PI * Math.sqrt(m * V / (kappa * A * A * p));
};

/** Gl. 6.16: κ = Δh₁/(Δh₁ − Δh₂) */
export const kappaClement = (dh1: number, dh2: number) => dh1 / (dh1 - dh2);

/** the weighted mean of values with errors, and its error */
export function weightedMean(values: number[], errors: number[]): { mean: number; error: number } {
    let sw = 0, swx = 0;
    values.forEach((v, i) => { const w = 1 / (errors[i] * errors[i]); sw += w; swx += w * v; });
    return { mean: swx / sw, error: 1 / Math.sqrt(sw) };
}

/** a straight line through points by least squares: y = a + b x, with the errors of a and b from the scatter */
export function linearRegression(points: [number, number][]) {
    const n = points.length;
    const sx = points.reduce((s, p) => s + p[0], 0), sy = points.reduce((s, p) => s + p[1], 0);
    const mx = sx / n, my = sy / n;
    let sxx = 0, sxy = 0;
    for (const [x, y] of points) { sxx += (x - mx) ** 2; sxy += (x - mx) * (y - my); }
    const b = sxy / sxx, a = my - b * mx;
    let ss = 0;
    for (const [x, y] of points) ss += (y - a - b * x) ** 2;
    const s2 = n > 2 ? ss / (n - 2) : 0;
    return { a, b, sa: Math.sqrt(s2 * (1 / n + mx * mx / sxx)), sb: Math.sqrt(s2 / sxx) };
}

// ── the apparatus' proportions (ASSUMED: the module's own, of the lab's order, never shown as the lab's) ──────────

export const APPARATUS = {
    thermometer: {
        p0: 95_000,             // ASSUMED: Pa at 0 °C, the gas's amount as sealed
        switchOff: 118_000,     // Pa: the script's 1180 hPa
        heatRate: 0.5,          // ASSUMED: K/s the plate warms while on (before it gives heat to the bath)
        tauPlateBath: 200,      // ASSUMED: s
        tauBathPlate: 2000,     // ASSUMED: s
        tauRoom: 3000,          // ASSUMED: s, the bath to the room
        tauGas: 45,             // ASSUMED: s, the gas follows the bath with this delay
    },
    pulse: {
        V: 2.5e-3,              // ASSUMED: m³ (L3)
        C: 10e-6,               // F, the script's 10 µF
        efficiency: 0.92,       // ASSUMED: the share of ½CU² that reaches the gas (L3)
        tauWire: 0.04,          // ASSUMED: s, the wire gives its heat to the gas
        tauWall: 4,             // ASSUMED: s, the gas gives it to the walls (L3)
        r1: 2.0e-3, r2: 9.2e-3, // m, the script's limbs
        rho: 1000,              // kg/m³, water (the script's 1.0 g/cm³)
        omega: 2 * Math.PI * 2,     // ASSUMED: rad/s, the water column (L3)
        zeta: 1.0,              // ASSUMED: critically damped (no overshoot to misread)
        tauValve: 0.12,         // ASSUMED: s, the open valve equalises the pressure
    },
    ruechardt: {
        m: 0.010,               // ASSUMED: kg (the roadmap's example, section 13)
        d: 0.010,               // ASSUMED: m
        V: 1.0e-3,              // ASSUMED: m³, flask and tube up to the slit
        friction: 1.2e-3,       // ASSUMED: kg/s, the body rubs on the glass
        leak: 2.0e-11,          // ASSUMED: mol/(s Pa), gas past the body
        slit: 4.5e-9,           // ASSUMED: mol/(s Pa), gas out through the open slit
        slitWidth: 1.5e-3,      // ASSUMED: m
        supplyMax: 6.4e-6,      // ASSUMED: mol/s at full Gaszufuhr (symmetric about the slit near 45 %)
        stopLow: -0.06, stopHigh: 0.05,     // ASSUMED: m from the slit, where the body hits
        tauFlushVent: 35,       // ASSUMED: s, the gas changes with the vent open
        tauFlushSlit: 600,      // ASSUMED: s, … only through the slit
    },
    bottle: {
        V: 10e-3,               // ASSUMED: m³ (L5)
        rho: 870,               // ASSUMED: kg/m³, the oil (never shown)
        tauHeat: 15,            // ASSUMED: s, the gas and the walls (L5)
        tauOil: 0.35,           // ASSUMED: s, the oil follows the pressure
        tauVent: 0.022,         // ASSUMED: s, the open vent equalises the pressure
        stroke: 0.0028,         // ASSUMED: the share of n one stroke of the bellows adds
        strokeTime: 0.5,        // s
    },
} as const;

// ── Versuch 5 A: the gas thermometer ───────────────────────────────────────

export interface ThermometerState {
    t: number;              // s
    plate: number;          // K
    bath: number;           // K
    gas: number;            // K
    heater: boolean;
    p0: number;             // Pa at 0 °C
}

export function newThermometer(start = T0_CELSIUS + 0.5, p0: number = APPARATUS.thermometer.p0): ThermometerState {
    return { t: 0, plate: start, bath: start, gas: start, heater: false, p0 };
}

/** the gas's pressure at constant volume: p = p₀ T/T₀ (the manometer changes no volume, footnote 1) */
export const thermometerPressure = (s: ThermometerState) => s.p0 * s.gas / T0_CELSIUS;

export function stepThermometer(s: ThermometerState, dt: number, a: { heatRate: number; tauPlateBath: number; tauBathPlate: number; tauRoom: number; tauGas: number; tRoom?: number } = APPARATUS.thermometer) {
    const room = a.tRoom ?? T_ROOM;
    let left = dt;
    while (left > 0) {
        const h = Math.min(left, 1);
        const dPlate = (s.heater ? a.heatRate : 0) - (s.plate - s.bath) / a.tauPlateBath;
        const dBath = (s.plate - s.bath) / a.tauBathPlate - (s.bath - room) / a.tauRoom;
        const dGas = (s.bath - s.gas) / a.tauGas;
        s.plate += dPlate * h;
        s.bath += dBath * h;
        s.gas += dGas * h;
        s.t += h;
        left -= h;
    }
}

// ── Versuch 5 B: the cylinder, the capacitor's pulse and the water manometer ─────────────────────────

export interface PulseParams {
    V: number; C: number; efficiency: number; tauWire: number; tauWall: number;
    r1: number; r2: number; rho: number; omega: number; zeta: number; tauValve: number;
    f: number; b: number; tRoom: number;
}

export interface PulseState {
    t: number;
    n: number;              // mol in the cylinder
    T: number;              // K
    pending: number;        // J still in the wire
    dh: number;             // m: the manometer's reading Δh (height difference of the limbs)
    dhRate: number;
    valveOpen: boolean;
    shotMax: number;        // m: the largest Δh since the last discharge
    shotStart: number;      // s: the last discharge
    shotBase: number;       // m: Δh when it was fired
}

export function pulseParams(f = 5, over: Partial<PulseParams> = {}): PulseParams {
    return { ...APPARATUS.pulse, f, b: B_ROOM, tRoom: T_ROOM, ...over };
}

/** the effective area of the two limbs: ΔV = π r₁²r₂²/(r₁² + r₂²) · Δh (the gas side's limb moves by its share of Δh) */
export const manometerArea = (r1: number, r2: number) => Math.PI * r1 * r1 * r2 * r2 / (r1 * r1 + r2 * r2);

export function newPulse(P: PulseParams): PulseState {
    return {
        t: 0, n: P.b * P.V / (R * P.tRoom), T: P.tRoom, pending: 0, dh: 0, dhRate: 0, valveOpen: true,
        shotMax: 0, shotStart: -1, shotBase: 0,
    };
}

export const pulseVolume = (s: PulseState, P: PulseParams) => P.V + manometerArea(P.r1, P.r2) * s.dh;
export const pulsePressure = (s: PulseState, P: PulseParams) => s.n * R * s.T / pulseVolume(s, P);

/** discharges the capacitor at U through the wire: ΔQ = ½CU², of which the efficiency reaches the gas */
export function discharge(s: PulseState, P: PulseParams, U: number) {
    s.pending += P.efficiency * capacitorEnergy(P.C, U);
    s.shotMax = s.dh;
    s.shotBase = s.dh;
    s.shotStart = s.t;
}

export function stepPulse(s: PulseState, P: PulseParams, dt: number) {
    const cv = cV(P.f), cp = cP(P.f), A = manometerArea(P.r1, P.r2);
    let left = dt;
    while (left > 1e-12) {
        const h = Math.min(left, 5e-4);
        const V = P.V + A * s.dh;
        const p = s.n * R * s.T / V;
        const wire = s.pending / P.tauWire;
        const wall = s.n * cv * (P.tRoom - s.T) / P.tauWall;
        // the open valve lets gas out (or in) until the pressure is b
        const q = s.valveOpen ? s.n * (p - P.b) / p / P.tauValve : 0;       // mol/s out
        const tFlow = q > 0 ? s.T : P.tRoom;
        // the water column: second order, driven by (p − b)/(ρg)
        const target = (p - P.b) / (P.rho * G);
        const acc = P.omega * P.omega * (target - s.dh) - 2 * P.zeta * P.omega * s.dhRate;
        const dV = A * s.dhRate;        // m³/s, the gas pushes the liquid
        // n c_V dT/dt = P_wire + heat − p dV/dt − q c_p T_flow + q c_V T
        const dT = (wire + wall - p * dV - q * cp * tFlow + q * cv * s.T) / (s.n * cv);
        s.pending -= wire * h;
        s.T += dT * h;
        s.n -= q * h;
        s.dhRate += acc * h;
        s.dh += s.dhRate * h;
        if (s.dh > s.shotMax) s.shotMax = s.dh;
        s.t += h;
        left -= h;
    }
}

// ── Versuch 6 A: the gas spring and Rüchardt's apparatus ───────────────────────

export interface SpringParams {
    m: number; d: number; V: number; b: number; tWall: number;
    f: number;
    exchange: number;       // 1/s: how fast the gas would reach the wall's temperature (0 adiabatic, large isothermal)
    friction: number;       // kg/s
    leak: number;           // mol/(s Pa), past the body
    slit: number;           // mol/(s Pa), through the open slit (0: no slit, as the plain gas spring)
    slitOpen: boolean;      // Schlitz offen
    slitWidth: number;      // m
    supply: number;         // mol/s from the regulator
    stopLow: number; stopHigh: number;
}

export interface SpringState {
    t: number;
    x: number;              // m: the body's lower edge above the slit (0: at the slit, the equilibrium)
    v: number;
    n: number;
    T: number;
    fNew: number;           // the gas that flows in (flushing)
    share: number;          // the new gas's share in the flask
    fOld: number;
    // the light barrier and the counter
    lastUp: number;         // s: the last upward passage through x = 0
    periods: number[];      // the last periods (upward to upward)
    work: number;           // J: work of the excess pressure on the body since the last upward passage
    workPerPeriod: number;
    hits: number;
}

export function springParams(f = 5, over: Partial<SpringParams> = {}): SpringParams {
    const a = APPARATUS.ruechardt;
    return {
        m: a.m, d: a.d, V: a.V, b: B_ROOM, tWall: T_ROOM, f, exchange: 0, friction: 0, leak: 0, slit: 0, slitOpen: false,
        slitWidth: a.slitWidth, supply: 0, stopLow: a.stopLow, stopHigh: a.stopHigh, ...over,
    };
}

/** the gas amount that holds the body at x = 0: p = b + mg/A (Gl. 6.1) */
export function equilibriumPressure(P: SpringParams) {
    const A = Math.PI * P.d * P.d / 4;
    return P.b + P.m * G / A;
}

export function newSpring(P: SpringParams, x0 = 0): SpringState {
    const n = equilibriumPressure(P) * P.V / (R * P.tWall);
    return {
        t: 0, x: x0, v: 0, n, T: P.tWall, fNew: P.f, share: 1, fOld: P.f,
        lastUp: -1, periods: [], work: 0, workPerPeriod: 0, hits: 0,
    };
}

export const springArea = (P: SpringParams) => Math.PI * P.d * P.d / 4;
export const springVolume = (s: SpringState, P: SpringParams) => P.V + springArea(P) * s.x;
export const springPressure = (s: SpringState, P: SpringParams) => s.n * R * s.T / springVolume(s, P);
/** the gas's degrees of freedom while gases mix (flushing): the molar average of c_V */
export const springF = (s: SpringState) => s.share * s.fNew + (1 - s.share) * s.fOld;

/** the slit's open share: 0 while the body covers it, 1 once its lower edge is above it */
export function slitOpenShare(x: number, width: number) {
    return Math.min(1, Math.max(0, x / width + 0.5));
}

/** gas flows (mol/s): in from the regulator, out through the slit and past the body */
export function springFlows(s: SpringState, P: SpringParams) {
    const p = springPressure(s, P);
    const slit = P.slitOpen ? P.slit * slitOpenShare(s.x, P.slitWidth) * (p - P.b) : 0;
    const leak = P.leak * (p - P.b);
    return { supply: P.supply, slit, leak };
}

function springDerivs(s: SpringState, P: SpringParams, x: number, v: number, n: number, T: number) {
    const A = springArea(P), f = springF(s), cv = cV(f), cp = cP(f);
    const V = P.V + A * x;
    const p = n * R * T / V;
    const slit = P.slitOpen ? P.slit * slitOpenShare(x, P.slitWidth) * (p - P.b) : 0;
    const out = slit + P.leak * (p - P.b);
    const qIn = P.supply;
    const acc = (A * (p - P.b) - P.m * G - P.friction * v) / P.m;
    // n c_V dT/dt = −p dV/dt + heat + q_in (c_p T_wall − c_V T) − q_out R T   (out < 0: gas comes in past the body)
    const heat = n * cv * P.exchange * (P.tWall - T);
    const flowIn = qIn * (cp * P.tWall - cv * T) + (out < 0 ? -out * (cp * P.tWall - cv * T) : 0);
    const flowOut = out > 0 ? out * R * T : 0;
    const dT = (-p * A * v + heat + flowIn - flowOut) / (n * cv);
    return { dx: v, dv: acc, dn: qIn - out, dT, p };
}

export function stepSpring(s: SpringState, P: SpringParams, dt: number) {
    const A = springArea(P), peq = equilibriumPressure(P);
    let left = dt;
    while (left > 1e-12) {
        const h = Math.min(left, 2.5e-4);
        const x0 = s.x;
        // RK4
        const k1 = springDerivs(s, P, s.x, s.v, s.n, s.T);
        const k2 = springDerivs(s, P, s.x + k1.dx * h / 2, s.v + k1.dv * h / 2, s.n + k1.dn * h / 2, s.T + k1.dT * h / 2);
        const k3 = springDerivs(s, P, s.x + k2.dx * h / 2, s.v + k2.dv * h / 2, s.n + k2.dn * h / 2, s.T + k2.dT * h / 2);
        const k4 = springDerivs(s, P, s.x + k3.dx * h, s.v + k3.dv * h, s.n + k3.dn * h, s.T + k3.dT * h);
        s.x += (k1.dx + 2 * k2.dx + 2 * k3.dx + k4.dx) * h / 6;
        s.v += (k1.dv + 2 * k2.dv + 2 * k3.dv + k4.dv) * h / 6;
        s.n += (k1.dn + 2 * k2.dn + 2 * k3.dn + k4.dn) * h / 6;
        s.T += (k1.dT + 2 * k2.dT + 2 * k3.dT + k4.dT) * h / 6;
        s.work += A * (k1.p - peq) * (s.x - x0);
        // the stoppers: the body hits and stops
        if (s.x < P.stopLow) { s.x = P.stopLow; if (s.v < 0) { s.v = -0.2 * s.v; s.hits++; } }
        if (s.x > P.stopHigh) { s.x = P.stopHigh; if (s.v > 0) { s.v = -0.2 * s.v; s.hits++; } }
        s.t += h;
        // the light barrier at the slit: upward passages
        if (x0 < 0 && s.x >= 0) {
            const tc = s.t - h * s.x / (s.x - x0);
            if (s.lastUp >= 0) {
                s.periods.push(tc - s.lastUp);
                if (s.periods.length > 200) s.periods.shift();
                s.workPerPeriod = s.work;
            }
            s.lastUp = tc;
            s.work = 0;
        }
        left -= h;
    }
}

/** flushing: the new gas's share approaches 1 (with the vent open quickly, through the slit slowly) */
export function flushSpring(s: SpringState, dt: number, ventOpen: boolean) {
    const tau = ventOpen ? APPARATUS.ruechardt.tauFlushVent : APPARATUS.ruechardt.tauFlushSlit;
    s.share = 1 - (1 - s.share) * Math.exp(-dt / tau);
}

/** switches the supply to another gas: what is in the flask stays for now */
export function changeGas(s: SpringState, f: number) {
    s.fOld = springF(s);
    s.fNew = f;
    s.share = 0;
}

// ── Versuch 6 B: Clément-Desormes' bottle with the oil manometer ───────────────────────

export interface BottleParams {
    V: number; rho: number; tauHeat: number; tauOil: number; tauVent: number; stroke: number; strokeTime: number;
    f: number; b: number; tRoom: number;
}

export interface BottleState {
    t: number;
    n: number;
    T: number;
    dh: number;             // m oil: the reading Δh = h_l − h_r
    pumpLeft: number;       // s of the current stroke
    ventOpen: boolean;
    closeAt: number;        // s: when the vent closes again (an opening of set length)
    // the p-V path: the gas that was in the bottle when the vent opened (its amount fixes the volume axis)
    nRef: number | null;
    // the current measurement
    phase: 'idle' | 'pumped' | 'open' | 'closed';
    dh1: number | null;     // m: Δh when the vent opened
    dh1Settled: boolean;    // was the gas at room temperature then?
    openedFor: number;      // s
    pAtClose: number;
}

export function bottleParams(f = 5, over: Partial<BottleParams> = {}): BottleParams {
    return { ...APPARATUS.bottle, f, b: B_ROOM, tRoom: T_ROOM, ...over };
}

export function newBottle(P: BottleParams): BottleState {
    return {
        t: 0, n: P.b * P.V / (R * P.tRoom), T: P.tRoom, dh: 0, pumpLeft: 0, ventOpen: false, closeAt: 0,
        nRef: null, phase: 'idle', dh1: null, dh1Settled: false, openedFor: 0, pAtClose: P.b,
    };
}

export const bottlePressure = (s: BottleState, P: BottleParams) => s.n * R * s.T / P.V;
/** the volume of the gas that was in the bottle when the vent opened (before: the bottle's) */
export const bottlePathVolume = (s: BottleState, P: BottleParams) => P.V * (s.nRef ?? s.n) / s.n;

export function pump(s: BottleState, P: BottleParams) {
    s.pumpLeft += P.strokeTime;
    s.phase = 'pumped';
    s.nRef = null;
    s.dh1 = null;
}

/** opens the vent for `duration` seconds; Δh₁ is what the manometer reads now */
export function openVent(s: BottleState, P: BottleParams, duration: number) {
    if (s.ventOpen) return;
    s.ventOpen = true;
    s.closeAt = s.t + duration;
    s.openedFor = duration;
    s.nRef = s.n;
    s.dh1 = s.dh;
    s.dh1Settled = Math.abs(s.T - P.tRoom) < 0.05 && s.pumpLeft <= 0;
    s.phase = 'open';
}

export function stepBottle(s: BottleState, P: BottleParams, dt: number) {
    const cv = cV(P.f), cp = cP(P.f);
    let left = dt;
    while (left > 1e-12) {
        const h = Math.min(left, s.ventOpen || s.pumpLeft > 0 ? 2e-4 : 5e-3);
        const p = s.n * R * s.T / P.V;
        const nRoom = P.b * P.V / (R * P.tRoom);
        const qIn = s.pumpLeft > 0 ? P.stroke * nRoom / P.strokeTime : 0;
        const qOut = s.ventOpen ? s.n * (p - P.b) / p / P.tauVent : 0;
        const heat = s.n * cv * (P.tRoom - s.T) / P.tauHeat;
        const tOut = qOut > 0 ? s.T : P.tRoom;
        // n c_V dT/dt = heat + q_in (c_p T_room − c_V T) − q_out (c_p T_out − c_V T)
        const dT = (heat + qIn * (cp * P.tRoom - cv * s.T) - qOut * (cp * tOut - cv * s.T)) / (s.n * cv);
        s.T += dT * h;
        s.n += (qIn - qOut) * h;
        const target = (s.n * R * s.T / P.V - P.b) / (P.rho * G);
        s.dh += (target - s.dh) * (1 - Math.exp(-h / P.tauOil));
        if (s.pumpLeft > 0) s.pumpLeft = Math.max(0, s.pumpLeft - h);
        s.t += h;
        if (s.ventOpen && s.t >= s.closeAt) {
            s.ventOpen = false;
            s.phase = 'closed';
            s.pAtClose = s.n * R * s.T / P.V;
        }
        left -= h;
    }
}

/** has the reading settled (the gas at room temperature, the oil at rest)? */
export const bottleSettled = (s: BottleState, P: BottleParams) =>
    !s.ventOpen && s.pumpLeft <= 0 && Math.abs(s.T - P.tRoom) < 0.05
    && Math.abs(s.dh - (bottlePressure(s, P) - P.b) / (P.rho * G)) < 2e-4;
