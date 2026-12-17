import { Type } from '@angular/core';

import { AbsoluteZero } from '../glossary_features/absolute-zero/absolute-zero';
import { Adiabatic } from '../glossary_features/adiabatic/adiabatic';
import { AdiabaticExponent } from '../glossary_features/adiabatic-exponent/adiabatic-exponent';
import { AmountOfSubstance } from '../glossary_features/amount-of-substance/amount-of-substance';
import { CapacitorEnergy } from '../glossary_features/capacitor-energy/capacitor-energy';
import { ClementDesormes } from '../glossary_features/clement-desormes/clement-desormes';
import { DegreeOfFreedom } from '../glossary_features/degree-of-freedom/degree-of-freedom';
import { EffectiveMass } from '../glossary_features/effective-mass/effective-mass';
import { EquationOfState } from '../glossary_features/equation-of-state/equation-of-state';
import { Equipartition } from '../glossary_features/equipartition/equipartition';
import { FirstLaw } from '../glossary_features/first-law/first-law';
import { GasThermometer } from '../glossary_features/gas-thermometer/gas-thermometer';
import { IdealGas } from '../glossary_features/ideal-gas/ideal-gas';
import { InternalEnergy } from '../glossary_features/internal-energy/internal-energy';
import { Isochoric } from '../glossary_features/isochoric/isochoric';
import { Isothermal } from '../glossary_features/isothermal/isothermal';
import { LinearRegression } from '../glossary_features/linear-regression/linear-regression';
import { MolarHeatCapacity } from '../glossary_features/molar-heat-capacity/molar-heat-capacity';
import { PoissonEquation } from '../glossary_features/poisson-equation/poisson-equation';
import { SelfControl } from '../glossary_features/self-control/self-control';
import { UTubeManometer } from '../glossary_features/u-tube-manometer/u-tube-manometer';
import { WeightedMean } from '../glossary_features/weighted-mean/weighted-mean';



// One entry per glossary term: the overlay's list and term view, the term routes (/glossary/<slug>) and the
// links in the content (data-glossary="<slug>") all read this list. A new term goes here and nowhere else.
export interface GlossaryTerm {
    slug: string;
    title: string;
    definition: string;     // the short text on the list's card
    component: Type<unknown>;
}



