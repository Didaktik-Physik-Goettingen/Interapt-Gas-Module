import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GasSim } from './gas-sim';
import { SimGateService } from '../../core/services/sim-gate';
import { stubCanvasContext } from '../../../testing/canvas-stub';
import { SimButtonAction, SimToggleKey } from './sim-presets';

// The component driven as a student would drive it: each gate opens after the actions its hint asks for, not before.
describe('GasSim', () => {
    let fixture: ComponentFixture<GasSim>;

    const create = async (presetId: string) => {
        fixture = TestBed.createComponent(GasSim);
        fixture.componentRef.setInput('presetId', presetId);
        fixture.detectChanges();
        await fixture.whenStable();
        return fixture.componentInstance;
    };
    const checkGate = (c: GasSim) => (c as unknown as { checkGate(): void }).checkGate();
    const gate = () => TestBed.inject(SimGateService);
    const reached = (c: GasSim) => { checkGate(c); return gate().isReached(c.config.id); };
    const run = (c: GasSim, seconds: number, dt = 0.05) => { for (let t = 0; t < seconds; t += dt) c.step(dt); };
    const press = (c: GasSim, action: SimButtonAction) => c.onButton({ kind: 'button', label: '', action });
    const toggle = (c: GasSim, key: SimToggleKey, on: boolean) => c.onToggle(key, { target: { checked: on } } as unknown as Event);
    const readouts = (c: GasSim) => (c as unknown as { readouts(): string[] }).readouts().join(' | ');

    beforeEach(async () => {
        sessionStorage.clear();
        localStorage.clear();
        vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(0);    // the test drives the clock
        await TestBed.configureTestingModule({ imports: [GasSim] }).compileComponents();
    });

    afterEach(() => {
        fixture?.destroy();
        vi.restoreAllMocks();
    });

    it('releases the gate when the canvas can\'t be drawn (never block a student on technology)', async () => {
        vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
        const c = await create('sim-box');
        expect(c.failed()).toBe(true);
        expect(gate().isReached('sim-box')).toBe(true);
    });

    it('sim-box opens after two wall temperatures and two volumes have settled', async () => {
        stubCanvasContext();
        const c = await create('sim-box');
        run(c, 8, 0.5);
        expect(reached(c)).toBe(false);
        c.setValue('wallTemp', 450);
        c.setValue('volume', 1.5);
        run(c, 20, 0.5);
        expect(reached(c)).toBe(true);
        expect(readouts(c)).toMatch(/Druck: \d+ kPa/);
    });

    it('sim-dof: the dumbbells settle at about 3/5 of the start temperature, the atoms keep it', async () => {
        stubCanvasContext();
        const c = await create('sim-dof');
        run(c, 3, 0.5);
        expect(reached(c)).toBe(false);
        const atoms = Number(readouts(c).match(/Temperatur: (\d+) K/)![1]);
        c.onChoice('gas', 'dumbbells');
        run(c, 10, 0.5);
        const dumbbells = Number(readouts(c).match(/Temperatur: (\d+) K/)![1]);
        expect(atoms).toBeGreaterThan(470);
        expect(dumbbells).toBeLessThan(340);
        expect(dumbbells).toBeGreaterThan(260);
        expect(reached(c)).toBe(true);
    });

    it('sim-piston opens after an insulated expansion and a slow one with heat exchange', async () => {
        stubCanvasContext();
        const c = await create('sim-piston');
        press(c, 'expand');
        run(c, 12, 0.5);
        expect(c.message()).toContain('Ausgedehnt');
        expect(reached(c)).toBe(false);
        c.setValue('exchange', 60);
        c.setValue('pistonSpeed', 2);
        press(c, 'expand');
        run(c, 20, 0.5);
        expect(reached(c)).toBe(true);
    });

    it('sim-thermometer records points while heating and opens after 40 K', async () => {
        stubCanvasContext();
        const c = await create('sim-thermometer');
        run(c, 10, 0.5);
        expect(reached(c)).toBe(false);        // nothing recorded before the plate is switched on
        press(c, 'heater');
        run(c, 50, 0.5);
        expect(reached(c)).toBe(true);
        expect(readouts(c)).toMatch(/Manometer: \d+ hPa/);
    });

    it('sim-pulse counts only shots with the valve closed, fired from rest', async () => {
        stubCanvasContext();
        const c = await create('sim-pulse');
        press(c, 'discharge');                  // valve open: doesn't count
        run(c, 25, 0.1);
        for (let shot = 0; shot < 3; shot++) {
            press(c, 'valve');                  // close
            press(c, 'discharge');
            run(c, 3);
            press(c, 'valve');                  // open, to even out
            run(c, 25, 0.1);
        }
        expect(reached(c)).toBe(true);
    });

    it('sim-gas-spring opens once the period is measured at both ends of the slider; isothermal is slower by √κ', async () => {
        stubCanvasContext();
        const c = await create('sim-gas-spring');
        run(c, 3, 0.01);
        const adiabatic = Number(readouts(c).match(/T = ([\d,]+) s/)![1].replace(',', '.'));
        expect(reached(c)).toBe(false);
        c.setValue('exchange', 100);
        run(c, 3, 0.01);
        const isothermal = Number(readouts(c).match(/T = ([\d,]+) s/)![1].replace(',', '.'));
        expect(isothermal / adiabatic).toBeCloseTo(Math.sqrt(1.4), 2);
        expect(reached(c)).toBe(true);
    });

    it('sim-ruechardt opens after a symmetric count of 10 and a run with the slit closed', async () => {
        stubCanvasContext();
        const c = await create('sim-ruechardt');
        run(c, 30);
        press(c, 'count');                      // at 25 %: below the slit, not symmetric
        run(c, 10);
        expect(reached(c)).toBe(false);
        c.setValue('supply', 45);
        run(c, 40);
        press(c, 'count');
        run(c, 10);
        expect(readouts(c)).toMatch(/10 × : [\d,]+ s/);
        toggle(c, 'slitOpen', false);
        run(c, 4);
        expect(reached(c)).toBe(true);
    });

    it('sim-bottle opens after Δh₁ settled, a short opening and Δh₂ settled', async () => {
        stubCanvasContext();
        const c = await create('sim-bottle');
        for (let i = 0; i < 5; i++) { press(c, 'pump'); run(c, 0.2); }
        press(c, 'open');                       // too early: Δh₁ not settled yet
        run(c, 2);
        run(c, 60, 0.2);
        expect(reached(c)).toBe(false);
        for (let i = 0; i < 5; i++) { press(c, 'pump'); run(c, 0.2); }
        run(c, 60, 0.2);
        press(c, 'open');
        run(c, 2);
        run(c, 60, 0.2);
        expect(reached(c)).toBe(true);
        expect(readouts(c)).toMatch(/Δh₂ = [\d,]+ cm/);
    });

    it('sim-opening plots κ for three opening times and opens with one over 2 s', async () => {
        stubCanvasContext();
        const c = await create('sim-opening');
        for (const opening of [0.1, 1, 5]) {
            c.setValue('opening', opening);
            for (let i = 0; i < 5; i++) { press(c, 'pump'); run(c, 0.2); }
            run(c, 60, 0.2);
            press(c, 'open');
            run(c, 8);
            run(c, 60, 0.2);
        }
        const points = (c as unknown as { kappaPoints: [number, number][] }).kappaPoints;
        expect(points.length).toBe(3);
        expect(points[0][1]).toBeGreaterThan(points[2][1]);
        expect(reached(c)).toBe(true);
    });

    it.each(['free-5', 'free-6'])('%s runs every model together without a gate', async id => {
        stubCanvasContext();
        const c = await create(id);
        run(c, 5, 0.1);
        expect(c.config.gate).toBeUndefined();
        expect(readouts(c).length).toBeGreaterThan(0);
    });
});
