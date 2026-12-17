import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 's2-energy-1-erwartung',
    question: 'Vorhersage: Beide Gase bekommen pro Molekül dieselbe Energie. Welches ist danach wärmer?',
    options: [
        { value: 'answer1', label: 'Das Gas aus einzelnen Atomen.' },
        { value: 'answer2', label: 'Das Gas aus Hanteln.' },
        { value: 'answer3', label: 'Beide gleich, denn sie haben gleich viel Energie bekommen.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Die Hanteln geben einen Teil der Energie an ihre Drehung ab, und die Temperatur misst nur die Bewegung der Schwerpunkte. Prüfen Sie es gleich in der Simulation.',
    incorrectMessage: 'Überlegen Sie, ob eine Hantel Energie auch anders speichern kann als ein Atom.',
    answerFeedback: {
        answer2: 'Eine Hantel kann außer fliegen auch rotieren. Bleibt dann für die Bewegung der Schwerpunkte mehr oder weniger übrig?',
        answer3: 'Gleich viel Energie heißt nicht gleiche Temperatur. Wo kann die Energie bei einer Hantel noch bleiben?',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 's2-energy-2-argon',
    question: 'Wie viele Freiheitsgrade hat Argon bei Zimmertemperatur?',
    options: [
        { value: 'answer1', label: '$f = 3$' },
        { value: 'answer2', label: '$f = 5$' },
        { value: 'answer3', label: '$f = 6$' },
        { value: 'answer4', label: '$f = 1$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Argon ist ein Edelgas aus einzelnen Atomen: nur die Translation in drei Richtungen.',
    incorrectMessage: 'Besteht Argon aus Molekülen oder aus einzelnen Atomen?',
    answerFeedback: {
        answer2: 'Fünf hat eine Hantel. Argon ist ein Edelgas: Woraus besteht es?',
        answer3: 'Sechs hat ein gewinkeltes Molekül wie Wasser. Woraus besteht Argon?',
        answer4: 'Ein Atom kann sich in alle drei Richtungen des Raums bewegen. Wie viele Freiheitsgrade der Translation sind das?',
    },
};

export const question3: SingleChoiceQuestion = {
    questionId: 's2-energy-3-luft',
    question: 'Luft besteht fast nur aus $\\text{N}_2$ und $\\text{O}_2$. Wie viele Freiheitsgrade hat sie bei Zimmertemperatur?',
    options: [
        { value: 'answer1', label: '$f = 5$: drei der Translation, zwei der Rotation' },
        { value: 'answer2', label: '$f = 6$: drei der Translation, drei der Rotation' },
        { value: 'answer3', label: '$f = 7$: dazu die Schwingung der beiden Atome' },
        { value: 'answer4', label: '$f = 3$: Luft ist ein Gemisch, ihre Moleküle drehen sich nicht' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Beide sind Hanteln. Die Drehung um die Verbindungslinie zählt nicht, die Schwingung ist bei Zimmertemperatur eingefroren.',
    incorrectMessage: 'Beide Moleküle sind Hanteln. Zählen Sie wie bei $\\text{H}_2$.',
    answerFeedback: {
        answer2: 'Die Drehung um die Verbindungslinie der beiden Atome zählt nicht. Wie viele Rotationen bleiben?',
        answer3: 'Die Schwingung von $\\text{N}_2$ und $\\text{O}_2$ braucht weit mehr Energie, als ein Stoß bei Zimmertemperatur mitbringt.',
        answer4: 'Ein Gemisch aus Hanteln ist immer noch aus Hanteln. Können sie sich drehen?',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 's2-energy-4-co2-starr',
    question: 'Kohlendioxid ist linear gebaut, $\\text{O}{=}\\text{C}{=}\\text{O}$. Wie viele Freiheitsgrade hätte es als starres Molekül?',
    options: [
        { value: 'answer1', label: '$f = 5$' },
        { value: 'answer2', label: '$f = 6$, weil es drei Atome hat' },
        { value: 'answer3', label: '$f = 9$, drei Atome mit je drei Richtungen' },
        { value: 'answer4', label: '$f = 3$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Alle drei Atome liegen auf einer Geraden. Wie bei einer Hantel zählt die Drehung um diese Gerade nicht: $3 + 2 = 5$. Dass $\\text{CO}_2$ trotzdem mehr Energie aufnimmt, zeigt die letzte Seite dieses Kapitels.',
    incorrectMessage: 'Entscheidend ist nicht die Zahl der Atome, sondern ob sie auf einer Geraden liegen.',
    answerFeedback: {
        answer2: 'Sechs hat ein gewinkeltes Molekül. Liegen die Atome von $\\text{CO}_2$ auf einer Geraden?',
        answer3: 'Neun wären es, wenn sich die Atome frei gegeneinander bewegen könnten. Ein starres Molekül bewegt sich als Ganzes: Wie viele Translationen und Rotationen hat es?',
        answer4: 'Drei hat ein einzelnes Atom. Kann sich ein lineares Molekül auch drehen?',
    },
};

export const question5: MultipleChoiceQuestion = {
    questionId: 's2-energy-5-waermekapazitaet',
    question: 'Welche Aussagen über die molaren Wärmekapazitäten eines idealen Gases treffen zu?',
    options: [
        { value: 'answer1', label: '$c_p > c_V$, weil bei konstantem Druck ein Teil der Wärme als Arbeit abgegeben wird.' },
        { value: 'answer2', label: '$c_p - c_V = R$ gilt für jedes ideale Gas, unabhängig von $f$.' },
        { value: 'answer3', label: 'Bei konstantem Druck erwärmt sich ein Gas mit derselben Wärme stärker als bei konstantem Volumen.' },
        { value: 'answer4', label: '$c_p - c_V$ ist umso größer, je mehr Freiheitsgrade das Gas hat.' },
        { value: 'answer5', label: 'Bei konstantem Volumen verrichtet das Gas keine Arbeit; die ganze Wärme erhöht seine innere Energie.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer5'],
    containerId: 'question5-container',
    successMessage: 'Die Arbeit bei konstantem Druck ist pro Mol und Kelvin genau $p\\,dV = R\\,dT$, unabhängig davon, wie viele Freiheitsgrade das Gas hat.',
    incompleteMessage: 'Gehen Sie vom ersten Hauptsatz $dQ = dU + p\\,dV$ aus und betrachten Sie beide Fälle getrennt.',
    incorrectMessage: 'Gehen Sie vom ersten Hauptsatz $dQ = dU + p\\,dV$ aus und betrachten Sie beide Fälle getrennt.',
    answerFeedback: {
        answer1: 'Was macht das Gas bei konstantem Druck mit einem Teil der Wärme?',
        answer2: 'Wovon hängt die Arbeit $p\\,dV = nR\\,dT$ bei konstantem Druck ab?',
        answer3: 'Wenn ein Teil der Wärme als Arbeit abgegeben wird, bleibt für die Erwärmung mehr oder weniger übrig?',
        answer4: 'Die Differenz ist die Arbeit pro Mol und Kelvin, $p\\,dV/dT = R$. Kommt $f$ darin vor?',
        answer5: 'Was ist $p\\,dV$, wenn sich das Volumen nicht ändert?',
    },
};

export const question6: SingleChoiceQuestion = {
    questionId: 's2-energy-6-cv-luft',
    question: 'Wie groß ist die molare Wärmekapazität $c_V$ von Luft?',
    options: [
        { value: 'answer1', label: '$\\frac{5}{2}R \\approx 20{,}8\\,\\text{J}/(\\text{mol}\\,\\text{K})$' },
        { value: 'answer2', label: '$\\frac{3}{2}R \\approx 12{,}5\\,\\text{J}/(\\text{mol}\\,\\text{K})$' },
        { value: 'answer3', label: '$\\frac{7}{2}R \\approx 29{,}1\\,\\text{J}/(\\text{mol}\\,\\text{K})$' },
        { value: 'answer4', label: '$R \\approx 8{,}3\\,\\text{J}/(\\text{mol}\\,\\text{K})$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question6-container',
    successMessage: 'Mit $f = 5$ ist $c_V = \\frac{f}{2}R$. Das ist auch der Wert, den Versuch 5 B für Luft bestimmt.',
    incorrectMessage: 'Setzen Sie die Freiheitsgrade der Luft in $c_V = \\frac{f}{2}R$ ein.',
    answerFeedback: {
        answer2: 'Das gilt für ein Gas aus einzelnen Atomen. Wie viele Freiheitsgrade hat Luft?',
        answer3: 'Das ist $c_p$ von Luft. Gefragt ist die Wärmekapazität bei konstantem Volumen.',
        answer4: 'Das ist die Differenz $c_p - c_V$. Wie viel Energie nimmt ein Freiheitsgrad pro Mol und Kelvin auf?',
    },
};

export const question7: SingleChoiceQuestion = {
    questionId: 's2-energy-7-erwartung-ausdehnung',
    question: 'Vorhersage: Was geschieht mit der Temperatur eines Gases, das sich schnell ausdehnt?',
    options: [
        { value: 'answer1', label: 'Sie sinkt.' },
        { value: 'answer2', label: 'Sie bleibt gleich: Es sind dieselben Moleküle, nur mit mehr Platz.' },
        { value: 'answer3', label: 'Sie steigt, weil die Moleküle beim Ausströmen schneller werden.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question7-container',
    successMessage: 'Beim Ausdehnen verrichtet das Gas Arbeit, und so schnell kommt keine Wärme von außen nach. Prüfen Sie es gleich in der Simulation.',
    incorrectMessage: 'Überlegen Sie, was das Gas beim Ausdehnen an seiner Umgebung tut.',
    answerFeedback: {
        answer2: 'Die Moleküle haben mehr Platz, aber sie schieben dabei die Umgebung weg. Woher kommt die Energie dafür?',
        answer3: 'Die Strömung als Ganzes kann schnell sein, die ungeordnete Bewegung der Moleküle ist die Temperatur. Woher käme die Energie dafür?',
    },
};

export const question8: MultipleChoiceQuestion = {
    questionId: 's2-energy-8-adiabatisch',
    question: 'Welche Aussagen treffen zu?',
    options: [
        { value: 'answer1', label: 'Adiabatisch bedeutet: ohne Wärmeaustausch mit der Umgebung.' },
        { value: 'answer2', label: 'Eine adiabatische Ausdehnung muss schnell ablaufen.' },
        { value: 'answer3', label: 'Bei einer adiabatischen Ausdehnung verrichtet das Gas Arbeit auf Kosten seiner inneren Energie und kühlt ab.' },
        { value: 'answer4', label: 'Bei einer isothermen Ausdehnung bleibt die innere Energie gleich; die zugeführte Wärme wird ganz zu Arbeit.' },
        { value: 'answer5', label: 'Die Adiabate verläuft im $p$-$V$-Diagramm flacher als die Isotherme durch denselben Punkt.' },
    ],
    correctAnswers: ['answer1', 'answer3', 'answer4'],
    containerId: 'question8-container',
    successMessage: 'Adiabatisch ist eine Aussage über die Wärme, nicht über die Zeit. Und weil das Gas dabei abkühlt, fällt der Druck stärker als auf der Isotherme.',
    incompleteMessage: 'Denken Sie an die beiden Läufe der Simulation: isolierende Wände, und langsam mit Wärmeaustausch.',
    incorrectMessage: 'Denken Sie an die beiden Läufe der Simulation: isolierende Wände, und langsam mit Wärmeaustausch.',
    answerFeedback: {
        answer1: 'Was haben die isolierenden Wände in der Simulation verhindert?',
        answer2: 'Mit isolierenden Wänden kühlte das Gas auch bei langsamem Kolben ab. Kommt es dann auf die Geschwindigkeit an?',
        answer3: 'Woher nimmt das Gas die Energie für die Arbeit am Kolben, wenn keine Wärme nachkommt?',
        answer4: 'Die innere Energie eines idealen Gases hängt nur von $T$ ab. Was folgt bei gleicher Temperatur aus $dQ = dU + p\\,dV$?',
        answer5: 'Vergleichen Sie die Steigungen $-\\kappa p/V$ und $-p/V$, mit $\\kappa > 1$.',
    },
};

export const question9: SingleChoiceQuestion = {
    questionId: 's2-energy-9-kompression',
    question: 'Ein Gas wird adiabatisch zusammengedrückt, zum Beispiel in einer Fahrradpumpe mit zugehaltenem Ventil. Was geschieht mit seiner Temperatur?',
    options: [
        { value: 'answer1', label: 'Sie steigt, weil die am Gas verrichtete Arbeit seine innere Energie erhöht.' },
        { value: 'answer2', label: 'Sie bleibt gleich, weil keine Wärme zugeführt wird.' },
        { value: 'answer3', label: 'Sie sinkt, weil die Moleküle weniger Platz haben.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question9-container',
    successMessage: 'Ein Molekül, das auf einen entgegenkommenden Kolben trifft, prallt schneller zurück. Ohne Wärmeabgabe bleibt diese Energie im Gas: Die Pumpe wird warm.',
    incorrectMessage: 'Wenden Sie den Gedanken mit dem Kolben umgekehrt an: Was passiert mit einem Molekül, das auf einen entgegenkommenden Kolben trifft?',
    answerFeedback: {
        answer2: 'Ohne Wärme gilt $dU = -p\\,dV$. Welches Vorzeichen hat $dV$ beim Zusammendrücken?',
        answer3: 'Weniger Platz heißt mehr Stöße, aber nicht langsamere Moleküle. Was tut ein entgegenkommender Kolben mit ihnen?',
    },
};

export const question10: SingleChoiceQuestion = {
    questionId: 's2-energy-10-kappa-gase',
    question: 'Welche Zuordnung von $\\kappa$ zu den Gasen des Praktikums stimmt (Kohlendioxid als starres Molekül gedacht)?',
    options: [
        { value: 'answer1', label: 'Ar: $\\frac{5}{3}$, Luft: $\\frac{7}{5}$, $\\text{CO}_2$: $\\frac{7}{5}$' },
        { value: 'answer2', label: 'Ar: $\\frac{7}{5}$, Luft: $\\frac{5}{3}$, $\\text{CO}_2$: $\\frac{4}{3}$' },
        { value: 'answer3', label: 'Ar: $\\frac{5}{3}$, Luft: $\\frac{7}{5}$, $\\text{CO}_2$: $\\frac{4}{3}$' },
        { value: 'answer4', label: 'Alle drei: $\\frac{7}{5}$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question10-container',
    successMessage: 'Argon hat $f = 3$, Luft $f = 5$, und starres lineares $\\text{CO}_2$ ebenfalls $f = 5$.',
    incorrectMessage: 'Zählen Sie für jedes Gas $f$ und setzen Sie in $\\kappa = (f + 2)/f$ ein.',
    answerFeedback: {
        answer2: 'Welches der Gase besteht aus einzelnen Atomen, und welches $\\kappa$ gehört zu $f = 3$?',
        answer3: '$\\frac{4}{3}$ gehört zu $f = 6$, einem gewinkelten Molekül. Wie ist $\\text{CO}_2$ gebaut?',
        answer4: 'Argon besteht aus einzelnen Atomen. Welches $f$ und welches $\\kappa$ hat es?',
    },
};

export const question11: SingleChoiceQuestion = {
    questionId: 's2-energy-11-co2-gemessen',
    question: 'Sie messen für $\\text{CO}_2$ einen Adiabatenexponenten von etwa $1{,}3$. Was folgt daraus?',
    options: [
        { value: 'answer1', label: '$f = 2/(\\kappa - 1) \\approx 7$: Die Biegeschwingung ist teilweise angeregt und nimmt Energie auf.' },
        { value: 'answer2', label: 'Die Messung ist falsch, denn für ein lineares Molekül muss $\\kappa = 7/5$ herauskommen.' },
        { value: 'answer3', label: '$\\text{CO}_2$ ist gewinkelt und hat $f = 6$.' },
        { value: 'answer4', label: 'Im Kolben war noch Luft; die hat den Wert gesenkt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question11-container',
    successMessage: 'Ein $\\kappa$ unter $7/5$ heißt mehr als fünf Freiheitsgrade. Beim $\\text{CO}_2$ sind es die weichen Biegeschwingungen, die bei Zimmertemperatur schon teilweise mitmachen.',
    incorrectMessage: 'Lösen Sie $\\kappa = (f + 2)/f$ nach $f$ auf und überlegen Sie, woher zusätzliche Freiheitsgrade kommen können.',
    answerFeedback: {
        answer2: '$7/5$ gilt für ein starres lineares Molekül. Muss $\\text{CO}_2$ bei Zimmertemperatur starr sein?',
        answer3: '$\\text{CO}_2$ ist linear. Und $f = 6$ ergäbe $\\kappa = 4/3$: Liegt das bei $1{,}3$?',
        answer4: 'Luft hat $\\kappa = 1{,}40$. Würde eine Beimischung den Wert von $\\text{CO}_2$ heben oder senken?',
    },
};