// in the list's order (alphabetical by title)
export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
    {
        slug: 'absolute-zero',
        title: 'Absoluter Nullpunkt',
        definition: 'Die tiefste mögliche Temperatur, 0 K oder −273,15 °C. Die Gerade p(ϑ) eines idealen Gases bei konstantem Volumen zeigt auf sie.',
        component: AbsoluteZero,
    },
    {
        slug: 'adiabatic-exponent',
        title: 'Adiabatenexponent',
        definition: 'Das Verhältnis der molaren Wärmekapazitäten, κ = c_p/c_V. Er bestimmt, wie steil die Adiabate verläuft, und hängt von der Zahl der Freiheitsgrade ab.',
        component: AdiabaticExponent,
    },
    {
        slug: 'adiabatic',
        title: 'Adiabatische Zustandsänderung',
        definition: 'Eine Zustandsänderung ohne Wärmeaustausch mit der Umgebung. Ein Gas, das sich adiabatisch ausdehnt, kühlt ab; eines, das zusammengedrückt wird, erwärmt sich.',
        component: Adiabatic,
    },
    {
        slug: 'clement-desormes',
        title: 'Clément-Desormes-Verfahren',
        definition: 'Eine Methode, den Adiabatenexponenten aus zwei Überdrücken zu bestimmen: vor und nach einer kurzen adiabatischen Ausdehnung eines Gases in einer Flasche.',
        component: ClementDesormes,
    },
    {
        slug: 'effective-mass',
        title: 'Effektive Masse',
        definition: 'Die Masse, die bei einer Schwingung tatsächlich mitbewegt wird. Beim Versuch nach Rüchardt ist das der Schwingkörper und die Luftsäule im Rohr.',
        component: EffectiveMass,
    },
    {
        slug: 'capacitor-energy',
        title: 'Energie eines Kondensators',
        definition: 'Ein auf die Spannung U geladener Kondensator der Kapazität C speichert die Energie ½CU². Sie wächst mit dem Quadrat der Spannung.',
        component: CapacitorEnergy,
    },
    {
        slug: 'first-law',
        title: 'Erster Hauptsatz',
        definition: 'Die Energiebilanz der Wärmelehre: Zugeführte Wärme erhöht die innere Energie und wird zum Teil als Arbeit abgegeben, dQ = dU + p dV.',
        component: FirstLaw,
    },
    {
        slug: 'degree-of-freedom',
        title: 'Freiheitsgrad',
        definition: 'Eine unabhängige Art, in der ein Molekül Energie aufnehmen kann: Translation in eine Richtung, Rotation um eine Achse, eine Schwingung (doppelt gezählt).',
        component: DegreeOfFreedom,
    },
    {
        slug: 'gas-thermometer',
        title: 'Gasthermometer',
        definition: 'Ein Thermometer, das die Temperatur über den Druck einer festen Gasmenge bei konstantem Volumen misst. Es führt auf die absolute Temperaturskala.',
        component: GasThermometer,
    },
    {
        slug: 'weighted-mean',
        title: 'Gewichteter Mittelwert',
        definition: 'Ein Mittelwert, in den jeder Messwert mit dem Kehrwert seines Fehlerquadrats eingeht: Genaue Werte zählen mehr.',
        component: WeightedMean,
    },
    {
        slug: 'equipartition',
        title: 'Gleichverteilungssatz',
        definition: 'Im Gleichgewicht enthält jeder angeregte Freiheitsgrad im Mittel die Energie ½ k_B T pro Molekül.',
        component: Equipartition,
    },
    {
        slug: 'ideal-gas',
        title: 'Ideales Gas',
        definition: 'Ein Modellgas aus Teilchen, die nur bei Stößen miteinander wechselwirken und deren eigenes Volumen vernachlässigbar ist. Luft bei Zimmertemperatur verhält sich fast ideal.',
        component: IdealGas,
    },
    {
        slug: 'internal-energy',
        title: 'Innere Energie',
        definition: 'Die gesamte Energie der ungeordneten Bewegung der Moleküle eines Gases. Beim idealen Gas hängt sie nur von der Temperatur ab: U = (f/2) n R T.',
        component: InternalEnergy,
    },
    {
        slug: 'isochoric',
        title: 'Isochore Zustandsänderung',
        definition: 'Eine Zustandsänderung bei konstantem Volumen. Das Gas verrichtet keine Arbeit; im p-V-Diagramm ist sie eine senkrechte Linie.',
        component: Isochoric,
    },
    {
        slug: 'isothermal',
        title: 'Isotherme Zustandsänderung',
        definition: 'Eine Zustandsänderung bei konstanter Temperatur. Beim idealen Gas gilt pV = const; im p-V-Diagramm ist sie eine Hyperbel.',
        component: Isothermal,
    },
    {
        slug: 'linear-regression',
        title: 'Lineare Regression',
        definition: 'Die Gerade y = a + b x, die am besten durch eine Reihe von Messpunkten passt (kleinste Fehlerquadrate), mit den Fehlern von Achsenabschnitt und Steigung.',
        component: LinearRegression,
    },
    {
        slug: 'molar-heat-capacity',
        title: 'Molare Wärmekapazität',
        definition: 'Die Wärme, die ein Mol eines Stoffes braucht, um sich um ein Kelvin zu erwärmen. Bei Gasen hängt sie davon ab, ob Volumen oder Druck konstant bleiben.',
        component: MolarHeatCapacity,
    },
    {
        slug: 'poisson-equation',
        title: 'Poisson-Gleichung',
        definition: 'Die Gleichung der Adiabate eines idealen Gases: pV^κ = const, gleichwertig T V^(κ−1) = const.',
        component: PoissonEquation,
    },
    {
        slug: 'self-control',
        title: 'Selbststeuerung',
        definition: 'Beim Versuch nach Rüchardt: Der Schwingkörper schaltet selbst einen kleinen Gasausfluss durch einen Schlitz und hält so seine Schwingung in Gang.',
        component: SelfControl,
    },
    {
        slug: 'amount-of-substance',
        title: 'Stoffmenge',
        definition: 'Die Menge eines Stoffes, gezählt in Mol: n = N/N_A, mit der Teilchenzahl N und der Avogadro-Konstante N_A.',
        component: AmountOfSubstance,
    },
    {
        slug: 'u-tube-manometer',
        title: 'U-Rohr-Manometer',
        definition: 'Ein U-förmiges Rohr mit Flüssigkeit, das eine Druckdifferenz als Höhenunterschied der beiden Flüssigkeitsspiegel anzeigt: Δp = ρ g Δh.',
        component: UTubeManometer,
    },
    {
        slug: 'equation-of-state',
        title: 'Zustandsgleichung (ideales Gas)',
        definition: 'pV = nRT = Nk_BT: der Zusammenhang von Druck, Volumen, Temperatur und Gasmenge eines idealen Gases.',
        component: EquationOfState,
    },
];

export function glossaryTerm(slug: string): GlossaryTerm | undefined {
    return GLOSSARY_TERMS.find(t => t.slug === slug);
}
