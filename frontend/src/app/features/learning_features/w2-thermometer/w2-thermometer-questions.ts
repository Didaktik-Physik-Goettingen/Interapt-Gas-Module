import { ImageChoiceQuestion, NumericQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'w2-thermometer-1-volumen-konstant',
    question: 'Was ginge schief, wenn sich das Volumen der Luft beim Erwärmen vergrößern könnte?',
    options: [
        { value: 'answer1', label: 'Die Luft dehnte sich aus, ihr Druck stiege weniger als $p \\propto T$, und die Gerade zeigte nicht auf den absoluten Nullpunkt.' },
        { value: 'answer2', label: 'Nichts: Der Druck hängt nur von der Temperatur ab.' },
        { value: 'answer3', label: 'Der Druck stiege stärker, weil sich mehr Gas erwärmt.' },
        { value: 'answer4', label: 'Die Temperatur des Bades würde falsch angezeigt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: '$p = nRT/V$: Nur bei festem $V$ ist $p$ proportional zu $T$. Jede Volumenzunahme nimmt einen Teil des Druckanstiegs weg.',
    incorrectMessage: 'Schreiben Sie $p = nRT/V$ hin und überlegen Sie, was ein wachsendes $V$ bewirkt.',
    answerFeedback: {
        answer2: 'In $p = nRT/V$ steht auch das Volumen. Was geschieht mit $p$, wenn $V$ beim Erwärmen wächst?',
        answer3: 'Die Gasmenge bleibt dieselbe. Was macht ein größeres Volumen mit dem Druck?',
        answer4: 'Das Thermometer misst das Bad, unabhängig von der Kugel. Was ändert sich am Druck der Luft?',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'w2-thermometer-2-druck-80',
    question: 'Bei $0\\,^\\circ\\text{C}$ zeigt das Manometer $950\\,\\text{hPa}$. Welchen Druck erwarten Sie bei $80\\,^\\circ\\text{C}$?',
    options: [
        { value: 'answer1', label: 'etwa $1230\\,\\text{hPa}$' },
        { value: 'answer2', label: 'etwa $1030\\,\\text{hPa}$' },
        { value: 'answer3', label: 'etwa $1900\\,\\text{hPa}$' },
        { value: 'answer4', label: 'etwa $76\\,000\\,\\text{hPa}$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: '$p = 950\\,\\text{hPa} \\cdot 353{,}15/273{,}15 \\approx 1228\\,\\text{hPa}$: Das Verhältnis der Drücke ist das der absoluten Temperaturen.',
    incorrectMessage: 'Bilden Sie das Verhältnis der absoluten Temperaturen.',
    answerFeedback: {
        answer2: 'Das wäre $1\\,\\text{hPa}$ pro Kelvin. Um welchen Anteil von $p_0$ steigt der Druck pro Kelvin?',
        answer3: 'Das wäre eine Verdopplung. Hat sich die absolute Temperatur verdoppelt?',
        answer4: 'Hier wurde mit $80$ multipliziert. In welcher Einheit muss die Temperatur in $p \\propto T$ stehen?',
    },
};

export const question3: NumericQuestion = {
    questionId: 'w2-thermometer-3-nullstelle',
    question: 'Eine Regression ergibt $a = 1013\\,\\text{hPa}$ und $b = 3{,}70\\,\\text{hPa}/\\text{K}$. Bei welcher Celsius-Temperatur $\\vartheta_0$ wäre der Druck null?',
    unit: '°C',
    unitText: '°C',
    tolerance: 0.005,
    correctAnswerText: 'ϑ₀ = −a/b, negativ und in °C',
    containerId: 'question3-container',
    successMessage: '$\\vartheta_0 = -a/b \\approx -274\\,^\\circ\\text{C}$, nahe am Literaturwert $-273{,}15\\,^\\circ\\text{C}$.',
    incorrectMessage: 'Setzen Sie $p = 0$ in $p = a + b\\vartheta$ ein und lösen Sie nach $\\vartheta$ auf.',
    slipHints: [
        { factor: -1, message: 'Prüfen Sie das Vorzeichen: Die Nullstelle liegt weit unter $0\\,^\\circ\\text{C}$.' },
    ],
    noReferenceMessage: 'Die Frage kann gerade nicht geprüft werden.',
};

export const question4: ImageChoiceQuestion = {
    questionId: 'w2-thermometer-4-extrapolation',
    question: 'Dieselben Messpunkte einer anderen Gasmenge, drei Arten, sie zu verlängern. Welche ist richtig?',
    options: [
        { value: 'answer1', imageSrc: 'assets/images/w2_thermometer/frage_a.svg', label: 'A', alt: 'Eine Gerade vom Nullpunkt der Celsius-Achse steil durch die Punkte' },
        { value: 'answer2', imageSrc: 'assets/images/w2_thermometer/frage_b.svg', label: 'B', alt: 'Die Ausgleichsgerade durch die Punkte, verlängert bis p = 0 bei etwa −270 °C' },
        { value: 'answer3', imageSrc: 'assets/images/w2_thermometer/frage_c.svg', label: 'C', alt: 'Eine Kurve, die unterhalb der Punkte nach unten abknickt und p = 0 bei etwa −40 °C erreicht' },
    ],
    correctAnswers: ['answer2'],
    containerId: 'question4-container',
    successMessage: 'Die Ausgleichsgerade durch die Punkte, gerade verlängert: Bei jeder Gasmenge zeigt sie auf etwa $-273\\,^\\circ\\text{C}$.',
    incompleteMessage: 'Die Verlängerung muss zu den Punkten passen und gerade bleiben.',
    incorrectMessage: 'Die Verlängerung muss zu den Punkten passen und gerade bleiben.',
    answerFeedback: {
        answer1: 'Diese Gerade geht durch $0\\,^\\circ\\text{C}$ und $p = 0$. Hat das Gas bei $0\\,^\\circ\\text{C}$ keinen Druck?',
        answer2: 'Welche Verlängerung ist die Gerade, die am besten durch die Punkte selbst geht?',
        answer3: 'Das ideale Gas bleibt eine Gerade. Wo sollte sie dann die Achse treffen?',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'w2-thermometer-5-welche-hoeher',
    question: 'Welche der beiden Messreihen liegt im $p$-$\\vartheta$-Diagramm höher?',
    options: [
        { value: 'answer1', label: 'Die beim Abkühlen: Das Gas ist dann wärmer, als das Thermometer im Bad anzeigt.' },
        { value: 'answer2', label: 'Die beim Erwärmen: Die Heizplatte gibt zusätzlich Wärme an das Gas ab.' },
        { value: 'answer3', label: 'Keine: Bei derselben Temperatur hat das Gas denselben Druck.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Das Gas läuft dem Bad hinterher. Beim Abkühlen ist es noch etwas wärmer als das Bad und hat bei derselben Anzeige einen höheren Druck.',
    incorrectMessage: 'Vergleichen Sie in der Simulation die Gastemperatur mit der Badtemperatur, einmal beim Erwärmen, einmal beim Abkühlen.',
    answerFeedback: {
        answer2: 'Die Heizplatte erwärmt das Bad, das Bad das Gas. Ist das Gas beim Erwärmen wärmer oder kälter als das Bad?',
        answer3: 'Bei derselben Temperatur des Gases ja. Abgelesen wird aber die Temperatur des Bades. Hat das Gas sie in beiden Richtungen?',
    },
};

export const question6: SingleChoiceQuestion = {
    questionId: 'w2-thermometer-6-schneller-heizen',
    question: 'Was bewirkt eine größere Heizleistung (schnelleres Erwärmen)?',
    options: [
        { value: 'answer1', label: 'Das Gas hinkt dem Bad weiter hinterher; Heiz- und Abkühlkurve liegen weiter auseinander.' },
        { value: 'answer2', label: 'Nichts außer einer kürzeren Messzeit.' },
        { value: 'answer3', label: 'Die Kurven rücken zusammen, weil das Gas schneller warm wird.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question6-container',
    successMessage: 'Der Rückstand des Gases ist etwa die Heizrate mal die Zeit, die die Wärme ins Gas braucht. Schnelleres Heizen vergrößert ihn.',
    incorrectMessage: 'Probieren Sie es in der Simulation mit „Gastemperatur“ aus.',
    answerFeedback: {
        answer2: 'Die Wärme braucht dieselbe Zeit, um ins Gas zu gelangen. Wie weit ist das Bad in dieser Zeit schon gestiegen?',
        answer3: 'Das Bad wird schneller warm, das Gas folgt mit derselben Verzögerung. Wird der Rückstand dann größer oder kleiner?',
    },
};
