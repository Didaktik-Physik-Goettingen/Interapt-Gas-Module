import * as s1 from '../../features/learning_features/s1-ideal-gas/s1-ideal-gas-content';
import * as s2 from '../../features/learning_features/s2-energy/s2-energy-content';
import * as w1 from '../../features/learning_features/w1-setup/w1-setup-content';
import * as w2 from '../../features/learning_features/w2-thermometer/w2-thermometer-content';
import * as w3 from '../../features/learning_features/w3-heat/w3-heat-content';
import * as w4 from '../../features/learning_features/w4-measurement/w4-measurement-content';
import * as k1 from '../../features/learning_features/k1-setup/k1-setup-content';
import * as k2 from '../../features/learning_features/k2-ruechardt/k2-ruechardt-content';
import * as k3 from '../../features/learning_features/k3-clement/k3-clement-content';
import * as k4 from '../../features/learning_features/k4-measurement/k4-measurement-content';

export type TextStyle = 'normal' | 'lamp' | 'glossary';

// Every learning page's blocks in the template's order: the HTML report and marking read the page's text from here.
// Generated from the templates (tools/make_registry.py); regenerate after changing a template. 'runTable' is a virtual
// run's readings (SummaryData.runTables). Simulations aren't in the report: a text block before them carries their task.
export type ReportBlock =
    | { type: 'text';     html: string; style?: TextStyle }
    | { type: 'image';    src: string; alt: string; caption?: string }
    | { type: 'question'; questionId: string }
    | { type: 'spoiler';  label: string; html: string }
    | { type: 'runTable'; run: string };

export interface PageDefinition {
    route: string;
    page: number;
    title: string;
    subtitle?: string;
    blocks: ReportBlock[];
}

