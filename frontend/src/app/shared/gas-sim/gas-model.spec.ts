import { describe, expect, it } from 'vitest';
import {
    APPARATUS, G, GASES, T0_CELSIUS, bottleParams, bottlePressure, capacitorEnergy, discharge, equilibriumPressure,
    fFromPulse, fOfKappa, isotherm, adiabat, kappaClement, kappaOf, kappaRuechardt, linearRegression, manometerArea,
    newBottle, newPulse, newSpring, newThermometer, openVent, periodRuechardt, pulseParams, pump, springParams,
    stepBottle, stepPulse, stepSpring, stepThermometer, thermometerPressure, weightedMean,
} from './gas-model';

// The apparatus models against the script's formulas (the plan's section 6.1, tests).

describe('closed forms', () => {
    it('κ = (f + 2)/f and back; the lab\'s gases', () => {
        expect(kappaOf(3)).toBeCloseTo(5 / 3, 12);
        expect(kappaOf(5)).toBeCloseTo(7 / 5, 12);
        expect(fOfKappa(kappaOf(6.4))).toBeCloseTo(6.4, 12);
        expect(kappaOf(GASES.co2.f)).toBeCloseTo(1.29, 6);
    });

    it('the adiabat is steeper than the isotherm by the factor κ', () => {
        const iso = isotherm(1e5, 1e-3), adi = adiabat(1e5, 1e-3, 1.4), dV = 1e-9;
        const slopeIso = (iso(1e-3 + dV) - iso(1e-3 - dV)) / (2 * dV);
        const slopeAdi = (adi(1e-3 + dV) - adi(1e-3 - dV)) / (2 * dV);
        expect(slopeAdi / slopeIso).toBeCloseTo(1.4, 5);
    });

    it('Gl. 6.6 and Gl. 6.15 are the same, and invert Gl. 6.5', () => {
        const m = 0.01, V = 1e-3, d = 0.01, p = 1.0125e5;
        const T = periodRuechardt(m, V, d, p, 1.4);
        expect(kappaRuechardt(m, V, d, p, T)).toBeCloseTo(1.4, 10);
        const A = Math.PI * d * d / 4;
        expect(4 * Math.PI ** 2 * m * V / (A * A * p * T * T)).toBeCloseTo(1.4, 10);
        expect(T).toBeGreaterThan(0.6);
        expect(T).toBeLessThan(0.75);
    });

    it('the weighted mean favours the precise value', () => {
        const { mean, error } = weightedMean([1.40, 1.30], [0.01, 0.05]);
        expect(mean).toBeGreaterThan(1.39);
        expect(error).toBeLessThan(0.01);
    });
});

describe('gas thermometer', () => {
    it('gives p(ϑ) on a straight line through −273.15 °C when the gas follows the bath', () => {
        const s = newThermometer();
        const slow = { ...APPARATUS.thermometer, tauGas: 1 };
        s.heater = true;
        const points: [number, number][] = [];
        for (let k = 0; k < 1500; k++) {
            stepThermometer(s, 1, slow);
            if (k % 100 === 0) points.push([s.bath - T0_CELSIUS, thermometerPressure(s)]);
        }
        const { a, b } = linearRegression(points);
        expect(-a / b).toBeGreaterThan(-276);
        expect(-a / b).toBeLessThan(-270);
    });

    it('lags behind the bath: colder than the bath while heating, warmer while cooling', () => {
        const s = newThermometer();
        s.heater = true;
        stepThermometer(s, 1200);
        expect(s.gas).toBeLessThan(s.bath - 0.5);
        s.heater = false;
        stepThermometer(s, 3000);
        expect(s.gas).toBeGreaterThan(s.bath + 0.1);
    });
});

describe('capacitor pulse (5 B)', () => {
    const settle = (over: Parameters<typeof pulseParams>[1], U = 400) => {
        const P = pulseParams(5, over);
        const s = newPulse(P);
        s.valveOpen = false;
        discharge(s, P, U);
        for (let k = 0; k < 600; k++) stepPulse(s, P, 0.01);
        return { P, s, dQ: capacitorEnergy(P.C, U) };
    };

    it('with no losses and ΔV = 0 gives Δp = 2ΔQ/(fV)', () => {
        const { P, s, dQ } = settle({ efficiency: 1, tauWall: 1e12, r1: 1e-9 });
        expect(s.dh * P.rho * G / (2 * dQ / (5 * P.V))).toBeCloseTo(1, 3);
    });

    it('with ΔV from the manometer matches Gl. 5.3', () => {
        const { P, s, dQ } = settle({ efficiency: 1, tauWall: 1e12 });
        const dp = s.dh * P.rho * G, dV = manometerArea(P.r1, P.r2) * s.dh;
        expect(fFromPulse(dQ, P.b, P.V, dp, dV)).toBeCloseTo(5, 2);
        // and ΔV matters: neglecting it gives a different f
        expect(Math.abs(2 * dQ / (P.V * dp) - 5)).toBeGreaterThan(0.1);
    });

    it('decays after the jump as the walls take the heat back; the maximum is the reading', () => {
        const P = pulseParams(5);
        const s = newPulse(P);
        s.valveOpen = false;
        discharge(s, P, 500);
        stepPulse(s, P, 1.5);
        const max = s.shotMax;
        stepPulse(s, P, 20);
        expect(max).toBeGreaterThan(0.008);
        expect(s.dh).toBeLessThan(0.1 * max);
    });

    it('is proportional to U²', () => {
        const a = settle({ efficiency: 1, tauWall: 1e12 }, 200).s.dh, b = settle({ efficiency: 1, tauWall: 1e12 }, 400).s.dh;
        expect(b / a).toBeCloseTo(4, 1);
    });
});

