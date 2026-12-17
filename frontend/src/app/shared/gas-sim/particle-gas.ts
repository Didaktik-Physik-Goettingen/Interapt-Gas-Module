// The molecular gas (design_notes.md, section 4.1): hard spheres in a box simulated in 3D, pure functions and plain
// data, no Angular, no canvas. Reduced units inside: mass 1, k_B = 1, the box's side 1 at the start; the views map
// them to kelvin, pascal and litres (TEMPERATURE_SCALE in gas-sim.ts).
//
// - Collisions of the centres of mass on a cell grid, hard spheres of diameter `sigma`, detected per time step
//   (overlapping and approaching), momentum and energy conserved.
// - Dumbbells carry a rotational energy with two degrees of freedom (rotation perpendicular to their axis). At each
//   collision the pair's energy (relative translation and both rotations) is shared out again by the Borgnakke-Larsen
//   model (Borgnakke and Larsen, J. Comput. Phys. 18, 405 (1975)): for hard spheres the relative translational energy
//   takes a Beta(2, 2) fraction of the pair's energy and the rest is split uniformly between the two rotations. That is
//   the equilibrium distribution of collision energies (Gamma(2) for the relative translation weighted by the collision
//   rate, Gamma(1) for each rotation), so equipartition follows from it: nothing imposes the 3 : 2 split.
// - Walls insulate (specular reflection) or conduct heat (diffuse reflection at the wall's temperature, with the
//   probability `exchange`, the "Wärmeaustausch"). The piston is the wall at x = piston, moving with `pistonSpeed`:
//   it reflects the normal velocity as v' = 2u − v, so a receding piston slows the molecules (adiabatic cooling).
// - Readouts: the pressure from the momentum given to the walls, averaged over simulated time (never per frame), the
//   temperature from the mean translational energy, the mean energy per degree of freedom.

export type Rng = () => number;

/** mulberry32: a small seeded generator, so tests are reproducible */
export function seededRng(seed: number): Rng {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export function gaussian(rng: Rng): number {
    let u = 0;
    while (u === 0) u = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng());
}

/** a Beta(2, 2) variate: the middle of three uniform numbers */
function beta22(rng: Rng): number {
    const a = rng(), b = rng(), c = rng();
    return a + b + c - Math.max(a, b, c) - Math.min(a, b, c);
}

export interface ParticleGasOptions {
    n: number;
    diatomic: boolean;
    temperature: number;        // reduced, the start temperature of translation (and rotation, unless rotationStart)
    rotationStart?: number;     // reduced: the rotation's start temperature, if it differs (sim-dof: 0)
    sigma?: number;             // diameter, in box sides
    box?: [number, number, number];
    seed?: number;
}

export interface ParticleGas {
    n: number;
    diatomic: boolean;
    sigma: number;
    // positions and velocities
    x: Float64Array; y: Float64Array; z: Float64Array;
    vx: Float64Array; vy: Float64Array; vz: Float64Array;
    // rotation: energy (2 degrees of freedom), and for drawing only an axis and a rotation axis perpendicular to it
    erot: Float64Array;
    ax: Float64Array; ay: Float64Array; az: Float64Array;
    wx: Float64Array; wy: Float64Array; wz: Float64Array;
    // the box: [0, piston] × [0, ly] × [0, lz]
    piston: number;
    ly: number;
    lz: number;
    pistonSpeed: number;        // u, positive outwards
    pistonMin: number;
    pistonMax: number;
    wallTemperature: number;    // reduced
    exchange: number;           // 0 insulating … 1 full accommodation on every hit
    time: number;
    // the pressure: momentum given to the walls since the last window
    impulse: number;
    impulseTime: number;
    pressure: number;           // averaged over the last window of simulated time
    pressureWindow: number;
    collisions: number;
    rng: Rng;
}

const ROTATION_INERTIA = 0.25 * 0.25;   // drawing only: how fast a dumbbell turns for its energy

