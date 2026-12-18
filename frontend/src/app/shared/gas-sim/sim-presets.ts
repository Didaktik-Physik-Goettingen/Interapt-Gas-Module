// One entry per simulation embed: what it shows, its start values, the controls the page offers and the rule that
// releases its "Weiter" button. The panel rules of precession and diffusion apply (design_notes.md, section 4.3): one
// learning target per embed, helpers off unless needed, at most three controls that change the experiment, parameters
// as sliders, switches only for helpers, Pause always, Zurücksetzen where there is something to reset, a greyed-out
// gate. Recorded exceptions: the gas and the counter are small segmented choices, the slit and the vent are switches,
// and the lab's actions (Heizplatte, Entladen, Ventil, Start, Pumpen, Öffnen, Ausdehnen) are buttons.
// Every preset sets every helper flag explicitly (a test checks it). Values per page: the plan's section 6.3.

/** the canvases an embed can show */
export type SimView =
    | 'particles'   // the molecules in a 3D box, in perspective, rotatable by drag
    | 'energy'      // mean energy per degree of freedom, translation and rotation
    | 'pv'          // the p-V diagram with the state point and its trace
    | 'thermometer' // 5 A: the gas thermometer in its bath on the hot plate
    | 'ptheta'      // 5 A: p against ϑ, points while heating and while cooling
    | 'cylinder'    // 5 B: the cylinder with wire, capacitor, switch, valve and water manometer
    | 'tube'        // 6 A: the gas spring, the body in the tube above the gas
    | 'ruechardt'   // 6 A: Rüchardt's flask with tube, slit, regulator, light barrier and counter
    | 'bottle'      // 6 B: the bottle with bellows, vent and oil manometer
    | 'timeline'    // Zeitverlauf: Δh(t) or x(t), with the gas's temperature as a helper
    | 'kappa';      // 6 B: κ from Gl. 6.16 against the opening time

export type SimMode = 'box' | 'dof' | 'piston' | 'thermometer' | 'pulse' | 'spring' | 'ruechardt' | 'bottle' | 'opening'
    | 'free5' | 'free6';

export const SIM_HELPERS = [
    'trace', 'rotation', 'isotherm', 'adiabat', 'tempColor', 'gasTemp', 'inset', 'fit', 'maxMark', 'pressure', 'flows',
    'energyPeriod', 'states',
] as const;
export type SimHelper = typeof SIM_HELPERS[number];
export type SimShow = Record<SimHelper, boolean>;

export const HIDE_ALL: SimShow = {
    trace: false, rotation: false, isotherm: false, adiabat: false, tempColor: false, gasTemp: false, inset: false,
    fit: false, maxMark: false, pressure: false, flows: false, energyPeriod: false, states: false,
};

export type SimSliderKey = 'wallTemp' | 'volume' | 'timeScale' | 'pistonSpeed' | 'exchange' | 'heatPower' | 'voltage'
    | 'amplitude' | 'supply' | 'opening';

export interface SimValues {
    wallTemp: number;       // K
    volume: number;         // L
    timeScale: number;      // ×
    pistonSpeed: number;    // % of the molecules' mean speed
    exchange: number;       // %: 0 insulating … 100 the walls exchange heat on every hit / the gas spring isothermal
    heatPower: number;      // % of the plate's power
    voltage: number;        // V
    amplitude: number;      // mm
    supply: number;         // % of the regulator
    opening: number;        // s
    gas: 'atoms' | 'dumbbells' | 'air' | 'ar' | 'co2';
    counter: number;        // periods per count
    slitOpen: boolean;
    ventOpen: boolean;      // 6 A: the flask's vent, for flushing
}

export type SimChoiceKey = 'gas' | 'counter';
export type SimToggleKey = 'slitOpen' | 'ventOpen';
export type SimButtonAction = 'expand' | 'heater' | 'discharge' | 'valve' | 'count' | 'pump' | 'open';