describe('gas spring and Rüchardt (6 A)', () => {
    const period = (s: ReturnType<typeof newSpring>) => s.periods.slice(-5).reduce((x, y) => x + y, 0) / 5;

    it('has the period of Gl. 6.5 for small amplitudes when adiabatic', () => {
        const P = springParams(5);
        const s = newSpring(P, 0.003);
        stepSpring(s, P, 8);
        const T65 = periodRuechardt(P.m, P.V, P.d, equilibriumPressure(P), 1.4);
        expect(period(s) / T65).toBeCloseTo(1, 3);
    });

    it('oscillates more slowly by √κ when the gas keeps the wall\'s temperature (isothermal)', () => {
        const Pa = springParams(5), Pi = springParams(5, { exchange: 2000 });
        const a = newSpring(Pa, 0.003), i = newSpring(Pi, 0.003);
        stepSpring(a, Pa, 8);
        stepSpring(i, Pi, 8);
        expect(period(i) / period(a)).toBeCloseTo(Math.sqrt(1.4), 3);
    });

    it('is damped in between, where heat flows back and forth', () => {
        const P = springParams(5, { exchange: 8 });
        const s = newSpring(P, 0.005);
        stepSpring(s, P, 20);
        expect(Math.abs(s.x) + Math.abs(s.v) / 9).toBeLessThan(0.0025);
    });

    const ruechardt = (supply: number) => {
        const A = APPARATUS.ruechardt;
        return springParams(5, { friction: A.friction, leak: A.leak, slit: A.slit, slitOpen: true, supply: supply * A.supplyMax });
    };
    const range = (s: ReturnType<typeof newSpring>, P: ReturnType<typeof springParams>, time: number) => {
        let lo = 1, hi = -1;
        for (let t = 0; t < time; t += 0.01) { stepSpring(s, P, 0.01); lo = Math.min(lo, s.x); hi = Math.max(hi, s.x); }
        return [lo, hi];
    };

    it('keeps oscillating with the gas supply: the amplitude settles (Selbststeuerung)', () => {
        const P = ruechardt(0.45);
        const s = newSpring(P, -0.01);
        stepSpring(s, P, 40);
        const [lo1, hi1] = range(s, P, 5);
        stepSpring(s, P, 20);
        const [lo2, hi2] = range(s, P, 5);
        expect(hi1 - lo1).toBeGreaterThan(0.008);
        expect((hi2 - lo2) / (hi1 - lo1)).toBeCloseTo(1, 1);
        // about symmetric about the slit, and the period is still Gl. 6.5's
        expect(Math.abs(hi2 + lo2)).toBeLessThan(0.004);
        const T65 = periodRuechardt(P.m, P.V, P.d, equilibriumPressure(P), 1.4);
        expect(period(s) / T65).toBeCloseTo(1, 2);
    });

    it('dies out without the supply', () => {
        const P = ruechardt(0);
        const s = newSpring(P, 0.008);
        const [lo1, hi1] = range(s, P, 3);
        stepSpring(s, P, 30);
        const [lo2, hi2] = range(s, P, 3);
        expect(hi2 - lo2).toBeLessThan(0.3 * (hi1 - lo1));
    });

    it('rises above the slit with too much gas, and sits below it with too little', () => {
        const high = ruechardt(1), low = ruechardt(0.25);
        const a = newSpring(high, -0.01), b = newSpring(low, -0.01);
        stepSpring(a, high, 40);
        stepSpring(b, low, 40);
        const [la, ha] = range(a, high, 5), [lb, hb] = range(b, low, 5);
        expect(la + ha).toBeGreaterThan(0.004);
        expect(lb + hb).toBeLessThan(-0.004);
    });
});

describe('Clément-Desormes (6 B)', () => {
    const measure = (opening: number, adiabaticOpening = false) => {
        const P = bottleParams(5);
        const s = newBottle(P);
        for (let i = 0; i < 5; i++) { pump(s, P); stepBottle(s, P, 0.6); }
        stepBottle(s, P, 150);
        const dh1 = s.dh;
        openVent(s, P, opening);
        // no heat exchange while the vent is open: the ideal of the derivation
        stepBottle(s, adiabaticOpening ? { ...P, tauHeat: 1e12 } : P, opening);
        const pClose = bottlePressure(s, P);
        stepBottle(s, P, 150);
        return { dh1, dh2: s.dh, kappa: kappaClement(dh1, s.dh), pClose, P, s };
    };

    it('falls after pumping while the compressed gas cools to the room', () => {
        const P = bottleParams(5);
        const s = newBottle(P);
        for (let i = 0; i < 5; i++) { pump(s, P); stepBottle(s, P, 0.6); }
        stepBottle(s, P, 1);
        const early = s.dh;
        stepBottle(s, P, 120);
        expect(s.dh).toBeLessThan(0.9 * early);
    });

    it('gives κ = Δp₁/(Δp₁ − Δp₂) for an instant opening without heat exchange', () => {
        const { kappa } = measure(0.15, true);
        expect(kappa).toBeGreaterThan(1.4 * 0.99);
        expect(kappa).toBeLessThan(1.4 * 1.01);
    });

    it('gives a κ that falls towards 1 for longer openings', () => {
        const ks = [0.1, 1, 5, 10, 60].map(t => measure(t).kappa);
        for (let i = 1; i < ks.length; i++) expect(ks[i]).toBeLessThan(ks[i - 1]);
        expect(ks[0]).toBeGreaterThan(1.38);
        expect(ks[4]).toBeLessThan(1.1);
    });

    it('leaves the pressure above b after a far too short opening, and κ too large', () => {
        const { pClose, P, kappa } = measure(0.02);
        expect(pClose - P.b).toBeGreaterThan(50);
        expect(kappa).toBeGreaterThan(1.45);
    });
});
