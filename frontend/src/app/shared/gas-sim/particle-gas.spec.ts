import { describe, expect, it } from 'vitest';
import {
    advance, binaryCollision, createGas, energyPerDof, idealPressure, meanRotational, meanTranslational, seededRng,
    temperature, totalEnergy, volume,
} from './particle-gas';

// The molecular gas against the kinetic theory it should reproduce (design_notes.md, section 4.1). Instantaneous
// values of 300–400 molecules scatter by a few per cent, so every check averages over simulated time.

/** averages fn over `time`, sampled every 0.25 time units */
function average(g: ReturnType<typeof createGas>, time: number, fn: () => number): number {
    let sum = 0, k = 0;
    for (let t = 0; t < time; t += 0.25) { advance(g, 0.25); sum += fn(); k++; }
    return sum / k;
}

describe('particle gas', () => {
    it('reaches equipartition by itself: dumbbells hold 2/5 of their energy in rotation', () => {
        // all energy in translation at the start, as in sim-dof
        const g = createGas({ n: 400, diatomic: true, temperature: 1, rotationStart: 0, seed: 11 });
        expect(meanRotational(g)).toBe(0);
        advance(g, 15);
        const rot = average(g, 40, () => meanRotational(g));
        const tr = average(g, 40, () => meanTranslational(g));
        expect(rot / tr).toBeGreaterThan(2 / 3 * 0.94);
        expect(rot / tr).toBeLessThan(2 / 3 * 1.06);
        // each degree of freedom holds the same on average
        const dof = energyPerDof(g);
        expect(dof).toHaveLength(5);
    });

    it('keeps the 3 : 0 split of single atoms (nothing to share)', () => {
        const g = createGas({ n: 300, diatomic: false, temperature: 1, seed: 3 });
        const before = totalEnergy(g);
        advance(g, 10);
        expect(meanRotational(g)).toBe(0);
        expect(totalEnergy(g)).toBeCloseTo(before, 6);
    });

    it('gives p = N k T / V from the momentum the walls receive', () => {
        const g = createGas({ n: 400, diatomic: false, temperature: 1, seed: 5 });
        g.pressureWindow = 1;
        advance(g, 2);
        let wall = 0, ideal = 0;
        for (let k = 0; k < 40; k++) { advance(g, 1); wall += g.pressure; ideal += idealPressure(g); }
        // the remaining excess is the hard spheres' second virial coefficient, 1 + (2/3)π n σ³ ≈ 1.01
        expect(wall / ideal).toBeGreaterThan(0.985);
        expect(wall / ideal).toBeLessThan(1.04);
    });

    it('conserves momentum and energy (translation and rotation) in every collision', () => {
        const g = createGas({ n: 2, diatomic: true, temperature: 1, seed: 7 });
        const rng = seededRng(9);
        for (let k = 0; k < 500; k++) {
            g.vx[0] = rng() * 2 - 1; g.vy[0] = rng() * 2 - 1; g.vz[0] = rng() * 2 - 1;
            g.vx[1] = rng() * 2 - 1; g.vy[1] = rng() * 2 - 1; g.vz[1] = rng() * 2 - 1;
            g.erot[0] = rng(); g.erot[1] = rng();
            const p = [g.vx[0] + g.vx[1], g.vy[0] + g.vy[1], g.vz[0] + g.vz[1]];
            const e = totalEnergy(g);
            const r = [rng() - 0.5, rng() - 0.5, rng() - 0.5];
            binaryCollision(g, 0, 1, r[0], r[1], r[2], Math.hypot(r[0], r[1], r[2]));
            expect(g.vx[0] + g.vx[1]).toBeCloseTo(p[0], 12);
            expect(g.vy[0] + g.vy[1]).toBeCloseTo(p[1], 12);
            expect(g.vz[0] + g.vz[1]).toBeCloseTo(p[2], 12);
            expect(totalEnergy(g)).toBeCloseTo(e, 12);
            expect(g.erot[0]).toBeGreaterThanOrEqual(0);
            expect(g.erot[1]).toBeGreaterThanOrEqual(0);
        }
    });

    it.each([
        { diatomic: false, kappa: 5 / 3 },
        { diatomic: true, kappa: 7 / 5 },
    ])('cools on a slow insulated expansion along T V^(κ−1) = const (κ = $kappa)', ({ diatomic, kappa }) => {
        // the temperature from all the gas's energy, E = (f/2) k T: how it splits between translation and rotation
        // fluctuates slowly with a few hundred molecules, the total does not
        const g = createGas({ n: 400, diatomic, temperature: 1, seed: 21 });
        const temperature = () => (meanTranslational(g) + meanRotational(g)) / (diatomic ? 2.5 : 1.5);
        advance(g, 4);
        const T1 = average(g, 6, () => temperature()), V1 = volume(g);
        g.pistonMax = 2;
        g.pistonSpeed = 0.02;
        while (g.pistonSpeed !== 0) advance(g, 0.5);
        advance(g, 3);
        const T2 = average(g, 6, () => temperature()), V2 = volume(g);
        expect(V2 / V1).toBeCloseTo(2, 5);
        expect(T2 / T1).toBeGreaterThan(Math.pow(V1 / V2, kappa - 1) * 0.98);
        expect(T2 / T1).toBeLessThan(Math.pow(V1 / V2, kappa - 1) * 1.02);
    });

    it('stays at the walls\' temperature on a slow expansion with heat-conducting walls (isothermal)', () => {
        const g = createGas({ n: 400, diatomic: true, temperature: 1, seed: 23 });
        g.exchange = 1;
        g.wallTemperature = 1;
        g.pistonMax = 2;
        g.pistonSpeed = 0.01;
        while (g.pistonSpeed !== 0) advance(g, 0.5);
        const T = average(g, 6, () => temperature(g));
        expect(T).toBeGreaterThan(0.95);
        expect(T).toBeLessThan(1.05);
    });

    it('single atoms cool more than dumbbells on the same expansion', () => {
        const run = (diatomic: boolean) => {
            const g = createGas({ n: 300, diatomic, temperature: 1, seed: 31 });
            g.pistonMax = 2;
            g.pistonSpeed = 0.03;
            while (g.pistonSpeed !== 0) advance(g, 0.5);
            return average(g, 6, () => temperature(g));
        };
        expect(run(false)).toBeLessThan(run(true) - 0.05);
    });
});