export const PAGE_REGISTRY: PageDefinition[] = [
    {
        route: '/learning/s1-ideal-gas', page: 1,
        title: '[1] Das ideale Gas', subtitle: 'Druck und Temperatur im Teilchenmodell',
        blocks: [
            { type: 'text', html: s1.gasText1a },
            { type: 'text', html: s1.gasText1b },
            { type: 'text', html: s1.gasText1c, style: 'lamp' },
            { type: 'question', questionId: 's1-ideal-gas-1-temperatur-verdoppelt' },
            { type: 'question', questionId: 's1-ideal-gas-2-volumen-halbiert' },
            { type: 'text', html: s1.gasText1d },
        ],
    },
    {
        route: '/learning/s1-ideal-gas', page: 2,
        title: '[1] Das ideale Gas', subtitle: 'Die Zustandsgleichung',
        blocks: [
            { type: 'text', html: s1.gasText2a },
            { type: 'text', html: s1.gasText2b },
            { type: 'question', questionId: 's1-ideal-gas-3-stoffmenge' },
            { type: 'question', questionId: 's1-ideal-gas-4-konstanten' },
            { type: 'text', html: s1.gasText2c, style: 'lamp' },
            { type: 'question', questionId: 's1-ideal-gas-5-temperatur-aus-pv' },
        ],
    },
    {
        route: '/learning/s1-ideal-gas', page: 3,
        title: '[1] Das ideale Gas', subtitle: 'Zustandsänderungen im p-V-Diagramm',
        blocks: [
            { type: 'text', html: s1.gasText3a },
            { type: 'image', src: 'assets/images/s1_ideal_gas/zustandsaenderungen.svg', alt: 'p-V-Diagramm mit einer Isochore (senkrecht), einer Isobare (waagerecht) und einer Isotherme (Hyperbel) durch denselben Zustand', caption: s1.gasText3b },
            { type: 'question', questionId: 's1-ideal-gas-6-isochore' },
            { type: 'text', html: s1.gasText3c },
            { type: 'image', src: 'assets/images/s1_ideal_gas/arbeit.svg', alt: 'Isotherme im p-V-Diagramm; die Fläche unter ihr zwischen V1 und V2 ist schattiert und als Arbeit W bezeichnet', caption: s1.gasText3d },
            { type: 'question', questionId: 's1-ideal-gas-7-arbeit' },
        ],
    },
    {
        route: '/learning/s2-energy', page: 1,
        title: '[2] Wohin geht die Energie?', subtitle: 'Innere Energie und Freiheitsgrade',
        blocks: [
            { type: 'text', html: s2.energyText1a },
            { type: 'question', questionId: 's2-energy-1-erwartung' },
            { type: 'text', html: s2.energyText1b },
            { type: 'text', html: s2.energyText1c },
            { type: 'image', src: 'assets/images/s2_energy/hantel.svg', alt: 'Eine Hantel aus zwei Atomen mit drei Achsen: die Achse durch beide Atome (zählt nicht) und zwei Achsen senkrecht dazu (zählen)', caption: s2.energyText1e },
            { type: 'text', html: s2.energyText1d },
            { type: 'text', html: s2.energyText1f },
            { type: 'question', questionId: 's2-energy-2-argon' },
            { type: 'question', questionId: 's2-energy-3-luft' },
            { type: 'question', questionId: 's2-energy-4-co2-starr' },
        ],
    },
    {
        route: '/learning/s2-energy', page: 2,
        title: '[2] Wohin geht die Energie?', subtitle: 'Erster Hauptsatz und Wärmekapazitäten',
        blocks: [
            { type: 'text', html: s2.energyText2a },
            { type: 'text', html: s2.energyText2b },
            { type: 'question', questionId: 's2-energy-5-waermekapazitaet' },
            { type: 'text', html: s2.energyText2c },
            { type: 'question', questionId: 's2-energy-6-cv-luft' },
        ],
    },
    {
        route: '/learning/s2-energy', page: 3,
        title: '[2] Wohin geht die Energie?', subtitle: 'Adiabatisch oder isotherm?',
        blocks: [
            { type: 'text', html: s2.energyText3a },
            { type: 'question', questionId: 's2-energy-7-erwartung-ausdehnung' },
            { type: 'text', html: s2.energyText3b },
            { type: 'text', html: s2.energyText3c },
            { type: 'text', html: s2.energyText3d, style: 'lamp' },
            { type: 'text', html: s2.energyText3e },
            { type: 'image', src: 'assets/images/s2_energy/isotherme_adiabate.svg', alt: 'p-V-Diagramm: Isotherme und Adiabate durch denselben Startpunkt; die Adiabate fällt steiler', caption: s2.energyText3f },
            { type: 'question', questionId: 's2-energy-8-adiabatisch' },
            { type: 'question', questionId: 's2-energy-9-kompression' },
        ],
    },
    {
        route: '/learning/s2-energy', page: 4,
        title: '[2] Wohin geht die Energie?', subtitle: 'Freiheitsgrade und κ',
        blocks: [
            { type: 'text', html: s2.energyText4a },
            { type: 'text', html: s2.energyText4b },
            { type: 'question', questionId: 's2-energy-10-kappa-gase' },
            { type: 'text', html: s2.energyText4c },
            { type: 'image', src: 'assets/images/s2_energy/h2_cv.svg', alt: 'Molare Wärmekapazität von Wasserstoff gegen die Temperatur, logarithmisch: Stufen bei 3/2, 5/2 und 7/2 R; bei Raumtemperatur 5/2 R', caption: s2.energyText4d },
            { type: 'text', html: s2.energyText4e },
            { type: 'image', src: 'assets/images/s2_energy/co2_schwingungen.svg', alt: 'Die drei Schwingungsformen des CO2: symmetrische und asymmetrische Streckschwingung und die Biegeschwingung', caption: s2.energyText4f },
            { type: 'question', questionId: 's2-energy-11-co2-gemessen' },
        ],
    },
    {
        route: '/learning/w1-setup', page: 1,
        title: '[5-3] Versuchsaufbau 5', subtitle: 'Einführung',
        blocks: [
            { type: 'text', html: w1.setupText1a },
            { type: 'text', html: w1.setupText1b },
            { type: 'text', html: w1.setupText1c, style: 'lamp' },
            { type: 'question', questionId: 'w1-setup-1-konstant' },
        ],
    },
    {
        route: '/learning/w1-setup', page: 2,
        title: '[5-3] Versuchsaufbau 5', subtitle: 'Komponenten',
        blocks: [
            { type: 'text', html: w1.setupText2a },
            { type: 'image', src: 'assets/images/w1_setup/versuch.jpg', alt: 'Foto von Teil B mit beschrifteten Teilen: Gasvolumen mit Heizdraht, U-Schenkel-Wassermanometer mit Beleuchtung, Kondensatoren, Quecksilberschalter, Spannungsregelung', caption: w1.setupText2b },
            { type: 'image', src: 'assets/images/w1_setup/thermometer.svg', alt: 'Skizze des Gasthermometers: Metallkugel im Wasserbad auf der Heizplatte, Rohr zum Manometer, Thermometer und Rührstab im Bad', caption: w1.setupText2c },
            { type: 'text', html: w1.setupText2d },
            { type: 'question', questionId: 'w1-setup-2-aufbau-beschriften' },
            { type: 'image', src: 'assets/images/w1_setup/cylinder.svg', alt: 'Derselbe Aufbau beschriftet: Zylinder mit Luft und Heizdraht, Ventil, Wassermanometer, Kondensator C, Quecksilberschalter, Spannungsquelle', caption: w1.setupText2e },
            { type: 'question', questionId: 'w1-setup-3-wassermanometer' },
        ],
    },
    {
        route: '/learning/w2-thermometer', page: 1,
        title: '[5-4] Teil A: Das Gasthermometer', subtitle: 'Druck bei konstantem Volumen',
        blocks: [
            { type: 'text', html: w2.thermoText1a },
            { type: 'text', html: w2.thermoText1b },
            { type: 'question', questionId: 'w2-thermometer-1-volumen-konstant' },
            { type: 'text', html: w2.thermoText1c },
            { type: 'question', questionId: 'w2-thermometer-2-druck-80' },
        ],
    },
    {
        route: '/learning/w2-thermometer', page: 2,
        title: '[5-4] Teil A: Das Gasthermometer', subtitle: 'Der absolute Nullpunkt',
        blocks: [
            { type: 'text', html: w2.thermoText2a },
            { type: 'text', html: w2.thermoText2b, style: 'lamp' },
            { type: 'image', src: 'assets/images/w2_thermometer/extrapolation.svg', alt: 'Messpunkte p gegen ϑ zwischen 5 und 75 °C, die Ausgleichsgerade nach unten verlängert bis p = 0 bei etwa −274 °C', caption: w2.thermoText2c },
            { type: 'text', html: w2.thermoText2d },
            { type: 'question', questionId: 'w2-thermometer-3-nullstelle' },
            { type: 'question', questionId: 'w2-thermometer-4-extrapolation' },
            { type: 'text', html: w2.thermoText2e },
        ],
    },
    {
        route: '/learning/w2-thermometer', page: 3,
        title: '[5-4] Teil A: Das Gasthermometer', subtitle: 'Erwärmen und Abkühlen',
        blocks: [
            { type: 'text', html: w2.thermoText3a },
            { type: 'text', html: w2.thermoText3b },
            { type: 'question', questionId: 'w2-thermometer-5-welche-hoeher' },
            { type: 'text', html: w2.thermoText3c },
            { type: 'question', questionId: 'w2-thermometer-6-schneller-heizen' },
        ],
    },
    {
        route: '/learning/w3-heat', page: 1,
        title: '[5-5] Teil B: Wärme aus dem Kondensator', subtitle: 'Die Energie des Kondensators',
        blocks: [
            { type: 'text', html: w3.heatText1a },
            { type: 'image', src: 'assets/images/w3_heat/energieweg.svg', alt: 'Der Weg der Energie: Kondensator, Heizdraht, Gas, Wände', caption: w3.heatText1b },
            { type: 'question', questionId: 'w3-heat-1-energie' },
            { type: 'question', questionId: 'w3-heat-2-doppelte-spannung' },
            { type: 'text', html: w3.heatText1c, style: 'lamp' },
        ],
    },
    {
        route: '/learning/w3-heat', page: 2,
        title: '[5-5] Teil B: Wärme aus dem Kondensator', subtitle: 'Der Druckstoß',
        blocks: [
            { type: 'text', html: w3.heatText2a },
            { type: 'question', questionId: 'w3-heat-3-maximum' },
            { type: 'text', html: w3.heatText2b },
            { type: 'question', questionId: 'w3-heat-4-ventil' },
            { type: 'text', html: w3.heatText2c },
            { type: 'text', html: w3.heatText2d },
            { type: 'image', src: 'assets/images/w3_heat/manometer.svg', alt: 'Wassermanometer: weiter Schenkel r2 am Gas, Wasser sinkt um s2; enger Schenkel r1 offen, Wasser steigt um s1; Höhenunterschied Δh', caption: w3.heatText2e },
        ],
    },
    {
        route: '/learning/w3-heat', page: 3,
        title: '[5-5] Teil B: Wärme aus dem Kondensator', subtitle: 'Von Δp zu den Freiheitsgraden',
        blocks: [
            { type: 'text', html: w3.heatText3a },
            { type: 'question', questionId: 'w3-heat-5-erster-hauptsatz' },
            { type: 'text', html: w3.heatText3b },
            { type: 'question', questionId: 'w3-heat-6-differential' },
            { type: 'text', html: w3.heatText3c },
            { type: 'text', html: w3.heatText3d },
            { type: 'question', questionId: 'w3-heat-7-delta-v' },
            { type: 'text', html: w3.heatText3e },
            { type: 'question', questionId: 'w3-heat-8-f-aus-steigung' },
            { type: 'question', questionId: 'w3-heat-9-korrektur' },
        ],
    },
    {
        route: '/learning/w4-measurement', page: 1,
        title: '[5] Messstrategie 5', subtitle: 'Ablauf',
        blocks: [
            { type: 'text', html: w4.measureText1a },
            { type: 'text', html: w4.measureText1b },
            { type: 'text', html: w4.measureText1c, style: 'lamp' },
            { type: 'question', questionId: 'w4-measurement-1-reihenfolge' },
            { type: 'question', questionId: 'w4-measurement-2-viele-spannungen' },
        ],
    },
    {
        route: '/learning/w4-measurement', page: 2,
        title: '[5] Messstrategie 5', subtitle: 'Freie Simulation',
        blocks: [
            { type: 'text', html: w4.measureText2a },
        ],
    },
    {
        route: '/learning/k1-setup', page: 1,
        title: '[6-3] Versuchsaufbau 6', subtitle: 'Einführung',
        blocks: [
            { type: 'text', html: k1.setupText1a },
            { type: 'text', html: k1.setupText1b },
            { type: 'text', html: k1.setupText1c, style: 'lamp' },
            { type: 'question', questionId: 'k1-setup-1-messgroessen' },
        ],
    },
    {
        route: '/learning/k1-setup', page: 2,
        title: '[6-3] Versuchsaufbau 6', subtitle: 'Komponenten',
        blocks: [
            { type: 'text', html: k1.setupText2a },
            { type: 'image', src: 'assets/images/k1_setup/versuch.jpg', alt: 'Foto von Versuch 6 mit beschrifteten Teilen: links Glasbehälter mit Entlüftungsventil, Verschlussventil, Blasebalg und Ölmanometer; rechts Glasrohr mit Schwingkörper, Lichtschranke, Austrittsöffnung, Entlüftungsventil, Gasregulierventil und Gasversorgung; vorne der Zähler', caption: k1.setupText2b },
            { type: 'text', html: k1.setupText2c },
            { type: 'question', questionId: 'k1-setup-2-aufbau-beschriften' },
            { type: 'image', src: 'assets/images/k1_setup/ruechardt.svg', alt: 'Derselbe Aufbau beschriftet: Glaskolben, Glasrohr, Schwingkörper, Schlitz, Lichtschranke, Gasregulierventil, Entlüftungsventil, Zähler', caption: k1.setupText2d },
            { type: 'image', src: 'assets/images/k1_setup/clement.svg', alt: 'Skizze von Teil B: Flasche mit Entlüftungsventil oben, Blasebalg mit Ventil links, Ölmanometer mit Spiegelskala rechts', caption: k1.setupText2e },
            { type: 'question', questionId: 'k1-setup-3-blasebalg' },
        ],
    },
    {
        route: '/learning/k2-ruechardt', page: 1,
        title: '[6-4] Teil A: Rüchardt', subtitle: 'Die Gasfeder',
        blocks: [
            { type: 'text', html: k2.springText1a },
            { type: 'image', src: 'assets/images/k2_ruechardt/gasfeder.svg', alt: 'Ein Körper der Masse m im Rohr mit Querschnitt A; oben der Luftdruck b, unten der Gasdruck p und das Volumen V; die Auslenkung Δx', caption: k2.springText1b },
            { type: 'text', html: k2.springText1c },
            { type: 'question', questionId: 'k2-ruechardt-1-erwartung' },
            { type: 'text', html: k2.springText1d },
            { type: 'text', html: k2.springText1e },
            { type: 'question', questionId: 'k2-ruechardt-2-steifer' },
            { type: 'text', html: k2.springText1f },
            { type: 'text', html: k2.springText1g },
        ],
    },
    {
        route: '/learning/k2-ruechardt', page: 2,
        title: '[6-4] Teil A: Rüchardt', subtitle: 'Schwingungsdauer und κ',
        blocks: [
            { type: 'text', html: k2.springText2a },
            { type: 'question', questionId: 'k2-ruechardt-3-kappa-berechnen' },
            { type: 'text', html: k2.springText2b },
            { type: 'question', questionId: 'k2-ruechardt-4-fehler' },
            { type: 'text', html: k2.springText2c },
            { type: 'question', questionId: 'k2-ruechardt-5-gewichtet' },
            { type: 'text', html: k2.springText2d },
            { type: 'question', questionId: 'k2-ruechardt-6-f-argon' },
        ],
    },
    {
        route: '/learning/k2-ruechardt', page: 3,
        title: '[6-4] Teil A: Rüchardt', subtitle: 'Selbststeuerung und Gaswechsel',
        blocks: [
            { type: 'text', html: k2.springText3a },
            { type: 'question', questionId: 'k2-ruechardt-7-schlitz-zu' },
            { type: 'text', html: k2.springText3b },
            { type: 'text', html: k2.springText3c },
            { type: 'image', src: 'assets/images/k2_ruechardt/selbststeuerung.svg', alt: 'Vier Phasen: 1 der Körper unter dem Schlitz, der Druck steigt; 2 er steigt über die Ruhelage; 3 über dem Schlitz entweicht Gas; 4 er fällt unter den Schlitz', caption: k2.springText3d },
            { type: 'question', questionId: 'k2-ruechardt-8-selbststeuerung' },
            { type: 'text', html: k2.springText3e },
            { type: 'text', html: k2.springText3f },
            { type: 'question', questionId: 'k2-ruechardt-9-gaswechsel' },
        ],
    },
    {
        route: '/learning/k3-clement', page: 1,
        title: '[6-5] Teil B: Clément-Desormes', subtitle: 'Pumpen, Warten, Ablesen',
        blocks: [
            { type: 'text', html: k3.clementText1a },
            { type: 'text', html: k3.clementText1b },
            { type: 'question', questionId: 'k3-clement-1-delta-h-faellt' },
            { type: 'text', html: k3.clementText1c },
            { type: 'image', src: 'assets/images/k3_clement/u_rohr.svg', alt: 'U-Rohr mit Öl vor einer Spiegelskala; links zur Flasche, Spiegel h_l tiefer; rechts offen, Spiegel h_r höher; Δh dazwischen', caption: k3.clementText1d },
            { type: 'question', questionId: 'k3-clement-2-dichte' },
        ],
    },
    {
        route: '/learning/k3-clement', page: 2,
        title: '[6-5] Teil B: Clément-Desormes', subtitle: 'Kurz öffnen',
        blocks: [
            { type: 'text', html: k3.clementText2a },
            { type: 'text', html: k3.clementText2b },
            { type: 'question', questionId: 'k3-clement-3-kaelter' },
            { type: 'question', questionId: 'k3-clement-4-delta-h-steigt' },
            { type: 'text', html: k3.clementText2c },
        ],
    },
    {
        route: '/learning/k3-clement', page: 3,
        title: '[6-5] Teil B: Clément-Desormes', subtitle: 'Der Weg im p-V-Diagramm',
        blocks: [
            { type: 'text', html: k3.clementText3a },
            { type: 'question', questionId: 'k3-clement-5-weg' },
            { type: 'text', html: k3.clementText3b },
            { type: 'text', html: k3.clementText3c },
            { type: 'image', src: 'assets/images/k3_clement/zustaende.svg', alt: 'p-V-Diagramm: Zustand a oben links, adiabatisch hinab zu b, c auf den Luftdruck b, senkrecht hinauf zu d auf der Isotherme durch a', caption: k3.clementText3d },
            { type: 'text', html: k3.clementText3e },
            { type: 'question', questionId: 'k3-clement-6-poisson' },
            { type: 'text', html: k3.clementText3f },
            { type: 'question', questionId: 'k3-clement-7-isochore' },
            { type: 'text', html: k3.clementText3g },
            { type: 'question', questionId: 'k3-clement-8-kappa' },
        ],
    },
    {
        route: '/learning/k3-clement', page: 4,
        title: '[6-5] Teil B: Clément-Desormes', subtitle: 'Längere Öffnungszeiten',
        blocks: [
            { type: 'text', html: k3.clementText4a },
            { type: 'question', questionId: 'k3-clement-9-erwartung' },
            { type: 'text', html: k3.clementText4b },
            { type: 'text', html: k3.clementText4c },
            { type: 'text', html: k3.clementText4d },
            { type: 'question', questionId: 'k3-clement-10-oeffnungszeit' },
        ],
    },
    {
        route: '/learning/k4-measurement', page: 1,
        title: '[6] Messstrategie 6', subtitle: 'Ablauf',
        blocks: [
            { type: 'text', html: k4.measureText1a },
            { type: 'question', questionId: 'k4-measurement-2-gaswechsel' },
            { type: 'text', html: k4.measureText1b },
            { type: 'question', questionId: 'k4-measurement-1-reihenfolge' },
        ],
    },
    {
        route: '/learning/k4-measurement', page: 2,
        title: '[6] Messstrategie 6', subtitle: 'Freie Simulation',
        blocks: [
            { type: 'text', html: k4.measureText2a },
        ],
    },
];

export const PAGE_LOOKUP = new Map<string, PageDefinition>(
    PAGE_REGISTRY.map(p => [`${p.route}:${p.page}`, p])
);