export function createGas(o: ParticleGasOptions): ParticleGas {
    const rng = seededRng(o.seed ?? 1);
    const n = o.n;
    const [lx, ly, lz] = o.box ?? [1, 1, 1];
    const sigma = o.sigma ?? 0.03;
    const g: ParticleGas = {
        n, diatomic: o.diatomic, sigma,
        x: new Float64Array(n), y: new Float64Array(n), z: new Float64Array(n),
        vx: new Float64Array(n), vy: new Float64Array(n), vz: new Float64Array(n),
        erot: new Float64Array(n),
        ax: new Float64Array(n), ay: new Float64Array(n), az: new Float64Array(n),
        wx: new Float64Array(n), wy: new Float64Array(n), wz: new Float64Array(n),
        piston: lx, ly, lz, pistonSpeed: 0, pistonMin: 0.4 * lx, pistonMax: 2.5 * lx,
        wallTemperature: o.temperature, exchange: 0, time: 0,
        impulse: 0, impulseTime: 0, pressure: 0, pressureWindow: 2,
        collisions: 0, rng,
    };
    const s = Math.sqrt(o.temperature);
    for (let i = 0; i < n; i++) {
        // no overlaps at the start (a few tries, the gas is dilute)
        for (let tries = 0; tries < 50; tries++) {
            g.x[i] = rng() * lx;
            g.y[i] = rng() * ly;
            g.z[i] = rng() * lz;
            let free = true;
            for (let j = 0; j < i && free; j++) {
                const dx = g.x[i] - g.x[j], dy = g.y[i] - g.y[j], dz = g.z[i] - g.z[j];
                if (dx * dx + dy * dy + dz * dz < sigma * sigma) free = false;
            }
            if (free) break;
        }
        g.vx[i] = s * gaussian(rng);
        g.vy[i] = s * gaussian(rng);
        g.vz[i] = s * gaussian(rng);
        if (o.diatomic) {
            const tr = o.rotationStart ?? o.temperature;
            g.erot[i] = tr > 0 ? -tr * Math.log(1 - rng()) : 0;     // two degrees of freedom: exponential
            randomAxes(g, i);
        }
    }
    // exactly the start temperature and no net momentum: a few hundred samples would scatter by several per cent
    let px = 0, py = 0, pz = 0;
    for (let i = 0; i < n; i++) { px += g.vx[i]; py += g.vy[i]; pz += g.vz[i]; }
    for (let i = 0; i < n; i++) { g.vx[i] -= px / n; g.vy[i] -= py / n; g.vz[i] -= pz / n; }
    const scale = Math.sqrt(1.5 * o.temperature / meanTranslational(g));
    for (let i = 0; i < n; i++) { g.vx[i] *= scale; g.vy[i] *= scale; g.vz[i] *= scale; }
    const tr = o.rotationStart ?? o.temperature;
    if (o.diatomic && tr > 0) {
        const r = tr / meanRotational(g);
        for (let i = 0; i < n; i++) g.erot[i] *= r;
    }
    g.pressure = idealPressure(g);
    return g;
}

/** a random unit axis for the dumbbell and a random rotation axis perpendicular to it (drawing only) */
function randomAxes(g: ParticleGas, i: number) {
    const rng = g.rng;
    let ax = gaussian(rng), ay = gaussian(rng), az = gaussian(rng);
    let l = Math.hypot(ax, ay, az) || 1;
    ax /= l; ay /= l; az /= l;
    g.ax[i] = ax; g.ay[i] = ay; g.az[i] = az;
    newRotationAxis(g, i);
}

function newRotationAxis(g: ParticleGas, i: number) {
    const rng = g.rng;
    let wx = gaussian(rng), wy = gaussian(rng), wz = gaussian(rng);
    const d = wx * g.ax[i] + wy * g.ay[i] + wz * g.az[i];
    wx -= d * g.ax[i]; wy -= d * g.ay[i]; wz -= d * g.az[i];
    const l = Math.hypot(wx, wy, wz) || 1;
    g.wx[i] = wx / l; g.wy[i] = wy / l; g.wz[i] = wz / l;
}

export function volume(g: ParticleGas): number {
    return g.piston * g.ly * g.lz;
}

