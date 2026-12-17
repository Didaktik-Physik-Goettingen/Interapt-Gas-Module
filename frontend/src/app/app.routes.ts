import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { GLOSSARY_TERMS } from './features/glossary/glossary-terms';

// decision and test pages (the pair frame)
import { DecSBasics } from './features/decision_features/dec-s-basics/dec-s-basics';
import { DecExperiment } from './features/decision_features/dec-experiment/dec-experiment';
import { TestSBasics } from './features/test_features/test-s-basics/test-s-basics';

// learning pages: the shared entry (S), Versuch 5 (W), Versuch 6 (K)
import { S1IdealGas } from './features/learning_features/s1-ideal-gas/s1-ideal-gas';
import { S2Energy } from './features/learning_features/s2-energy/s2-energy';
import { W1Setup } from './features/learning_features/w1-setup/w1-setup';
import { W2Thermometer } from './features/learning_features/w2-thermometer/w2-thermometer';
import { W3Heat } from './features/learning_features/w3-heat/w3-heat';
import { W4Measurement } from './features/learning_features/w4-measurement/w4-measurement';
import { K1Setup } from './features/learning_features/k1-setup/k1-setup';
import { K2Ruechardt } from './features/learning_features/k2-ruechardt/k2-ruechardt';
import { K3Clement } from './features/learning_features/k3-clement/k3-clement';
import { K4Measurement } from './features/learning_features/k4-measurement/k4-measurement';

// target pages: one Anleitung per strand
import { TarStrand } from './features/target_features/tar-strand/tar-strand';

// dev: every simulation embed on one page (dev mode only)
import { DevSims } from './features/dev/dev-sims';



export const routes: Routes = [
    { path: '', component: Home, title: 'Ideale Gase' },

    // glossary terms, for direct links; students open them in the overlay (shared/glossary-overlay)
    ...GLOSSARY_TERMS.map(t => ({ path: 'glossary/' + t.slug, component: t.component, title: t.title })),

    { path: 'decision/dec-s-basics',      component: DecSBasics,      title: 'Einstieg: Lernmodul oder Test' },
    { path: 'test/test-s-basics',         component: TestSBasics,     title: 'Test: Grundlagen' },
    { path: 'decision/dec-experiment',    component: DecExperiment,   title: 'Ihr Versuch' },

    { path: 'learning/s1-ideal-gas',      component: S1IdealGas,      title: 'Das ideale Gas' },
    { path: 'learning/s2-energy',         component: S2Energy,        title: 'Wohin geht die Energie?' },

    { path: 'learning/w1-setup',          component: W1Setup,         title: 'Versuchsaufbau 5' },
    { path: 'learning/w2-thermometer',    component: W2Thermometer,   title: 'Teil A: Das Gasthermometer' },
    { path: 'learning/w3-heat',           component: W3Heat,          title: 'Teil B: Wärme aus dem Kondensator' },
    { path: 'learning/w4-measurement',    component: W4Measurement,   title: 'Messstrategie 5' },

    { path: 'learning/k1-setup',          component: K1Setup,         title: 'Versuchsaufbau 6' },
    { path: 'learning/k2-ruechardt',      component: K2Ruechardt,     title: 'Teil A: Rüchardt' },
    { path: 'learning/k3-clement',        component: K3Clement,       title: 'Teil B: Clément-Desormes' },
    { path: 'learning/k4-measurement',    component: K4Measurement,   title: 'Messstrategie 6' },

    { path: 'target/tar-5', component: TarStrand, title: 'Anleitung 5', data: { strand: 'W' } },
    { path: 'target/tar-6', component: TarStrand, title: 'Anleitung 6', data: { strand: 'K' } },

    { path: 'dev/sims', component: DevSims, title: 'Simulationen (Entwicklung)' },
];
