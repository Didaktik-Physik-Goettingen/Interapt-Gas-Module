import {
    AfterViewInit, Component, ElementRef, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID, QueryList, ViewChildren,
    computed, signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SimGateService } from '../../core/services/sim-gate';
import {
    APPARATUS, BottleParams, BottleState, G, GASES, PulseParams, PulseState, R, SpringParams, SpringState, T0_CELSIUS,
    ThermometerState, adiabat, bottleParams, bottlePathVolume, bottlePressure, bottleSettled, capacitorEnergy, changeGas,
    discharge, equilibriumPressure, flushSpring, isotherm, kappaClement, kappaOf, linearRegression, newBottle, newPulse,
    newSpring, newThermometer, openVent, pulseParams, pump, springArea, springFlows, springParams, springPressure,
    springVolume, stepBottle, stepPulse, stepSpring, stepThermometer, thermometerPressure,
} from './gas-model';
import {
    ParticleGas, advance, createGas, energyPerDof, meanRotational, meanTranslational, setPiston, temperature, volume,
} from './particle-gas';
import {
    TimelineSeries, de, drawBottle, drawCylinder, drawEnergy, drawKappa, drawPTheta, drawPV, drawParticles,
    drawThermometer, drawTimeline, drawTube, setupCanvas, GRAPHITE, NAVY,
} from './gas-draw';
import {
    SIM_PRESETS, SimButtonAction, SimChoiceKey, SimControl, SimEmbedConfig, SimHelper, SimProgress, SimShow,
    SimSliderKey, SimToggleKey, SimValues, SimView, emptyProgress,
} from './sim-presets';



/** logical size of each view's canvas; the row scales them together (flex-grow ∝ width) */
const VIEW_SIZE: Record<SimView, [number, number]> = {
    particles: [440, 380], energy: [320, 380], pv: [420, 340], thermometer: [440, 360], ptheta: [440, 340],
    cylinder: [520, 330], tube: [300, 420], ruechardt: [420, 440], bottle: [460, 400], timeline: [460, 280],
    kappa: [420, 300],
};

const VIEW_LABEL: Record<SimView, string> = {
    particles: 'Moleküle in einem Kasten, räumlich dargestellt',
    energy: 'Mittlere Energie pro Freiheitsgrad',
    pv: 'p-V-Diagramm mit dem Zustand des Gases',
    thermometer: 'Gasthermometer im Wasserbad auf der Heizplatte',
    ptheta: 'Druck gegen Temperatur, Messpunkte beim Erwärmen und Abkühlen',
    cylinder: 'Zylinder mit Heizdraht, Kondensator und Wassermanometer',
    tube: 'Gasfeder: Körper im Rohr über dem Gas',
    ruechardt: 'Glaskolben nach Rüchardt mit Schlitz, Regler, Lichtschranke und Zähler',
    bottle: 'Flasche mit Blasebalg, Entlüftungsventil und Ölmanometer',
    timeline: 'Zeitverlauf',
    kappa: 'κ nach Gl. 6.16 gegen die Öffnungszeit',
};

// the particle gas: reduced units, temperature 1 is 300 K, the box 1 L, pressure 100 kPa at the start
const N_PARTICLES = 300;
const KELVIN = 300;
const PARTICLE_SPEED = 1.0;     // reduced time per real second at Zeitraffer 1
const MEAN_SPEED = Math.sqrt(8 / Math.PI);  // v̄ at T = 1

const GAS_LABEL: Record<string, string> = { air: 'Luft', ar: 'Ar', co2: 'CO₂' };
const labGasF = (gas: string) => gas === 'ar' ? GASES.ar.f : gas === 'co2' ? GASES.co2.f : GASES.air.f;



// The module's simulation (design_notes.md, section 4): a canvas simulation in the page, one component for every
// embed, configured by SIM_PRESETS[presetId]. The physics is in particle-gas.ts and gas-model.ts; this component only
// runs the clock, draws and offers the panel.
@Component({
    selector: 'app-gas-sim',
    imports: [],
    templateUrl: './gas-sim.html',
    styleUrl: './gas-sim.css',
    host: { ngSkipHydration: 'true' },
})
export class GasSim implements OnInit, AfterViewInit, OnDestroy {
    @Input({ required: true }) presetId!: string;
    @ViewChildren('canvas') canvasRefs!: QueryList<ElementRef<HTMLCanvasElement>>;

    config!: SimEmbedConfig;
    readonly values = signal<SimValues>(null!);
    readonly show = signal<SimShow>(null!);
    readonly paused = signal(false);
    readonly failed = signal(false);
    readonly message = signal('');
    readonly clock = signal(0);
    readonly readoutList = signal<string[]>([]);

    private isBrowser: boolean;
    private raf = 0;
    private last = 0;
    private lastPanel = 0;
    private progress: SimProgress = emptyProgress();

    // particles
    private gas: ParticleGas | null = null;
    private yaw = -0.55;
    private pitch = 0.32;
    private drag: { x: number; y: number } | null = null;
    private trace: [number, number, number][] = [];
    private smoothT = 1;
    private smoothP = 1;
    private pvTrace: [number, number][] = [];
    private pvStart: [number, number] = [1, 100];
    private expanding = false;
    private settledFor = 0;
    // 5 A
    private thermo: ThermometerState | null = null;
    private heating: [number, number][] = [];
    private cooling: [number, number][] = [];
    private lastRecorded: number | null = null;
    private heaterUsed = false;
    private inset: { x: number; y: number; vx: number; vy: number }[] = [];
    // 5 B
    private pulse: PulseState | null = null;
    private pulseP: PulseParams = pulseParams(5);
    private pulseSeries: [number, number][] = [];
    private pulseTemp: [number, number][] = [];
    private pulseMaxAt: { t: number; y: number } | null = null;
    // 6 A
    private spring: SpringState | null = null;
    private springP: SpringParams = springParams(5);
    private springSeries: [number, number][] = [];
    private springPV: [number, number][] = [];
    private periodsSince = 0;
    private counter: { target: number; start: number | null; count: number; time: number | null; lo: number; hi: number; hits: number } | null = null;
    private slitClosedFor = 0;
    // 6 B
    private bottle: BottleState | null = null;
    private bottleP: BottleParams = bottleParams(5);
    private bottleSeries: [number, number][] = [];
    private bottleTemp: [number, number][] = [];
    private bottlePV: [number, number][] = [];
    private bottleStates: { a: [number, number] | null; b: [number, number] | null; d: [number, number] | null } = { a: null, b: null, d: null };
    private kappaPoints: [number, number][] = [];
    private measured = false;