export function wallArea(g: ParticleGas): number {
    return 2 * (g.piston * g.ly + g.piston * g.lz + g.ly * g.lz);
}

/** mean translational energy per molecule */
export function meanTranslational(g: ParticleGas): number {
    let e = 0;
    for (let i = 0; i < g.n; i++) e += g.vx[i] ** 2 + g.vy[i] ** 2 + g.vz[i] ** 2;
    return 0.5 * e / g.n;
}

export function meanRotational(g: ParticleGas): number {
    if (!g.diatomic) return 0;
    let e = 0;
    for (let i = 0; i < g.n; i++) e += g.erot[i];
    return e / g.n;
}

/** the temperature from the mean translational energy: ⟨E_tr⟩ = 3/2 k T */
export function temperature(g: ParticleGas): number {
    return (2 / 3) * meanTranslational(g);
}

/** mean energy per degree of freedom: x, y, z of the translation, and the two rotations (each half of E_rot) */
export function energyPerDof(g: ParticleGas): number[] {
    let ex = 0, ey = 0, ez = 0;
    for (let i = 0; i < g.n; i++) { ex += g.vx[i] ** 2; ey += g.vy[i] ** 2; ez += g.vz[i] ** 2; }
    const out = [0.5 * ex / g.n, 0.5 * ey / g.n, 0.5 * ez / g.n];
    if (g.diatomic) {
        const r = meanRotational(g) / 2;
        out.push(r, r);
    }
    return out;
}

export function totalEnergy(g: ParticleGas): number {
    return g.n * (meanTranslational(g) + meanRotational(g));
}

export function idealPressure(g: ParticleGas): number {
    return g.n * temperature(g) / volume(g);
}

export function momentum(g: ParticleGas): [number, number, number] {
    let px = 0, py = 0, pz = 0;
    for (let i = 0; i < g.n; i++) { px += g.vx[i]; py += g.vy[i]; pz += g.vz[i]; }
    return [px, py, pz];
}

/** sets the piston's position, keeping molecules inside (the start of an expansion, a reset) */
export function setPiston(g: ParticleGas, x: number) {
    g.piston = Math.min(g.pistonMax, Math.max(g.pistonMin, x));
    for (let i = 0; i < g.n; i++) if (g.x[i] > g.piston) g.x[i] = g.piston * (1 - 1e-6);
}

// ── the step ────────────────────────────────────────────────────────────────

/** advances the gas by dt (reduced time); keep dt below ~0.1 sigma / v_max */
export function step(g: ParticleGas, dt: number) {
    // the piston moves, within its limits
    if (g.pistonSpeed !== 0) {
        const next = g.piston + g.pistonSpeed * dt;
        if (next <= g.pistonMin || next >= g.pistonMax) {
            g.piston = Math.min(g.pistonMax, Math.max(g.pistonMin, next));
            g.pistonSpeed = 0;
        } else {
            g.piston = next;
        }
    }
    const u = g.pistonSpeed;

    // free flight
    for (let i = 0; i < g.n; i++) {
        g.x[i] += g.vx[i] * dt;
        g.y[i] += g.vy[i] * dt;
        g.z[i] += g.vz[i] * dt;
    }

    // walls: the centres are reflected at the box's faces (the molecules are small against the box; with the
    // excluded volume of the spheres the wall pressure would read a few per cent high)
    let impulse = 0;
    for (let i = 0; i < g.n; i++) {
        if (g.x[i] < 0 && g.vx[i] < 0) { impulse += wallHit(g, i, 0, 1, 0); g.x[i] = -g.x[i]; }
        // the piston at x = piston, moving with u
        if (g.x[i] > g.piston && g.vx[i] > u) { impulse += wallHit(g, i, 0, -1, u); g.x[i] = Math.min(g.x[i], 2 * g.piston - g.x[i]); }
        if (g.y[i] < 0 && g.vy[i] < 0) { impulse += wallHit(g, i, 1, 1, 0); g.y[i] = -g.y[i]; }
        if (g.y[i] > g.ly && g.vy[i] > 0) { impulse += wallHit(g, i, 1, -1, 0); g.y[i] = 2 * g.ly - g.y[i]; }
        if (g.z[i] < 0 && g.vz[i] < 0) { impulse += wallHit(g, i, 2, 1, 0); g.z[i] = -g.z[i]; }
        if (g.z[i] > g.lz && g.vz[i] > 0) { impulse += wallHit(g, i, 2, -1, 0); g.z[i] = 2 * g.lz - g.z[i]; }
    }

    collide(g);

    // dumbbells turn (drawing only): the axis rotates about w with ω = √(2 E_rot / I)
    if (g.diatomic) {
        for (let i = 0; i < g.n; i++) {
            const angle = Math.sqrt(2 * g.erot[i] / ROTATION_INERTIA) * dt;
            if (angle === 0) continue;
            const c = Math.cos(angle), s = Math.sin(angle);
            const ax = g.ax[i], ay = g.ay[i], az = g.az[i];
            const wx = g.wx[i], wy = g.wy[i], wz = g.wz[i];
            // a' = a cos + (w × a) sin   (w ⟂ a)
            const cx = wy * az - wz * ay, cy = wz * ax - wx * az, cz = wx * ay - wy * ax;
            g.ax[i] = ax * c + cx * s; g.ay[i] = ay * c + cy * s; g.az[i] = az * c + cz * s;
        }
    }

    // the pressure: momentum to the walls over a window of simulated time
    g.impulse += impulse;
    g.impulseTime += dt;
    if (g.impulseTime >= g.pressureWindow) {
        g.pressure = g.impulse / (g.impulseTime * wallArea(g));
        g.impulse = 0;
        g.impulseTime = 0;
    }
    g.time += dt;
}

