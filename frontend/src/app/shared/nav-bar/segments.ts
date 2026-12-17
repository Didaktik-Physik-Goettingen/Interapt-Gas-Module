import { Strand } from '../../core/services/strand';

export interface SubpageItem {
    label: string;
    route: string;
    queryParams?: Record<string, string>;
    testId?: string;        // test rows: the id the test page tracks itself under (they open only once finished)
}

export interface SegmentDef {
    id: string;
    label: string;
    number?: number;        // marker of a main chapter
    icon?: string;          // SVG path for the marker, in place of a number
    sub?: boolean;
    entry?: string;         // a decision page that also reaches the segment
    subpages: SubpageItem[];
}

const STOPWATCH = 'M6 .5h4V2H6zM8 3a6.25 6.25 0 1 0 0 12.5A6.25 6.25 0 0 0 8 3zm0 1.6a4.65 4.65 0 1 1 0 9.3 4.65 4.65 0 0 1 0-9.3zM7.25 6h1.5v3.8h-1.5z';
const FORK = 'M7.25 15V9.6L3.2 5.6V8H1.6V2.8h5.2v1.6H4.3l4.5 4.5V15zM9.6 2.8h5.2V8h-1.6V5.6L10.1 8.7 9 7.6l3.2-3.2H9.6z';
const TEST = 'M3 1.5h7.5L13 4v10.5H3zm1.5 1.5v10h7V4.6H9.9V3zM5.5 7h5v1.3h-5zm0 2.6h5v1.3h-5z';
const SIGNPOST = 'M7.25 1h1.5v2H13l2 2.25-2 2.25H8.75V15h-1.5V7.5H3L1 5.25 3 3h4.25z';

const sub = (route: string, labels: string[]) =>
    labels.map((label, i) => ({ label: `(${i + 1}/${labels.length}) - ${label}`, route, queryParams: { page: String(i + 1) } }));

// The shared entry (strand S): the decision page with the test shortcut first, „Ihr Versuch“ last.
export const SHARED_SEGMENTS: SegmentDef[] = [
    { id: 'dec-s-basics', label: 'Einstieg: Lernmodul oder Test', icon: SIGNPOST,
      subpages: [{ label: 'Lernmodul oder Test', route: '/decision/dec-s-basics' }] },
    { id: 's1-ideal-gas', label: 'Das ideale Gas', number: 1,
      subpages: sub('/learning/s1-ideal-gas', ['Druck und Temperatur im Teilchenmodell', 'Die Zustandsgleichung', 'Zustandsänderungen im p-V-Diagramm']) },
    { id: 's2-energy', label: 'Wohin geht die Energie?', number: 2,
      subpages: sub('/learning/s2-energy', ['Innere Energie und Freiheitsgrade', 'Erster Hauptsatz und Wärmekapazitäten', 'Adiabatisch oder isotherm?', 'Freiheitsgrade und κ']) },
    { id: 'test-s-basics', label: 'Test: Grundlagen', icon: TEST,
      subpages: [{ label: 'Test', route: '/test/test-s-basics', testId: 's-basics-test' }] },
    { id: 'dec-experiment', label: 'Ihr Versuch', icon: FORK,
      subpages: [{ label: 'Versuch 5 oder 6', route: '/decision/dec-experiment' }] },
];

// One strand per experiment (W: Versuch 5, K: Versuch 6), numbered on from the shared entry.
export const STRAND_SEGMENTS: Record<Strand, SegmentDef[]> = {
    W: [
        { id: 'w1-setup', label: 'Versuchsaufbau 5', number: 3,
          subpages: sub('/learning/w1-setup', ['Einführung', 'Komponenten']) },
        { id: 'w2-thermometer', label: 'Teil A: Das Gasthermometer', number: 4,
          subpages: sub('/learning/w2-thermometer', ['Druck bei konstantem Volumen', 'Der absolute Nullpunkt', 'Erwärmen und Abkühlen']) },
        { id: 'w3-heat', label: 'Teil B: Wärme aus dem Kondensator', number: 5,
          subpages: sub('/learning/w3-heat', ['Die Energie des Kondensators', 'Der Druckstoß', 'Von Δp zu den Freiheitsgraden']) },
        { id: 'w4-measurement', label: 'Messstrategie 5', icon: STOPWATCH,
          subpages: sub('/learning/w4-measurement', ['Ablauf', 'Freie Simulation']) },
    ],
    K: [
        { id: 'k1-setup', label: 'Versuchsaufbau 6', number: 3,
          subpages: sub('/learning/k1-setup', ['Einführung', 'Komponenten']) },
        { id: 'k2-ruechardt', label: 'Teil A: Rüchardt', number: 4,
          subpages: sub('/learning/k2-ruechardt', ['Die Gasfeder', 'Schwingungsdauer und κ', 'Selbststeuerung und Gaswechsel']) },
        { id: 'k3-clement', label: 'Teil B: Clément-Desormes', number: 5,
          subpages: sub('/learning/k3-clement', ['Pumpen, Warten, Ablesen', 'Kurz öffnen', 'Der Weg im p-V-Diagramm', 'Längere Öffnungszeiten']) },
        { id: 'k4-measurement', label: 'Messstrategie 6', icon: STOPWATCH,
          subpages: sub('/learning/k4-measurement', ['Ablauf', 'Freie Simulation']) },
    ],
};

export const STRAND_NAMES: Record<Strand, string> = {
    W: 'Versuch 5: Spezifische Wärme der Luft und Gasthermometer',
    K: 'Versuch 6: Der Adiabatenexponent',
};

export const STRAND_TARGET_LABEL: Record<Strand, string> = { W: 'Anleitung 5', K: 'Anleitung 6' };

// Off the line: the plan's optional virtual runs (w5-virtual-run, k5-virtual-run) would go here, shown only while
// open or in dev mode. Not built yet (design_notes.md, section 8); the nav's „Optional“ group stays empty until then.
export const OPTIONAL_SEGMENTS: Record<Strand, SegmentDef[]> = { W: [], K: [] };

/** the strand a route belongs to, or null (shared pages, the start page) */
export function strandOfUrl(url: string): Strand | null {
    const path = url.split('?')[0];
    if (/^\/learning\/w\d/.test(path) || path === '/target/tar-5') return 'W';
    if (/^\/learning\/k\d/.test(path) || path === '/target/tar-6') return 'K';
    return null;
}