// label: HTML (sub/sup only, no MathJax: the panel updates every frame)
export type SimControl =
    | { kind: 'slider'; key: SimSliderKey; label: string; unit: string; min: number; max: number; step: number; digits?: number; log?: boolean }
    | { kind: 'choice'; key: SimChoiceKey; label: string; options: { value: string | number; label: string }[] }
    | { kind: 'toggle'; key: SimToggleKey; label: string }
    | { kind: 'switch'; show: SimHelper; label: string }
    | { kind: 'button'; label: string; action: SimButtonAction };

/** what the gates read; one object per embed, kept while the page is open */
export interface SimProgress {
    simTime: number;                    // s (or reduced time) since the embed opened
    wallTemps: Set<number>;             // sim-box: wall temperatures the gas settled at (rounded)
    volumes: Set<number>;               // sim-box: volumes it settled at
    gasTime: Map<string, number>;       // sim-dof: time run per gas
    expansions: { gas: string; exchange: number; speed: number }[];   // the piston's finished expansions
    thermoSpan: number;                 // K: the span of the bath temperatures read
    shots: number;                      // sim-pulse: shots fired with the valve closed, from rest
    periodsAt: Set<string>;             // sim-gas-spring: 'adiabatic' | 'isothermal' where a period was measured
    symmetricCount: boolean;            // sim-ruechardt: a count of ≥ 10 periods about the slit
    slitClosedRun: boolean;             // … and a run with the slit closed
    clementDone: boolean;               // sim-bottle: Δh₁ settled, one opening, Δh₂ settled
    openings: number[];                 // sim-opening: opening times measured completely
}

export function emptyProgress(): SimProgress {
    return {
        simTime: 0, wallTemps: new Set(), volumes: new Set(), gasTime: new Map(), expansions: [], thermoSpan: 0,
        shots: 0, periodsAt: new Set(), symmetricCount: false, slitClosedRun: false, clementDone: false, openings: [],
    };
}

export interface SimEmbedConfig {
    id: string;
    page: string;               // route + sub-page the embed sits on
    learningTarget: string;     // dev note
    mode: SimMode;
    views: SimView[];
    values: SimValues;
    show: SimShow;
    controls: SimControl[];
    gate?: (p: SimProgress) => boolean;
    gateHint?: string;
    free?: boolean;             // free experimenting: every parameter, no limit on the number of controls, no gate
}

const START: SimValues = {
    wallTemp: 300, volume: 1, timeScale: 1, pistonSpeed: 4, exchange: 0, heatPower: 60, voltage: 300, amplitude: 5,
    supply: 30, opening: 0.1, gas: 'dumbbells', counter: 10, slitOpen: true, ventOpen: false,
};

const PARTICLE_GAS: SimControl = { kind: 'choice', key: 'gas', label: 'Gas', options: [{ value: 'atoms', label: 'Einzelne Atome' }, { value: 'dumbbells', label: 'Hanteln' }] };
const LAB_GAS: SimControl = { kind: 'choice', key: 'gas', label: 'Gas', options: [{ value: 'air', label: 'Luft' }, { value: 'ar', label: 'Ar' }, { value: 'co2', label: 'CO₂' }] };
const COUNTER: SimControl = { kind: 'choice', key: 'counter', label: 'Zähler', options: [1, 10, 20, 50, 100].map(n => ({ value: n, label: String(n) })) };
const PISTON_SPEED: SimControl = { kind: 'slider', key: 'pistonSpeed', label: 'Kolbengeschwindigkeit', unit: '% von v̄', min: 1, max: 10, step: 1 };
const EXCHANGE: SimControl = { kind: 'slider', key: 'exchange', label: 'Wärmeaustausch', unit: '%', min: 0, max: 100, step: 5 };
const ZEITRAFFER_PARTICLES: SimControl = { kind: 'slider', key: 'timeScale', label: 'Zeitraffer', unit: '×', min: 1, max: 5, step: 1 };
const ZEITRAFFER_THERMO: SimControl = { kind: 'slider', key: 'timeScale', label: 'Zeitraffer', unit: '×', min: 10, max: 120, step: 10 };
const ZEITRAFFER_BOTTLE: SimControl = { kind: 'slider', key: 'timeScale', label: 'Zeitraffer', unit: '×', min: 1, max: 10, step: 1 };
const HEAT_POWER: SimControl = { kind: 'slider', key: 'heatPower', label: 'Heizleistung', unit: '%', min: 20, max: 100, step: 10 };
const VOLTAGE: SimControl = { kind: 'slider', key: 'voltage', label: 'Spannung <i>U</i>', unit: 'V', min: 100, max: 500, step: 25 };
const SUPPLY: SimControl = { kind: 'slider', key: 'supply', label: 'Gaszufuhr', unit: '%', min: 0, max: 100, step: 1 };
const OPENING: SimControl = { kind: 'slider', key: 'opening', label: 'Öffnungszeit', unit: 's', min: 0.05, max: 10, step: 0.01, digits: 2, log: true };