/**
 * A molecule hits a wall whose inward normal points along +axis (sign 1) or −axis (sign −1), moving along its normal
 * with `u` (only the piston moves). Specular in the wall's frame (v' = 2u − v) unless the wall exchanges heat on this
 * hit: then the molecule leaves with the wall's temperature (diffuse, the rotation too). Returns the momentum given
 * to the wall.
 */
function wallHit(g: ParticleGas, i: number, axis: 0 | 1 | 2, sign: 1 | -1, u: number): number {
    const v = axis === 0 ? g.vx : axis === 1 ? g.vy : g.vz;
    const before = v[i];
    if (g.exchange > 0 && g.rng() < g.exchange) {
        const s = Math.sqrt(g.wallTemperature);
        // the normal component of a flux from a wall: Rayleigh distributed, in the wall's frame
        const vn = s * Math.sqrt(-2 * Math.log(1 - g.rng()));
        v[i] = u + sign * vn;
        // the tangential ones Gaussian
        if (axis !== 0) g.vx[i] = s * gaussian(g.rng);
        if (axis !== 1) g.vy[i] = s * gaussian(g.rng);
        if (axis !== 2) g.vz[i] = s * gaussian(g.rng);
        if (g.diatomic) {
            g.erot[i] = -g.wallTemperature * Math.log(1 - g.rng());
            newRotationAxis(g, i);
        }
    } else {
        v[i] = 2 * u - v[i];
    }
    return Math.abs(v[i] - before);
}

// cell grid, rebuilt each step
let cellHead = new Int32Array(0);
let cellNext = new Int32Array(0);

