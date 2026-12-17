import { MultipleChoiceQuestion, NumericQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'k2-ruechardt-1-erwartung',
    question: 'Vorhersage: Behielte das Gas beim Schwingen immer die Temperatur der Wände, weil die Wärme sofort hin und her fließt, wie schwänge der Körper dann?',
    options: [
        { value: 'answer1', label: 'Langsamer: Die Feder wäre weicher.' },
        { value: 'answer2', label: 'Schneller: Die Feder wäre steifer.' },
        { value: 'answer3', label: 'Genauso schnell: Die Wärme ändert an der Feder nichts.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Ohne die Erwärmung beim Zusammendrücken steigt der Druck weniger. Prüfen Sie gleich, um wie viel langsamer.',
    incorrectMessage: 'Was geschieht mit der Temperatur eines Gases, das schnell zusammengedrückt wird, und was mit seinem Druck?',
    answerFeedback: {
        answer2: 'Beim schnellen Zusammendrücken wird das Gas wärmer, sein Druck steigt zusätzlich. Fällt das weg, wird die Feder dann steifer oder weicher?',
        answer3: 'Ein wärmeres Gas hat bei gleichem Volumen mehr Druck. Ändert sich also die Rückstellkraft, wenn die Erwärmung wegfällt?',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'k2-ruechardt-2-steifer',
    question: 'Warum ist die Gasfeder ohne Wärmeaustausch steifer als mit vollem Wärmeaustausch?',
    options: [
        { value: 'answer1', label: 'Das Gas erwärmt sich beim Zusammendrücken; sein Druck steigt mehr, als es das kleinere Volumen allein bewirkt.' },
        { value: 'answer2', label: 'Ohne Wärmeaustausch ist mehr Gas im Kolben.' },
        { value: 'answer3', label: 'Der Wärmeaustausch bremst den Körper durch Reibung.' },
        { value: 'answer4', label: 'Ohne Wärmeaustausch ist das Gas insgesamt wärmer und deshalb steifer.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Adiabatisch: $dp = -\\kappa p\\,dV/V$, isotherm: $dp = -p\\,dV/V$. Der Faktor $\\kappa$ ist die zusätzliche Steifigkeit aus der Erwärmung.',
    incorrectMessage: 'Vergleichen Sie im $p$-$V$-Diagramm die Adiabate und die Isotherme durch den Ruhezustand.',
    answerFeedback: {
        answer2: 'Die Gasmenge ist in beiden Fällen dieselbe. Was ändert sich beim Zusammendrücken außer dem Volumen?',
        answer3: 'Der Wärmeaustausch dämpft zwischen den Extremen, aber an den beiden Enden des Reglers schwingt der Körper ungedämpft. Was unterscheidet die Schwingungsdauern?',
        answer4: 'Im Mittel hat das Gas in beiden Fällen dieselbe Temperatur. Entscheidend ist, was sie während eines Zusammendrückens tut.',
    },
};

export const question3: NumericQuestion = {
    questionId: 'k2-ruechardt-3-kappa-berechnen',
    question: 'Ein (ausgedachter) Aufbau: $m = 10{,}0\\,\\text{g}$, $V = 1{,}000\\,\\text{L}$, $d = 10{,}0\\,\\text{mm}$, Luftdruck $b = 1013\\,\\text{hPa}$, gemessene Schwingungsdauer $T = 0{,}668\\,\\text{s}$. Welches $\\kappa$ folgt aus Gl. 6.15 (ohne $m_L$)?',
    unit: '',
    unitText: '',
    tolerance: 0.008,
    correctAnswerText: 'κ = 64 m V / (T² p d⁴) mit p = b + mg/A, alles in SI-Einheiten',
    containerId: 'question3-container',
    successMessage: 'Mit $p = b + mg/A \\approx 1025\\,\\text{hPa}$ ergibt sich $\\kappa \\approx 1{,}40$, der Wert für Luft.',
    incorrectMessage: 'Rechnen Sie in SI-Einheiten und setzen Sie für $p$ den Druck im Gas ein, $p = b + mg/A$ (Gl. 6.1).',
    slipHints: [
        { factor: 1 / 16, message: 'In Gl. 6.15 steht der Durchmesser, nicht der Radius.' },
        { factor: 0.01, message: '$T$ ist die Dauer einer Schwingung, nicht von zehn.' },
        { factor: 1000, message: 'Masse in Kilogramm und Volumen in Kubikmetern.' },
    ],
    noReferenceMessage: 'Die Frage kann gerade nicht geprüft werden.',
};

export const question4: SingleChoiceQuestion = {
    questionId: 'k2-ruechardt-4-fehler',
    question: 'Die Schwingungsdauer ist auf $0{,}5\\,\\%$ genau bekannt. Wie genau ist dann $\\kappa$ (alles andere als exakt angenommen)?',
    options: [
        { value: 'answer1', label: 'auf $1\\,\\%$' },
        { value: 'answer2', label: 'auf $0{,}5\\,\\%$' },
        { value: 'answer3', label: 'auf $0{,}25\\,\\%$' },
        { value: 'answer4', label: 'auf $0{,}0025\\,\\%$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: '$\\kappa \\propto 1/T^2$, also $\\delta\\kappa/\\kappa = 2\\,\\delta T/T$.',
    incorrectMessage: 'Mit welcher Potenz steht $T$ in Gl. 6.15?',
    answerFeedback: {
        answer2: 'Das gälte, wenn $T$ linear einginge. Mit welcher Potenz steht es in der Formel?',
        answer3: 'Ein Quadrat verkleinert den relativen Fehler nicht, es verdoppelt ihn.',
        answer4: 'Relative Fehler werden bei Potenzen mit dem Exponenten multipliziert, nicht quadriert.',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'k2-ruechardt-5-gewichtet',
    question: 'Eine Messung über 1 Schwingung gibt $\\kappa = 1{,}36 \\pm 0{,}06$, eine über 100 Schwingungen $\\kappa = 1{,}401 \\pm 0{,}004$. Wo liegt der gewichtete Mittelwert?',
    options: [
        { value: 'answer1', label: 'Sehr nahe bei $1{,}401$.' },
        { value: 'answer2', label: 'Genau in der Mitte, bei $1{,}38$.' },
        { value: 'answer3', label: 'Näher bei $1{,}36$, weil dieser Wert den größeren Fehler hat.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Die Gewichte verhalten sich wie $1/\\sigma^2$: $(0{,}06/0{,}004)^2 = 225$. Die genaue Messung bestimmt das Mittel fast allein.',
    incorrectMessage: 'Jede Messung zählt mit $1/\\sigma^2$. Vergleichen Sie die beiden Gewichte.',
    answerFeedback: {
        answer2: 'Das wäre der einfache Mittelwert. Beim gewichteten zählt jede Messung mit $1/\\sigma^2$: Welche wiegt mehr?',
        answer3: 'Ein großer Fehler bedeutet ein kleines Gewicht. Zu welcher Messung zieht es das Mittel?',
    },
};

export const question6: SingleChoiceQuestion = {
    questionId: 'k2-ruechardt-6-f-argon',
    question: 'Für Argon ergibt sich $\\kappa = 1{,}66$. Welche Zahl von Freiheitsgraden folgt daraus?',
    options: [
        { value: 'answer1', label: '$f \\approx 3$' },
        { value: 'answer2', label: '$f \\approx 5$' },
        { value: 'answer3', label: '$f \\approx 1{,}2$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question6-container',
    successMessage: '$f = 2/(\\kappa - 1) = 2/0{,}66 \\approx 3$: nur die Translation, wie für ein Edelgas erwartet.',
    incorrectMessage: 'Lösen Sie $\\kappa = (f + 2)/f$ nach $f$ auf.',
    answerFeedback: {
        answer2: 'Fünf Freiheitsgrade gäben $\\kappa = 7/5 = 1{,}4$. Setzen Sie $1{,}66$ in $f = 2/(\\kappa - 1)$ ein.',
        answer3: 'Prüfen Sie die Umformung: Aus $\\kappa = (f+2)/f$ folgt $f = 2/(\\kappa - 1)$.',
    },
};

export const question7: SingleChoiceQuestion = {
    questionId: 'k2-ruechardt-7-schlitz-zu',
    question: 'Vorhersage: Was geschieht, wenn der Schlitz verschlossen ist, das Gas aber weiter zuströmt?',
    options: [
        { value: 'answer1', label: 'Der Druck steigt immer weiter, der Körper wird nach oben geschoben, bis er anschlägt.' },
        { value: 'answer2', label: 'Der Körper schwingt wie vorher, nur mit größerer Amplitude.' },
        { value: 'answer3', label: 'Der Körper sinkt nach unten, weil kein Gas mehr nachströmt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question7-container',
    successMessage: 'Ohne den Schlitz kann das zuströmende Gas kaum entweichen; nichts schaltet den Ausfluss mehr. Probieren Sie es gleich aus.',
    incorrectMessage: 'Wohin kann das zuströmende Gas, wenn der Schlitz zu ist?',
    answerFeedback: {
        answer2: 'Die Schwingung braucht das abwechselnde Stauen und Ablassen. Was bleibt davon ohne den Schlitz?',
        answer3: 'Der Schlitz lässt Gas hinaus, nicht hinein. Was geschieht mit dem Druck, wenn das Gas nicht mehr hinaus kann?',
    },
};

export const question8: MultipleChoiceQuestion = {
    questionId: 'k2-ruechardt-8-selbststeuerung',
    question: 'Welche Aussagen beschreiben die Selbststeuerung?',
    options: [
        { value: 'answer1', label: 'Solange der Körper den Schlitz bedeckt, steigt der Druck unter ihm, weil etwas mehr Gas zuströmt, als an ihm vorbei entweicht.' },
        { value: 'answer2', label: 'Steht der Körper über dem Schlitz, entweicht dort Gas, und der Druck fällt.' },
        { value: 'answer3', label: 'Der Gasstrom bläst den Körper bei jeder Schwingung nach oben.' },
        { value: 'answer4', label: 'Der Körper schaltet den Ausfluss selbst, im Takt seiner Schwingung; so erhält er pro Periode die Energie, die Reibung und Leck ihm nehmen.' },
        { value: 'answer5', label: 'Ohne Schlitz hielte der Gasstrom die Schwingung genauso aufrecht.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer4'],
    containerId: 'question8-container',
    successMessage: 'Der Zustrom füllt nur nach, was verloren geht; der Schlitz bestimmt, wann. Weil der Druck oben abgelassen und unten gestaut wird, schiebt er im richtigen Moment.',
    incompleteMessage: 'Schalten Sie in der Simulation „Druck unter dem Körper“ und „Gasströme“ ein und verfolgen Sie eine Periode.',
    incorrectMessage: 'Schalten Sie in der Simulation „Druck unter dem Körper“ und „Gasströme“ ein und verfolgen Sie eine Periode.',
    answerFeedback: {
        answer1: 'Was macht der Druck, solange der Schlitz bedeckt ist?',
        answer2: 'Was geschieht, wenn der Körper den Schlitz freigibt?',
        answer3: 'Der Zustrom ist klein und gleichmäßig. Er stößt nicht, er füllt nach. Woher kommt der Takt?',
        answer4: 'Wer bestimmt, wann der Schlitz offen ist?',
        answer5: 'Was geschah in der Simulation, als Sie den Schlitz geschlossen haben?',
    },
};

export const question9: SingleChoiceQuestion = {
    questionId: 'k2-ruechardt-9-gaswechsel',
    question: 'Nach dem Wechsel von Luft zu Argon streuen die Zeiten für 10 Schwingungen stark und werden von Messung zu Messung kürzer. Was ist los?',
    options: [
        { value: 'answer1', label: 'Der Gasaustausch ist noch nicht vollständig; der Anteil an Argon im Kolben steigt noch.' },
        { value: 'answer2', label: 'Der Zähler ist falsch eingestellt.' },
        { value: 'answer3', label: 'Argon ist schwerer als Luft und macht den Körper schneller.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question9-container',
    successMessage: 'Argon hat das größere $\\kappa$, die Schwingungsdauer wird mit wachsendem Argonanteil kürzer. Mit offenem Entlüftungsventil spülen, dann messen.',
    incorrectMessage: 'Welches Gas hat das größere $\\kappa$, und was macht das mit der Schwingungsdauer?',
    answerFeedback: {
        answer2: 'Ein falsch eingestellter Zähler gäbe falsche, aber gleichbleibende Zeiten. Was ändert sich hier von Messung zu Messung?',
        answer3: 'Die Masse des Gases kommt in Gl. 6.5 nicht vor. Was unterscheidet Argon von Luft in der Formel?',
    },
};