    readonly sliders = computed(() => this.ofKind('slider'));
    readonly choices = computed(() => this.ofKind('choice'));
    readonly toggles = computed(() => this.ofKind('toggle'));
    readonly switches = computed(() => this.ofKind('switch'));
    readonly buttons = computed(() => this.ofKind('button'));

    private readonly numberFormat = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2, useGrouping: false });

    constructor(
        @Inject(PLATFORM_ID) platformId: Object,
        private zone: NgZone,
        public simGate: SimGateService,
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnInit() {
        const config = SIM_PRESETS[this.presetId];
        if (!config) throw new Error(`Unknown simulation preset: ${this.presetId}`);
        this.config = config;
        this.start();
    }

    ngAfterViewInit() {
        if (!this.isBrowser) return;
        const probe = this.canvasRefs.first?.nativeElement.getContext('2d');
        if (!probe) {
            // no canvas: never block a student on technology
            this.failed.set(true);
            this.simGate.markReached(this.config.id);
            return;
        }
        this.zone.runOutsideAngular(() => {
            this.last = performance.now();
            this.raf = requestAnimationFrame(this.frame);
        });
    }

    ngOnDestroy() {
        if (this.raf) cancelAnimationFrame(this.raf);
    }

    get gateReached(): boolean {
        return this.simGate.isReached(this.config.id);
    }

    private get mode() { return this.config.mode; }
    private has(...modes: SimEmbedConfig['mode'][]) { return modes.includes(this.mode); }

    // ── state ──────────────────────────────────────────────────────────────

    /** the page's start values (also Zurücksetzen) */
    private start() {
        const c = this.config;
        this.values.set({ ...c.values });
        this.show.set({ ...c.show });
        this.message.set('');
        this.paused.set(false);
        this.progress.simTime = 0;
        if (this.has('box', 'dof', 'piston')) this.startParticles();
        if (this.has('thermometer', 'free5')) this.startThermometer();
        if (this.has('pulse', 'free5')) this.startPulse();
        if (this.has('spring', 'ruechardt', 'free6')) this.startSpring();
        if (this.has('bottle', 'opening', 'free6')) this.startBottle();
        this.readoutList.set(this.readouts());
    }

    private startParticles() {
        const v = this.values();
        const diatomic = v.gas === 'dumbbells';
        const seed = Math.floor(Math.random() * 2 ** 31);
        if (this.mode === 'dof') {
            // both gases get the same energy per molecule, all of it in the motion of the centres (500 K worth)
            this.gas = createGas({ n: N_PARTICLES, diatomic, temperature: 500 / KELVIN, rotationStart: 0, seed });
        } else {
            this.gas = createGas({ n: N_PARTICLES, diatomic, temperature: 1, seed });
        }
        const g = this.gas;
        g.pressureWindow = 0.5;
        g.pistonMin = 0.5;
        g.pistonMax = 2;
        g.wallTemperature = this.mode === 'box' ? v.wallTemp / KELVIN : 1;
        g.exchange = this.mode === 'box' ? 0.6 : v.exchange / 100;
        if (this.mode === 'box') setPiston(g, v.volume);
        this.trace = [];
        this.smoothT = temperature(g);
        this.smoothP = g.n * this.smoothT / volume(g);
        this.pvTrace = [];
        this.pvStart = [volume(g), this.pressureKpa(this.smoothP)];
        this.expanding = false;
        this.settledFor = 0;
    }

    private startThermometer() {
        this.thermo = newThermometer();
        this.heating = [];
        this.cooling = [];
        this.lastRecorded = null;
        this.heaterUsed = false;
        this.inset = Array.from({ length: 36 }, () => {
            const a = Math.random() * 2 * Math.PI, r = Math.sqrt(Math.random()) * 0.9, s = Math.random() * 2 * Math.PI;
            return { x: r * Math.cos(a), y: r * Math.sin(a), vx: Math.cos(s), vy: Math.sin(s) };
        });
    }

    private startPulse() {
        this.pulseP = pulseParams(5);
        this.pulse = newPulse(this.pulseP);
        this.pulseSeries = [];
        this.pulseTemp = [];
        this.pulseMaxAt = null;
    }

    private startSpring() {
        const v = this.values();
        const a = APPARATUS.ruechardt;
        if (this.mode === 'spring') {
            this.springP = springParams(5, { exchange: this.exchangeRate(v.exchange) });
            this.spring = newSpring(this.springP, v.amplitude / 1000);
        } else {
            this.springP = springParams(labGasF(v.gas), {
                friction: a.friction, leak: a.leak, slit: a.slit, slitOpen: v.slitOpen, supply: v.supply / 100 * a.supplyMax,
            });
            this.spring = newSpring(this.springP, -0.01);
        }
        this.springSeries = [];
        this.springPV = [];
        this.periodsSince = 0;
        this.counter = null;
        this.slitClosedFor = 0;
    }

    private startBottle() {
        const v = this.values();
        this.bottleP = bottleParams(this.mode === 'free6' ? labGasF(v.gas) : GASES.air.f);
        this.bottle = newBottle(this.bottleP);
        this.bottleSeries = [];
        this.bottleTemp = [];
        this.bottlePV = [];
        this.bottleStates = { a: null, b: null, d: null };
        this.measured = false;
    }

    /** the gas spring's Wärmeaustausch: 0 % adiabatic, 100 % isothermal, logarithmic in between */
    private exchangeRate(percent: number): number {
        return percent <= 0 ? 0 : Math.pow(10, -1 + 4 * percent / 100);
    }

    private pressureKpa(reduced: number) {
        return 100 * reduced / N_PARTICLES;
    }

    // ── the clock ──────────────────────────────────────────────────────────

    private frame = (now: number) => {
        const dt = Math.min(0.1, Math.max(0, (now - this.last) / 1000));
        this.last = now;
        if (!this.paused()) this.step(dt);
        this.draw();
        this.checkGate();
        if (now - this.lastPanel > 250) {
            this.lastPanel = now;
            this.zone.run(() => this.tick());
        }
        this.raf = requestAnimationFrame(this.frame);
    };

    /** advances the simulation by dt seconds of real time */
    step(dt: number) {
        if (this.gas) this.stepParticles(dt);
        if (this.thermo) this.stepThermo(dt);
        if (this.pulse) this.stepPulseModel(dt);
        if (this.spring) this.stepSpringModel(dt);
        if (this.bottle) this.stepBottleModel(dt);
        this.progress.simTime += dt;
    }

    private stepParticles(dt: number) {
        const g = this.gas!, v = this.values();
        const scale = this.mode === 'box' ? 1.5 : v.timeScale;
        const time = dt * PARTICLE_SPEED * scale;
        // sim-box: the piston follows the volume slider
        if (this.mode === 'box') {
            const target = v.volume, gap = target - g.piston;
            g.pistonSpeed = Math.abs(gap) < 1e-3 ? 0 : Math.sign(gap) * Math.min(0.25, Math.abs(gap) / Math.max(time, 1e-6));
            g.pistonMin = Math.min(target, g.piston);
            g.pistonMax = Math.max(target, g.piston);
        }
        const wasExpanding = this.expanding;
        advance(g, time);
        if (this.mode === 'dof') {
            const key = v.gas;
            this.progress.gasTime.set(key, (this.progress.gasTime.get(key) ?? 0) + time);
        }
        // smoothed readouts (a few hundred molecules scatter). The piston's gas is in equilibrium: its temperature from
        // all its energy, E = (f/2) k T, whose split between translation and rotation fluctuates slowly. sim-dof starts
        // out of equilibrium, and the box has single atoms: there the translation is the temperature.
        const k = 1 - Math.exp(-time / 0.8);
        const T = this.mode === 'piston' ? (meanTranslational(g) + meanRotational(g)) / (g.diatomic ? 2.5 : 1.5) : temperature(g);
        this.smoothT += (T - this.smoothT) * k;
        this.smoothP += (g.pressure - this.smoothP) * k;
        // the traced molecule
        if (this.show().trace) {
            this.trace.push([g.x[0], g.y[0], g.z[0]]);
            if (this.trace.length > 160) this.trace.shift();
        }
        if (this.mode === 'piston') {
            const V = volume(g), p = this.pressureKpa(g.n * this.smoothT / V);
            const lastV = this.pvTrace.length ? this.pvTrace[this.pvTrace.length - 1][0] : -1;
            if (Math.abs(V - lastV) > 0.01) this.pvTrace.push([V, p]);
            if (wasExpanding && g.pistonSpeed === 0) {
                this.expanding = false;
                this.progress.expansions.push({ gas: v.gas, exchange: v.exchange, speed: v.pistonSpeed });
                this.zone.run(() => this.message.set(`Ausgedehnt auf das doppelte Volumen: Die Temperatur ist von 300 K auf ${Math.round(this.smoothT * KELVIN)} K gegangen.`));
            }
        }
        if (this.mode === 'box') {
            // settled: the piston at the slider's volume and the gas at the walls' temperature
            const atTarget = Math.abs(g.piston - v.volume) < 0.005;
            const atTemp = Math.abs(this.smoothT - v.wallTemp / KELVIN) < 0.07 * v.wallTemp / KELVIN;   // 300 atoms scatter
            this.settledFor = atTarget && atTemp ? this.settledFor + time : 0;
            if (this.settledFor > 2) {
                this.progress.wallTemps.add(v.wallTemp);
                this.progress.volumes.add(v.volume);
            }
        }
    }

    private stepThermo(dt: number) {
        const s = this.thermo!, v = this.values();
        const time = dt * v.timeScale;
        const a = { ...APPARATUS.thermometer, heatRate: APPARATUS.thermometer.heatRate * v.heatPower / 60 };
        stepThermometer(s, time, a);
        // the bath must not boil: the plate switches itself off at 95 °C
        if (s.heater && s.bath - T0_CELSIUS > 95) {
            s.heater = false;
            this.zone.run(() => this.message.set('Die Heizplatte hat sich bei 95 °C abgeschaltet.'));
        }
        if (s.heater && thermometerPressure(s) >= APPARATUS.thermometer.switchOff && !this.message().startsWith('1180')) {
            this.zone.run(() => this.message.set('1180 hPa erreicht: Im Versuch schalten Sie die Heizplatte jetzt aus.'));
        }
        // a reading every 5 K of the bath thermometer, once the plate has been switched on
        if (this.heaterUsed) {
            const theta = s.bath - T0_CELSIUS;
            const step5 = Math.round(theta / 5) * 5;
            if (this.lastRecorded === null) this.lastRecorded = Math.floor(theta / 5) * 5;
            if (step5 !== this.lastRecorded && Math.abs(theta - step5) < 0.6) {
                const point: [number, number] = [theta, thermometerPressure(s) / 100];
                (step5 > this.lastRecorded ? this.heating : this.cooling).push(point);
                this.lastRecorded = step5;
                const all = [...this.heating, ...this.cooling].map(p => p[0]);
                this.progress.thermoSpan = Math.max(...all) - Math.min(...all);
            }
        }
        // the inset's molecules: speed ∝ √T
        const speed = 0.9 * Math.sqrt(s.gas / T0_CELSIUS) * dt;
        for (const d of this.inset) {
            d.x += d.vx * speed; d.y += d.vy * speed;
            const r = Math.hypot(d.x, d.y);
            if (r > 0.95) {
                const nx = d.x / r, ny = d.y / r, dot = d.vx * nx + d.vy * ny;
                d.vx -= 2 * dot * nx; d.vy -= 2 * dot * ny;
                d.x = nx * 0.95; d.y = ny * 0.95;
            }
        }
    }

    private stepPulseModel(dt: number) {
        const s = this.pulse!;
        stepPulse(s, this.pulseP, dt);
        const last = this.pulseSeries[this.pulseSeries.length - 1];
        if (!last || s.t - last[0] >= 0.04) {
            this.pulseSeries.push([s.t, s.dh * 1000]);
            this.pulseTemp.push([s.t, s.T - this.pulseP.tRoom]);
            if (this.pulseSeries.length > 1200) { this.pulseSeries.shift(); this.pulseTemp.shift(); }
        }
        if (s.shotStart >= 0 && s.dh >= s.shotMax - 1e-9 && s.dh > 1e-4) this.pulseMaxAt = { t: s.t, y: s.dh * 1000 };
    }

    private stepSpringModel(dt: number) {
        const s = this.spring!, P = this.springP, v = this.values();
        const before = s.periods.length + (s.periods.length >= 200 ? s.t : 0);
        const hitsBefore = s.hits;
        if (this.has('ruechardt', 'free6')) flushSpring(s, dt, v.ventOpen);
        // the vent bypasses the slit while it is open
        const P2 = this.has('free6') && v.ventOpen ? { ...P, leak: P.leak + 2e-9 } : P;
        const periodsBefore = s.periods.length;
        stepSpring(s, P2, dt);
        const newPeriods = s.periods.length >= 200 ? 1 : s.periods.length - periodsBefore;
        void before;
        if (newPeriods > 0) this.periodsSince += newPeriods;
        // the counter: starts at the next upward passage, counts periods
        const c = this.counter;
        if (c) {
            if (newPeriods > 0 || (c.start === null && s.lastUp >= 0)) {
                if (c.start === null) { c.start = s.lastUp; c.count = 0; c.lo = s.x; c.hi = s.x; c.hits = 0; }
                else c.count += newPeriods;
                if (c.count >= c.target && c.time === null) {
                    c.time = s.lastUp - c.start;
                    const amp = c.hi - c.lo;
                    if (c.target >= 10 && c.hits === 0 && amp > 0.004 && Math.abs(c.hi + c.lo) < 0.3 * amp) this.progress.symmetricCount = true;
                }
            }
            if (c.start !== null && c.time === null) {
                c.lo = Math.min(c.lo, s.x); c.hi = Math.max(c.hi, s.x); c.hits += s.hits - hitsBefore;
            }
        }
        if (this.has('ruechardt', 'free6') && !v.slitOpen) {
            this.slitClosedFor += dt;
            if (this.slitClosedFor > 3) this.progress.slitClosedRun = true;
        }
        // the gas spring: a period measured at either end of the Wärmeaustausch slider
        if (this.mode === 'spring' && this.periodsSince >= 3) {
            if (v.exchange === 0) this.progress.periodsAt.add('adiabatic');
            if (v.exchange === 100) this.progress.periodsAt.add('isothermal');
        }
        this.springSeries.push([s.t, s.x * 1000]);
        if (this.springSeries.length > 900) this.springSeries.shift();
        if (this.mode === 'spring') {
            this.springPV.push([springVolume(s, P) * 1e6, springPressure(s, P) / 1000]);
            if (this.springPV.length > 240) this.springPV.shift();
        }
    }

    private stepBottleModel(dt: number) {
        const s = this.bottle!, P = this.bottleP, v = this.values();
        // slow motion while the vent is open, so a short opening can be seen
        const speed = s.ventOpen ? (s.openedFor <= 0.5 ? 0.2 : s.openedFor <= 2 ? 1 : v.timeScale) : v.timeScale;
        const wasOpen = s.ventOpen;
        stepBottle(s, P, dt * speed);
        if (wasOpen && !s.ventOpen) {
            this.bottleStates.b = [bottlePathVolume(s, P) * 1000, bottlePressure(s, P) / 1000];
        }
        const last = this.bottleSeries[this.bottleSeries.length - 1];
        if (!last || s.t - last[0] >= (s.ventOpen ? 0.01 : 0.2)) {
            this.bottleSeries.push([s.t, s.dh * 100]);
            this.bottleTemp.push([s.t, s.T - P.tRoom]);
            if (this.bottleSeries.length > 1500) { this.bottleSeries.shift(); this.bottleTemp.shift(); }
            const point: [number, number] = [bottlePathVolume(s, P) * 1000, bottlePressure(s, P) / 1000];
            const prev = this.bottlePV[this.bottlePV.length - 1];
            if (!prev || Math.abs(prev[0] - point[0]) > 1e-4 || Math.abs(prev[1] - point[1]) > 0.002) this.bottlePV.push(point);
            if (this.bottlePV.length > 2000) this.bottlePV.shift();
        }
        // a measurement is complete when Δh₂ has settled
        if (s.phase === 'closed' && !this.measured && bottleSettled(s, P)) {
            this.measured = true;
            this.bottleStates.d = [bottlePathVolume(s, P) * 1000, bottlePressure(s, P) / 1000];
            if (s.dh1 !== null && s.dh1Settled) {
                this.progress.clementDone = true;
                this.progress.openings.push(s.openedFor);
                this.kappaPoints.push([s.openedFor, kappaClement(s.dh1, s.dh)]);
                this.zone.run(() => this.message.set(`Δh₂ hat sich eingestellt: ${de(s.dh * 100, 1)} cm.`));
            }
        }
    }

    private checkGate() {
        const c = this.config;
        if (!c.gate || this.gateReached) return;
        if (c.gate(this.progress)) this.zone.run(() => this.simGate.markReached(c.id));
    }

    // ── drawing ────────────────────────────────────────────────────────────

    private draw() {
        if (!this.canvasRefs) return;
        const views = this.views;
        this.canvasRefs.forEach((ref, i) => {
            const view = views[i];
            if (!view) return;
            const [W, H] = VIEW_SIZE[view];
            const ctx = setupCanvas(ref.nativeElement, W, H);
            if (ctx) this.drawView(ctx, view, W, H);
        });
    }

    private drawView(ctx: CanvasRenderingContext2D, view: SimView, W: number, H: number) {
        const show = this.show(), v = this.values();
        switch (view) {
            case 'particles': {
                const g = this.gas;
                if (!g) break;
                drawParticles(ctx, W, H, {
                    gas: g, yaw: this.yaw, pitch: this.pitch, extent: this.mode === 'dof' ? 1 : 2, reference: this.smoothT,
                    trace: show.trace ? this.trace : null, traced: 0, rotation: show.rotation, tempColor: show.tempColor,
                    title: g.diatomic ? 'Hanteln (zweiatomig)' : 'Einzelne Atome',
                });
                break;
            }
            case 'energy':
                if (this.gas) drawEnergy(ctx, W, H, { dof: energyPerDof(this.gas), unit: 0.5, title: 'Energie pro Freiheitsgrad' });
                break;
            case 'pv':
                this.drawPVView(ctx, W, H);
                break;
            case 'thermometer': {
                const s = this.thermo;
                if (!s) break;
                drawThermometer(ctx, W, H, {
                    bath: s.bath - T0_CELSIUS, gas: s.gas - T0_CELSIUS, plate: s.plate - T0_CELSIUS, heater: s.heater,
                    pressure: thermometerPressure(s) / 100, showGas: show.gasTemp, inset: show.inset ? this.inset : null,
                    title: 'Gasthermometer',
                });
                break;
            }
            case 'ptheta': {
                const all = [...this.heating, ...this.cooling];
                let fit: { a: number; b: number } | null = null;
                if (show.fit && all.length >= 3) { const r = linearRegression(all); fit = { a: r.a, b: r.b }; }
                drawPTheta(ctx, W, H, { heating: this.heating, cooling: this.cooling, fit, title: 'Druck gegen Temperatur' });
                break;
            }
            case 'cylinder': {
                const s = this.pulse;
                if (!s) break;
                drawCylinder(ctx, W, H, {
                    dh: s.dh * 1000, valveOpen: s.valveOpen, voltage: v.voltage, wire: Math.min(1, s.pending / 0.3),
                    gasWarm: s.T - this.pulseP.tRoom, showGas: show.gasTemp, title: 'Zylinder mit Wassermanometer',
                });
                break;
            }
            case 'tube':
            case 'ruechardt': {
                const s = this.spring, P = this.springP;
                if (!s) break;
                const rue = view === 'ruechardt';
                drawTube(ctx, W, H, {
                    x: s.x, stopLow: P.stopLow, stopHigh: P.stopHigh, slit: rue, slitOpen: v.slitOpen,
                    excess: springPressure(s, P) - P.b, showPressure: show.pressure,
                    flows: show.flows ? springFlows(s, P) : null, counter: rue ? this.counterText() : null,
                    ventOpen: v.ventOpen, gasLabel: rue ? this.springGasLabel() : 'Gas',
                    title: rue ? 'Glaskolben nach Rüchardt' : 'Die Gasfeder',
                });
                break;
            }
            case 'bottle': {
                const s = this.bottle;
                if (!s) break;
                drawBottle(ctx, W, H, {
                    dh: s.dh * 100, ventOpen: s.ventOpen, pumping: s.pumpLeft > 0, gasWarm: s.T - this.bottleP.tRoom,
                    showGas: show.gasTemp, title: 'Flasche nach Clément-Desormes',
                });
                break;
            }
            case 'timeline':
                this.drawTimelineView(ctx, W, H);
                break;
            case 'kappa':
                drawKappa(ctx, W, H, this.kappaPoints, 'κ gegen die Öffnungszeit');
                break;
        }
    }

    private drawPVView(ctx: CanvasRenderingContext2D, W: number, H: number) {
        const show = this.show();
        if (this.mode === 'piston' && this.gas) {
            const [V0, p0] = this.pvStart;
            const kappa = this.gas.diatomic ? 7 / 5 : 5 / 3;
            const V = volume(this.gas), p = this.pressureKpa(this.gas.n * this.smoothT / V);
            drawPV(ctx, W, H, {
                trace: this.pvTrace, point: [V, p], x0: 0.8, x1: 2.1, y0: 0, y1: 120, xLabel: 'V / L', yLabel: 'p / kPa',
                xDigits: 1, yDigits: 0, isotherm: show.isotherm ? isotherm(p0, V0) : null,
                adiabat: show.adiabat ? adiabat(p0, V0, kappa) : null, states: [], title: 'p-V-Diagramm',
            });
            return;
        }
        if (this.mode === 'spring' && this.spring) {
            const P = this.springP, s = this.spring;
            const V0 = P.V * 1e6, p0 = equilibriumPressure(P) / 1000, dV = springArea(P) * 0.011 * 1e6;
            const dp = 1.4 * p0 * dV / V0 * 1.25;
            drawPV(ctx, W, H, {
                trace: this.springPV, point: [springVolume(s, P) * 1e6, springPressure(s, P) / 1000],
                x0: V0 - dV, x1: V0 + dV, y0: p0 - dp, y1: p0 + dp, xLabel: 'V / cm³', yLabel: 'p / kPa', xDigits: 1, yDigits: 2,
                isotherm: show.isotherm ? isotherm(p0, V0) : null, adiabat: show.adiabat ? adiabat(p0, V0, 1.4) : null,
                states: [], title: 'p-V-Diagramm (Ausschnitt)',
            });
            return;
        }
        if (this.bottle) {
            const P = this.bottleP, s = this.bottle;
            const V0 = P.V * 1000, b = P.b / 1000;
            const pMax = Math.max(b + 1.5, ...this.bottlePV.map(p => p[1])) + 0.2;
            const a = this.bottleStates.a ?? (s.nRef !== null ? null : [bottlePathVolume(s, P) * 1000, bottlePressure(s, P) / 1000] as [number, number]);
            const ref = this.bottleStates.a ?? a;
            const kappa = kappaOf(P.f);
            const states: { name: string; V: number; p: number }[] = [];
            if (show.states && this.bottleStates.a) {
                states.push({ name: 'a', V: this.bottleStates.a[0], p: this.bottleStates.a[1] });
                if (this.bottleStates.b) states.push({ name: 'b, c', V: this.bottleStates.b[0], p: this.bottleStates.b[1] });
                if (this.bottleStates.d) states.push({ name: 'd', V: this.bottleStates.d[0], p: this.bottleStates.d[1] });
            }
            drawPV(ctx, W, H, {
                trace: this.bottlePV, point: [bottlePathVolume(s, P) * 1000, bottlePressure(s, P) / 1000],
                x0: V0 - 0.02, x1: V0 + 0.2, y0: b - 0.3, y1: pMax, xLabel: 'V / L', yLabel: 'p / kPa', xDigits: 2, yDigits: 1,
                isotherm: show.isotherm && ref ? isotherm(ref[1], ref[0]) : null,
                adiabat: show.adiabat && ref ? adiabat(ref[1], ref[0], kappa) : null,
                states, title: 'p-V-Diagramm',
            });
        }
    }

    private drawTimelineView(ctx: CanvasRenderingContext2D, W: number, H: number) {
        const show = this.show();
        if (this.pulse && (this.mode === 'pulse' || this.mode === 'free5')) {
            const s = this.pulse;
            const max = Math.max(10, ...this.pulseSeries.map(p => p[1]));
            const marks = show.maxMark && this.pulseMaxAt ? [{ t: this.pulseMaxAt.t, y: this.pulseMaxAt.y, text: `Maximum ${de(this.pulseMaxAt.y, 1)} mm` }] : [];
            drawTimeline(ctx, W, H, {
                series: [{ points: this.pulseSeries, color: GRAPHITE, label: 'Δh' }],
                secondary: show.gasTemp ? { points: this.pulseTemp, color: '', label: 'Gas' } : null,
                t1: s.t, window: 20, yLabel: 'Δh / mm', secondaryLabel: 'Gas − Raum / K', yRange: [Math.min(-2, ...this.pulseSeries.map(p => p[1])), Math.ceil(max / 5) * 5 + 2],
                secondaryRange: [0, Math.max(0.5, ...this.pulseTemp.map(p => p[1])) * 1.1], yDigits: 0, marks, title: 'Zeitverlauf',
            });
            return;
        }
        if (this.spring && this.has('spring', 'ruechardt', 'free6')) {
            const s = this.spring;
            const lim = this.mode === 'spring' ? 12 : 25;
            drawTimeline(ctx, W, H, {
                series: [{ points: this.springSeries, color: GRAPHITE, label: 'x' }], secondary: null, t1: s.t, window: 6,
                yLabel: this.mode === 'spring' ? 'Auslenkung / mm' : 'Höhe über dem Schlitz / mm', secondaryLabel: '',
                yRange: [-lim, lim], secondaryRange: [0, 1], yDigits: 0, marks: [], title: 'Zeitverlauf',
            });
            return;
        }
        if (this.bottle) {
            const s = this.bottle;
            const max = Math.max(5, ...this.bottleSeries.map(p => p[1]));
            const temps = this.bottleTemp.map(p => p[1]);
            const span = Math.max(0.5, ...temps.map(Math.abs));
            drawTimeline(ctx, W, H, {
                series: [{ points: this.bottleSeries, color: GRAPHITE, label: 'Δh' }],
                secondary: show.gasTemp ? { points: this.bottleTemp, color: '', label: 'Gas' } : null,
                t1: s.t, window: 120, yLabel: 'Δh / cm', secondaryLabel: 'Gas − Raum / K', yRange: [-1, Math.ceil(max / 5) * 5],
                secondaryRange: [-span * 1.1, span * 1.1], yDigits: 0, marks: [], title: 'Zeitverlauf',
            });
        }
    }

    private counterText(): string {
        const c = this.counter;
        if (!c) return '– – –';
        if (c.start === null) return `wartet … (${c.target})`;
        if (c.time === null) return `${c.count} / ${c.target}`;
        return `${c.target} × : ${de(c.time, 3)} s`;
    }

    private springGasLabel(): string {
        const s = this.spring;
        if (!s || this.mode !== 'free6') return 'Luft';
        const share = Math.round(s.share * 100);
        return share >= 99 ? GAS_LABEL[this.values().gas] : `${GAS_LABEL[this.values().gas]} ${share} %`;
    }

    // ── the canvas: drag to turn the particle box ──────────────────────────

    onPointerDown(view: SimView, e: PointerEvent) {
        if (view !== 'particles') return;
        this.drag = { x: e.clientX, y: e.clientY };
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    }

    onPointerMove(view: SimView, e: PointerEvent) {
        if (view !== 'particles' || !this.drag) return;
        this.yaw += (e.clientX - this.drag.x) * 0.01;
        this.pitch = Math.max(-1.2, Math.min(1.2, this.pitch + (e.clientY - this.drag.y) * 0.01));
        this.drag = { x: e.clientX, y: e.clientY };
    }

    onPointerUp() {
        this.drag = null;
    }

    // ── the panel ──────────────────────────────────────────────────────────

    get views(): SimView[] {
        return this.config.views;
    }

    /** grow in proportion to the aspect ratio (width / height), so views sharing a row get the same height and line up
     *  at top and bottom (in proportion to the width, views of different shapes stood at different heights, centred:
     *  Messstrategie 5, Carlo, 2026-12-17) */
    canvasFlex(view: SimView): string {
        const [w, h] = VIEW_SIZE[view];
        return `${(100 * w / h).toFixed(1)} 1 0`;
    }

    /** a single view's plate: the canvas at its largest (1.35 × its size, as bound in gas-sim.html), the padding (0.75 rem
     *  each side) and the canvas's border (2 px each side) */
    singlePlateWidth(): number {
        return this.canvasSize(this.views[0])[0] * 1.35 + 2 * 12 + 2 * 2;
    }

    canvasSize(view: SimView): [number, number] {
        return VIEW_SIZE[view];
    }

    viewLabel(view: SimView): string {
        return VIEW_LABEL[view];
    }

    isDraggable(view: SimView): boolean {
        return view === 'particles';
    }

    sliderValue(key: SimSliderKey): number {
        this.clock();
        return this.values()[key];
    }

    /** a log slider runs over 0…1000 internally */
    sliderPosition(c: Extract<SimControl, { kind: 'slider' }>): number {
        const v = this.sliderValue(c.key);
        return c.log ? 1000 * Math.log(v / c.min) / Math.log(c.max / c.min) : v;
    }

    sliderText(c: Extract<SimControl, { kind: 'slider' }>): string {
        const value = this.sliderValue(c.key);
        const text = c.digits !== undefined ? value.toFixed(c.digits).replace('.', ',') : this.numberFormat.format(value);
        return text + (c.unit ? ' ' + c.unit : '');
    }

    onSliderInput(c: Extract<SimControl, { kind: 'slider' }>, event: Event) {
        let value = Number((event.target as HTMLInputElement).value);
        if (c.log) value = Math.round(c.min * Math.pow(c.max / c.min, value / 1000) * 100) / 100;
        this.setValue(c.key, value);
    }

    setValue(key: SimSliderKey, value: number) {
        this.values.update(v => ({ ...v, [key]: value }));
        const v = this.values();
        switch (key) {
            case 'wallTemp':
                if (this.gas) this.gas.wallTemperature = value / KELVIN;
                this.settledFor = 0;
                break;
            case 'volume':
                this.settledFor = 0;
                break;
            case 'exchange':
                if (this.gas) this.gas.exchange = value / 100;
                if (this.mode === 'spring') this.releaseSpring();
                break;
            case 'amplitude':
                if (this.mode === 'spring') this.releaseSpring();
                break;
            case 'supply':
                this.springP = { ...this.springP, supply: value / 100 * APPARATUS.ruechardt.supplyMax };
                break;
            case 'pistonSpeed':
                if (this.gas && this.expanding) this.gas.pistonSpeed = v.pistonSpeed / 100 * MEAN_SPEED;
                break;
        }
        this.tick();
    }

    /** the gas spring starts again from the slider's displacement */
    private releaseSpring() {
        const v = this.values();
        this.springP = springParams(5, { exchange: this.exchangeRate(v.exchange) });
        this.spring = newSpring(this.springP, v.amplitude / 1000);
        this.springSeries = [];
        this.springPV = [];
        this.periodsSince = 0;
    }

    choiceValue(key: SimChoiceKey): string | number {
        return this.values()[key];
    }

    onChoice(key: SimChoiceKey, value: string | number) {
        this.values.update(v => ({ ...v, [key]: value }));
        if (key === 'gas') {
            if (this.has('dof', 'piston')) this.startParticles();
            if (this.mode === 'free6' && this.spring) {
                changeGas(this.spring, labGasF(String(value)));
                this.springP = { ...this.springP, f: labGasF(String(value)) };
                this.bottleP = bottleParams(labGasF(String(value)));
                this.startBottleKeepPoints();
                this.message.set(this.values().ventOpen ? 'Gas gewechselt: Der Kolben wird über das offene Entlüftungsventil gespült.' : 'Gas gewechselt. Ohne Spülen über das Entlüftungsventil dauert der Austausch lange.');
            }
        }
        if (key === 'counter') this.counter = null;
        this.tick();
    }

    private startBottleKeepPoints() {
        const points = this.kappaPoints;
        this.startBottle();
        this.kappaPoints = points;
    }

    toggleValue(key: SimToggleKey): boolean {
        return this.values()[key];
    }

    onToggle(key: SimToggleKey, event: Event) {
        const on = (event.target as HTMLInputElement).checked;
        this.values.update(v => ({ ...v, [key]: on }));
        if (key === 'slitOpen') { this.springP = { ...this.springP, slitOpen: on }; this.slitClosedFor = 0; }
        this.tick();
    }

    isOn(helper: SimHelper): boolean {
        return this.show()[helper];
    }

    onSwitch(helper: SimHelper, event: Event) {
        const on = (event.target as HTMLInputElement).checked;
        this.show.update(s => ({ ...s, [helper]: on }));
        if (helper === 'trace') this.trace = [];
    }

    buttonLabel(c: Extract<SimControl, { kind: 'button' }>): string {
        this.clock();
        if (c.action === 'heater') return this.thermo?.heater ? 'Heizplatte aus' : 'Heizplatte an';
        if (c.action === 'valve') return this.pulse?.valveOpen ? 'Ventil schließen' : 'Ventil öffnen';
        return c.label;
    }

    onButton(c: SimControl) {
        if (c.kind !== 'button') return;
        this.act(c.action);
        this.tick();
    }

    private act(action: SimButtonAction) {
        const v = this.values();
        switch (action) {
            case 'expand': {
                const g = this.gas;
                if (!g) return;
                if (g.piston >= g.pistonMax - 1e-6 || this.expanding) this.startParticles();
                const h = this.gas!;
                h.exchange = v.exchange / 100;
                h.pistonSpeed = v.pistonSpeed / 100 * MEAN_SPEED;
                this.pvTrace = [[volume(h), this.pressureKpa(h.n * this.smoothT / volume(h))]];
                this.pvStart = this.pvTrace[0];
                this.expanding = true;
                this.message.set('');
                break;
            }
            case 'heater': {
                const s = this.thermo;
                if (!s) return;
                s.heater = !s.heater;
                this.heaterUsed = true;
                if (!s.heater) this.message.set('');
                break;
            }
            case 'valve': {
                const s = this.pulse;
                if (!s) return;
                s.valveOpen = !s.valveOpen;
                break;
            }
            case 'discharge': {
                const s = this.pulse, P = this.pulseP;
                if (!s) return;
                const fromRest = Math.abs(s.dh) < 5e-4 && Math.abs(s.T - P.tRoom) < 0.05;
                discharge(s, P, v.voltage);
                this.pulseMaxAt = null;
                const dQ = capacitorEnergy(P.C, v.voltage);
                if (s.valveOpen) this.message.set(`Entladen: ΔQ = ${de(dQ, 2)} J. Das Ventil ist offen, der Druck gleicht sich sofort wieder aus.`);
                else if (!fromRest) this.message.set(`Entladen: ΔQ = ${de(dQ, 2)} J. Das Gas war noch nicht im Gleichgewicht: Der Ausschlag beginnt nicht bei null.`);
                else { this.message.set(`Entladen: ΔQ = ${de(dQ, 2)} J.`); this.progress.shots++; }
                break;
            }
            case 'count': {
                this.counter = { target: Number(v.counter), start: null, count: 0, time: null, lo: 0, hi: 0, hits: 0 };
                break;
            }
            case 'pump': {
                const s = this.bottle;
                if (!s || s.ventOpen) return;
                pump(s, this.bottleP);
                this.measured = false;
                this.bottleStates = { a: null, b: null, d: null };
                this.bottlePV = [];
                this.message.set('');
                break;
            }
            case 'open': {
                const s = this.bottle, P = this.bottleP;
                if (!s || s.ventOpen) return;
                if (s.dh < 0.005) { this.message.set('Pumpen Sie zuerst einen Überdruck in die Flasche.'); return; }
                const duration = this.mode === 'bottle' ? 0.1 : v.opening;
                openVent(s, P, duration);
                this.measured = false;
                this.bottleStates = { a: [P.V * 1000, bottlePressure(s, P) / 1000], b: null, d: null };
                this.bottlePV = [[P.V * 1000, bottlePressure(s, P) / 1000]];
                this.message.set(s.dh1Settled
                    ? `Δh₁ = ${de(s.dh * 100, 1)} cm abgelesen, Ventil für ${de(duration, 2)} s geöffnet.`
                    : `Ventil für ${de(duration, 2)} s geöffnet. Achtung: Das Gas hatte noch nicht Zimmertemperatur, Δh₁ war noch nicht eingestellt.`);
                break;
            }
        }
    }

    togglePause() {
        this.paused.set(!this.paused());
        this.tick();
    }

    reset() {
        this.start();
    }

    /** refreshes what the panel shows of the running simulation */
    private tick() {
        this.clock.update(v => v + 1);
        this.readoutList.set(this.readouts());
    }

    /** the panel's text readouts */
    private readouts(): string[] {
        const out: string[] = [];
        const show = this.show(), v = this.values();
        if (this.gas) {
            const g = this.gas;
            if (this.mode === 'box') out.push(`Druck: ${Math.round(this.pressureKpa(this.smoothP))} kPa`);
            out.push(`Temperatur: ${Math.round(this.smoothT * KELVIN)} K`);
            if (this.mode !== 'dof') out.push(`Volumen: ${de(volume(g), 2)} L`);
        }
        if (this.thermo) {
            const s = this.thermo;
            out.push(`Thermometer: ${de(s.bath - T0_CELSIUS, 1)} °C`, `Manometer: ${Math.round(thermometerPressure(s) / 100)} hPa`);
            if (show.gasTemp) out.push(`Gas: ${de(s.gas - T0_CELSIUS, 1)} °C`);
            if (this.mode === 'free5') out.push(`Zeit: ${Math.floor(s.t / 60)} min`);
        }
        if (this.pulse) {
            const s = this.pulse;
            out.push(`ΔQ = ½CU² = ${de(capacitorEnergy(this.pulseP.C, v.voltage), 2)} J`, `Δh = ${de(s.dh * 1000, 1)} mm`);
            if (show.maxMark && s.shotStart >= 0) out.push(`Maximum: ${de(s.shotMax * 1000, 1)} mm`);
        }
        if (this.spring) {
            const s = this.spring;
            const recent = s.periods.slice(-3);
            if (this.mode === 'spring') {
                out.push(this.periodsSince >= 3 && recent.length === 3
                    ? `Schwingungsdauer T = ${de(recent.reduce((a, b) => a + b, 0) / 3, 3)} s`
                    : 'Schwingungsdauer T = …');
            } else {
                out.push(`Zähler: ${this.counterText()}`);
                if (show.energyPeriod) out.push(`Energie pro Periode: ${de(s.workPerPeriod * 1e6, 2)} µJ`);
                if (this.mode === 'free6') out.push(`Gas im Kolben: ${this.springGasLabel()}`);
            }
        }
        if (this.bottle) {
            const s = this.bottle;
            out.push(`Δh = ${de(s.dh * 100, 1)} cm`);
            if (s.dh1 !== null) out.push(`Δh₁ = ${de(s.dh1 * 100, 1)} cm`);
            if (this.measured && s.phase === 'closed') out.push(`Δh₂ = ${de(s.dh * 100, 1)} cm`);
        }
        return out;
    }

    private ofKind<K extends SimControl['kind']>(kind: K): Extract<SimControl, { kind: K }>[] {
        return this.config.controls.filter((c): c is Extract<SimControl, { kind: K }> => c.kind === kind);
    }
}

// keep the imports the drawing code relies on (tree-shaking aside)
void G; void R; void NAVY; void bottlePressure;