function collide(g: ParticleGas) {
    const sigma = g.sigma, s2 = sigma * sigma;
    const size = Math.max(sigma, 0.08);
    const nx = Math.max(1, Math.ceil(g.piston / size)), ny = Math.max(1, Math.ceil(g.ly / size)), nz = Math.max(1, Math.ceil(g.lz / size));
    const cells = nx * ny * nz;
    if (cellHead.length < cells) cellHead = new Int32Array(cells);
    if (cellNext.length < g.n) cellNext = new Int32Array(g.n);
    cellHead.fill(-1, 0, cells);
    const cellOf = (i: number) => {
        const cx = Math.min(nx - 1, Math.max(0, Math.floor(g.x[i] / size)));
        const cy = Math.min(ny - 1, Math.max(0, Math.floor(g.y[i] / size)));
        const cz = Math.min(nz - 1, Math.max(0, Math.floor(g.z[i] / size)));
        return [cx, cy, cz];
    };
    const cellIndex: number[][] = new Array(g.n);
    for (let i = 0; i < g.n; i++) {
        const c = cellOf(i);
        cellIndex[i] = c;
        const k = (c[0] * ny + c[1]) * nz + c[2];
        cellNext[i] = cellHead[k];
        cellHead[k] = i;
    }
    for (let i = 0; i < g.n; i++) {
        const [cx, cy, cz] = cellIndex[i];
        for (let dx = -1; dx <= 1; dx++) {
            const ex = cx + dx; if (ex < 0 || ex >= nx) continue;
            for (let dy = -1; dy <= 1; dy++) {
                const ey = cy + dy; if (ey < 0 || ey >= ny) continue;
                for (let dz = -1; dz <= 1; dz++) {
                    const ez = cz + dz; if (ez < 0 || ez >= nz) continue;
                    for (let j = cellHead[(ex * ny + ey) * nz + ez]; j !== -1; j = cellNext[j]) {
                        if (j <= i) continue;
                        const rx = g.x[j] - g.x[i], ry = g.y[j] - g.y[i], rz = g.z[j] - g.z[i];
                        const d2 = rx * rx + ry * ry + rz * rz;
                        if (d2 >= s2 || d2 === 0) continue;
                        const gx = g.vx[j] - g.vx[i], gy = g.vy[j] - g.vy[i], gz = g.vz[j] - g.vz[i];
                        const approach = gx * rx + gy * ry + gz * rz;
                        if (approach >= 0) continue;       // already separating
                        binaryCollision(g, i, j, rx, ry, rz, Math.sqrt(d2));
                    }
                }
            }
        }
    }
}

/** the hard-sphere collision of i and j along the line of centres, with Borgnakke-Larsen exchange for dumbbells */
export function binaryCollision(g: ParticleGas, i: number, j: number, rx: number, ry: number, rz: number, d: number) {
    const nx = rx / d, ny = ry / d, nz = rz / d;
    let gx = g.vx[j] - g.vx[i], gy = g.vy[j] - g.vy[i], gz = g.vz[j] - g.vz[i];
    // reflect the relative velocity at the plane perpendicular to the line of centres (elastic hard spheres)
    const gn = gx * nx + gy * ny + gz * nz;
    gx -= 2 * gn * nx; gy -= 2 * gn * ny; gz -= 2 * gn * nz;
    if (g.diatomic) {
        const mu = 0.5;                                     // reduced mass of two equal masses 1
        const g2 = gx * gx + gy * gy + gz * gz;
        const etr = 0.5 * mu * g2;
        const ec = etr + g.erot[i] + g.erot[j];
        const etrNew = ec * beta22(g.rng);
        const erotNew = ec - etrNew;
        const split = g.rng();
        g.erot[i] = erotNew * split;
        g.erot[j] = erotNew * (1 - split);
        const scale = g2 > 0 ? Math.sqrt(etrNew / etr) : 0;
        gx *= scale; gy *= scale; gz *= scale;
        newRotationAxis(g, i);
        newRotationAxis(g, j);
    }
    // the centre of mass keeps its velocity
    const cx = 0.5 * (g.vx[i] + g.vx[j]), cy = 0.5 * (g.vy[i] + g.vy[j]), cz = 0.5 * (g.vz[i] + g.vz[j]);
    g.vx[i] = cx - 0.5 * gx; g.vy[i] = cy - 0.5 * gy; g.vz[i] = cz - 0.5 * gz;
    g.vx[j] = cx + 0.5 * gx; g.vy[j] = cy + 0.5 * gy; g.vz[j] = cz + 0.5 * gz;
    g.collisions++;
}

/** advances by `time` in steps of at most `maxDt` */
export function advance(g: ParticleGas, time: number, maxDt = 0.004) {
    let left = time;
    while (left > 1e-12) {
        const dt = Math.min(maxDt, left);
        step(g, dt);
        left -= dt;
    }
}