const sw = (show: SimHelper, label: string): SimControl => ({ kind: 'switch', show, label });
const btn = (label: string, action: SimButtonAction): SimControl => ({ kind: 'button', label, action });

export const SIM_PRESETS: Record<string, SimEmbedConfig> = {
    'sim-box': {
        id: 'sim-box',
        page: '/learning/s1-ideal-gas?page=1',
        learningTarget: 'Druck aus den Stößen auf die Wände; Temperatur als mittlere Bewegungsenergie: wärmere Wände, schnellere Teilchen, mehr Druck; kleinere Box, mehr Stöße.',
        mode: 'box',
        views: ['particles'],
        values: { ...START, gas: 'atoms', exchange: 100 },
        show: { ...HIDE_ALL },
        controls: [
            { kind: 'slider', key: 'wallTemp', label: 'Wandtemperatur', unit: 'K', min: 150, max: 600, step: 50 },
            { kind: 'slider', key: 'volume', label: 'Volumen', unit: 'L', min: 0.5, max: 2, step: 0.25, digits: 2 },
            sw('trace', 'Teilchen verfolgen'),
        ],
        gate: p => p.wallTemps.size >= 2 && p.volumes.size >= 2,
        gateHint: 'Weiter geht es, sobald Sie zwei Wandtemperaturen und zwei Volumina ausprobiert haben und sich der Druck jeweils eingestellt hat.',
    },
    'sim-dof': {
        id: 'sim-dof',
        page: '/learning/s2-energy?page=1',
        learningTarget: 'Gleichverteilung aus Stößen: Hanteln geben Energie an die Rotation ab, bis sie 2/5 ihrer Energie darin halten; Atome behalten ihre Temperatur.',
        mode: 'dof',
        views: ['particles', 'energy'],
        values: { ...START, gas: 'atoms', timeScale: 2 },
        show: { ...HIDE_ALL },
        controls: [PARTICLE_GAS, ZEITRAFFER_PARTICLES, sw('rotation', 'Rotation hervorheben')],
        gate: p => (p.gasTime.get('atoms') ?? 0) >= 4 && (p.gasTime.get('dumbbells') ?? 0) >= 15,
        gateHint: 'Weiter geht es, sobald Sie beide Gase so lange beobachtet haben, bis sich die Balken nicht mehr ändern.',
    },
    'sim-piston': {
        id: 'sim-piston',
        page: '/learning/s2-energy?page=3',
        learningTarget: 'Adiabatisch oder isotherm: Am zurückweichenden Kolben werden die Teilchen langsamer; mit isolierenden Wänden folgt der Zustand der Adiabate, auch bei langsamem Kolben.',
        mode: 'piston',
        views: ['particles', 'pv'],
        values: { ...START, gas: 'dumbbells', exchange: 0, pistonSpeed: 4, timeScale: 2 },
        show: { ...HIDE_ALL },
        controls: [
            PISTON_SPEED, EXCHANGE, btn('Ausdehnen', 'expand'),
            sw('isotherm', 'Isotherme'), sw('adiabat', 'Adiabate'), sw('tempColor', 'Temperaturfarbe'),
        ],
        gate: p => p.expansions.some(e => e.exchange === 0) && p.expansions.some(e => e.exchange >= 50 && e.speed <= 3),
        gateHint: 'Weiter geht es, sobald Sie einmal mit isolierenden Wänden (Wärmeaustausch 0 %) und einmal langsam mit Wärmeaustausch (mindestens 50 %, Kolben höchstens 3 %) ausgedehnt haben.',
    },
    'sim-piston-f': {
        id: 'sim-piston-f',
        page: '/learning/s2-energy?page=4',
        learningTarget: 'Dieselbe adiabatische Ausdehnung: Atome kühlen stärker ab als Hanteln, weil Hanteln ihre Translation aus der Rotation nachfüllen.',
        mode: 'piston',
        views: ['particles', 'energy', 'pv'],
        values: { ...START, gas: 'atoms', exchange: 0, pistonSpeed: 4, timeScale: 2 },
        show: { ...HIDE_ALL },
        controls: [PARTICLE_GAS, PISTON_SPEED, btn('Ausdehnen', 'expand'), sw('adiabat', 'Adiabate')],
        gate: p => p.expansions.some(e => e.gas === 'atoms') && p.expansions.some(e => e.gas === 'dumbbells'),
        gateHint: 'Weiter geht es, sobald Sie beide Gase einmal ausgedehnt haben.',
    },
    'sim-thermometer': {
        id: 'sim-thermometer',
        page: '/learning/w2-thermometer?page=1',
        learningTarget: 'p ∝ T bei konstantem Volumen; Punkte beim Erwärmen und Abkühlen liegen auseinander, weil das Gas dem Bad hinterherläuft.',
        mode: 'thermometer',
        views: ['thermometer', 'ptheta'],
        values: { ...START, timeScale: 60 },
        show: { ...HIDE_ALL },
        controls: [
            btn('Heizplatte an', 'heater'), HEAT_POWER, ZEITRAFFER_THERMO,
            sw('gasTemp', 'Gastemperatur'), sw('inset', 'Teilchen im Kolben'), sw('fit', 'Ausgleichsgerade'),
        ],
        gate: p => p.thermoSpan >= 40,
        gateHint: 'Weiter geht es, sobald Messpunkte über mindestens 40 K vorliegen.',
    },
    'sim-thermometer-2': {
        id: 'sim-thermometer-2',
        page: '/learning/w2-thermometer?page=3',
        learningTarget: 'Erwärmen und Abkühlen: die Heizkurve liegt unter der Abkühlkurve; schnelleres Heizen vergrößert den Abstand.',
        mode: 'thermometer',
        views: ['thermometer', 'ptheta'],
        values: { ...START, timeScale: 60 },
        show: { ...HIDE_ALL, gasTemp: true },
        controls: [
            btn('Heizplatte an', 'heater'), HEAT_POWER, ZEITRAFFER_THERMO,
            sw('gasTemp', 'Gastemperatur'), sw('fit', 'Ausgleichsgerade'),
        ],
        gate: p => p.thermoSpan >= 40,
        gateHint: 'Weiter geht es, sobald Messpunkte über mindestens 40 K vorliegen.',
    },
    'sim-pulse': {
        id: 'sim-pulse',
        page: '/learning/w3-heat?page=2',
        learningTarget: 'Der Druckstoß: Sprung und Abklingen, abgelesen wird das Maximum; Ventil zu während des Schusses, offen dazwischen.',
        mode: 'pulse',
        views: ['cylinder', 'timeline'],
        values: { ...START, voltage: 300 },
        show: { ...HIDE_ALL },
        controls: [VOLTAGE, btn('Ventil schließen', 'valve'), btn('Entladen', 'discharge'), sw('gasTemp', 'Gastemperatur'), sw('maxMark', 'Maximum markieren')],
        gate: p => p.shots >= 3,
        gateHint: 'Weiter geht es, sobald Sie dreimal bei geschlossenem Ventil aus der Ruhe entladen haben.',
    },
    'sim-gas-spring': {
        id: 'sim-gas-spring',
        page: '/learning/k2-ruechardt?page=1',
        learningTarget: 'Die Gasfeder: adiabatisch ist sie steifer als isotherm, die Schwingungsdauer ist um √κ kürzer.',
        mode: 'spring',
        views: ['tube', 'pv', 'timeline'],
        values: { ...START, gas: 'air', exchange: 0, amplitude: 5 },
        show: { ...HIDE_ALL },
        controls: [EXCHANGE, { kind: 'slider', key: 'amplitude', label: 'Auslenkung', unit: 'mm', min: 2, max: 10, step: 1 }, sw('adiabat', 'Adiabate'), sw('isotherm', 'Isotherme')],
        gate: p => p.periodsAt.has('adiabatic') && p.periodsAt.has('isothermal'),
        gateHint: 'Weiter geht es, sobald die Schwingungsdauer ohne Wärmeaustausch und mit vollem Wärmeaustausch gemessen ist.',
    },
    'sim-ruechardt': {
        id: 'sim-ruechardt',
        page: '/learning/k2-ruechardt?page=3',
        learningTarget: 'Die Selbststeuerung: Zufuhr und Schlitz halten die Schwingung in Gang; die Gaszufuhr so einstellen, dass der Körper symmetrisch um den Schlitz schwingt.',
        mode: 'ruechardt',
        views: ['ruechardt', 'timeline'],
        values: { ...START, gas: 'air', supply: 25, counter: 10 },
        show: { ...HIDE_ALL },
        controls: [
            SUPPLY, { kind: 'toggle', key: 'slitOpen', label: 'Schlitz offen' }, COUNTER, btn('Zähler starten', 'count'),
            sw('pressure', 'Druck unter dem Körper'), sw('flows', 'Gasströme'), sw('energyPeriod', 'Energie pro Periode'),
        ],
        gate: p => p.symmetricCount && p.slitClosedRun,
        gateHint: 'Weiter geht es, sobald Sie eine symmetrische Schwingung über mindestens 10 Perioden gezählt und einmal den Schlitz geschlossen haben.',
    },
    'sim-bottle': {
        id: 'sim-bottle',
        page: '/learning/k3-clement?page=1',
        learningTarget: 'Pumpen, warten, ablesen, kurz öffnen, warten, ablesen; was die Gastemperatur dabei tut; der Weg a → d im p-V-Diagramm.',
        mode: 'bottle',
        views: ['bottle', 'timeline', 'pv'],
        values: { ...START, gas: 'air', opening: 0.1, timeScale: 5 },
        show: { ...HIDE_ALL },
        controls: [btn('Pumpen', 'pump'), btn('Kurz öffnen', 'open'), ZEITRAFFER_BOTTLE, sw('gasTemp', 'Gastemperatur'), sw('states', 'Zustände a–d'), sw('isotherm', 'Isotherme'), sw('adiabat', 'Adiabate')],
        gate: p => p.clementDone,
        gateHint: 'Weiter geht es, sobald Sie Δh₁ nach dem Temperaturausgleich abgelesen, einmal kurz geöffnet und Δh₂ nach dem Ausgleich erreicht haben.',
    },
    'sim-bottle-2': {
        id: 'sim-bottle-2',
        page: '/learning/k3-clement?page=2',
        learningTarget: 'Kurz öffnen: Das Gas kühlt beim Ausströmen ab, nach dem Schließen erwärmt es sich bei konstantem Volumen, Δh steigt auf Δh₂.',
        mode: 'bottle',
        views: ['bottle', 'timeline'],
        values: { ...START, gas: 'air', opening: 0.1, timeScale: 5 },
        show: { ...HIDE_ALL },
        controls: [btn('Pumpen', 'pump'), btn('Kurz öffnen', 'open'), ZEITRAFFER_BOTTLE, sw('gasTemp', 'Gastemperatur')],
        gate: p => p.clementDone,
        gateHint: 'Weiter geht es, sobald Sie einmal gepumpt, nach dem Ausgleich kurz geöffnet und Δh₂ nach dem Ausgleich erreicht haben.',
    },
    'sim-bottle-3': {
        id: 'sim-bottle-3',
        page: '/learning/k3-clement?page=3',
        learningTarget: 'Der Weg im p-V-Diagramm: a → b auf der Adiabate, b und c derselbe Augenblick, c → d auf der Isochore bis zur Isotherme durch a.',
        mode: 'bottle',
        views: ['pv', 'bottle'],
        values: { ...START, gas: 'air', opening: 0.1, timeScale: 5 },
        show: { ...HIDE_ALL },
        controls: [btn('Pumpen', 'pump'), btn('Kurz öffnen', 'open'), ZEITRAFFER_BOTTLE, sw('states', 'Zustände a–d'), sw('isotherm', 'Isotherme'), sw('adiabat', 'Adiabate')],
        gate: p => p.clementDone,
        gateHint: 'Weiter geht es, sobald Sie eine ganze Messung durchlaufen haben: pumpen, ausgleichen, kurz öffnen, ausgleichen.',
    },
    'sim-opening': {
        id: 'sim-opening',
        page: '/learning/k3-clement?page=4',
        learningTarget: 'Längere Öffnungszeiten: Das Gas erwärmt sich schon bei offenem Ventil, Δh₂ wird kleiner, κ aus Gl. 6.16 strebt gegen 1.',
        mode: 'opening',
        views: ['bottle', 'pv', 'kappa'],
        values: { ...START, gas: 'air', opening: 0.1, timeScale: 5 },
        show: { ...HIDE_ALL },
        controls: [OPENING, btn('Pumpen', 'pump'), btn('Öffnen', 'open'), ZEITRAFFER_BOTTLE, sw('gasTemp', 'Gastemperatur'), sw('isotherm', 'Isotherme'), sw('adiabat', 'Adiabate')],
        gate: p => new Set(p.openings.map(t => t.toFixed(2))).size >= 3 && p.openings.some(t => t > 2),
        gateHint: 'Weiter geht es, sobald Sie drei verschiedene Öffnungszeiten vollständig gemessen haben, eine davon länger als 2 s.',
    },
    'free-5': {
        id: 'free-5',
        page: '/learning/w4-measurement?page=2',
        learningTarget: 'Freies Experimentieren mit beiden Aufbauten von Versuch 5.',
        mode: 'free5',
        free: true,
        views: ['thermometer', 'ptheta', 'cylinder', 'timeline'],
        values: { ...START, timeScale: 60 },
        // a free simulation has no helper switches: what helps reading the experiment is always on, the rest is left to
        // the pages that teach it (Carlo, 2026-12-18; Teilchen im Kolben: W2 1, Maximum markieren: W3 2)
        show: { ...HIDE_ALL, gasTemp: true, fit: true },
        controls: [
            btn('Heizplatte an', 'heater'), HEAT_POWER, ZEITRAFFER_THERMO,
            VOLTAGE, btn('Ventil schließen', 'valve'), btn('Entladen', 'discharge'),
        ],
    },
    'free-6': {
        id: 'free-6',
        page: '/learning/k4-measurement?page=2',
        learningTarget: 'Freies Experimentieren mit beiden Aufbauten von Versuch 6, mit den Gasen und der Öffnungszeit.',
        mode: 'free6',
        free: true,
        views: ['ruechardt', 'timeline', 'bottle', 'pv', 'kappa'],
        values: { ...START, gas: 'air', supply: 45, timeScale: 5 },
        // no helper switches (as free-5): the isotherm and the adiabat are what the p-V path is read against, the gas's
        // temperature drives κ's drift with the opening time; the Selbststeuerung's helpers stay on K2 3/3, the states
        // a–d on K3 3/4 (Carlo, 2026-12-18)
        show: { ...HIDE_ALL, gasTemp: true, isotherm: true, adiabat: true },
        controls: [
            LAB_GAS, SUPPLY, { kind: 'toggle', key: 'slitOpen', label: 'Schlitz offen' }, { kind: 'toggle', key: 'ventOpen', label: 'Entlüftungsventil offen' },
            COUNTER, btn('Zähler starten', 'count'),
            OPENING, ZEITRAFFER_BOTTLE, btn('Pumpen', 'pump'), btn('Öffnen', 'open'),
        ],
    },
};

/**
 * controls that change the experiment, for the "at most three" rule: not the helper switches, not the Zeitraffer
 * (it changes how fast time runs, not the experiment) and not the counter with its start button (the lab's measuring
 * instrument, as the stopwatch in inertia)
 */
export function experimentControls(config: SimEmbedConfig): SimControl[] {
    return config.controls.filter(c => c.kind !== 'switch'
        && !(c.kind === 'slider' && c.key === 'timeScale')
        && !(c.kind === 'choice' && c.key === 'counter')
        && !(c.kind === 'button' && c.action === 'count'));
}
