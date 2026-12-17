import { MultipleChoiceQuestion, NumericQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: NumericQuestion = {
    questionId: 'w3-heat-1-energie',
    question: 'Ein Kondensator von $10\\,\\mu\\text{F}$ wird auf $300\\,\\text{V}$ geladen. Welche Energie gibt er beim Entladen ab?',
    unit: 'J',
    unitText: 'J',
    tolerance: 0.02,
    correctAnswerText: 'ΔQ = ½CU² mit C in F und U in V',
    containerId: 'question1-container',
    successMessage: '$\\Delta Q = \\frac{1}{2} \\cdot 10^{-5}\\,\\text{F} \\cdot (300\\,\\text{V})^2 = 0{,}45\\,\\text{J}$.',
    incorrectMessage: 'Setzen Sie in $\\frac{1}{2}CU^2$ ein, mit $C$ in Farad.',
    slipHints: [
        { factor: 2, message: 'Der Faktor $\\frac{1}{2}$ fehlt.' },
        { factor: 2 / 300, message: 'Die Spannung geht quadratisch ein.' },
        { factor: 1000, message: '$1\\,\\mu\\text{F} = 10^{-6}\\,\\text{F}$.' },
    ],
    noReferenceMessage: 'Die Frage kann gerade nicht geprüft werden.',
};

export const question2: SingleChoiceQuestion = {
    questionId: 'w3-heat-2-doppelte-spannung',
    question: 'Die Spannung wird von $200\\,\\text{V}$ auf $400\\,\\text{V}$ verdoppelt. Wie ändert sich die Energie?',
    options: [
        { value: 'answer1', label: 'Sie vervierfacht sich.' },
        { value: 'answer2', label: 'Sie verdoppelt sich.' },
        { value: 'answer3', label: 'Sie bleibt gleich, weil die Kapazität gleich bleibt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: '$\\Delta Q \\propto U^2$. Deshalb liegen die Punkte im Diagramm $\\Delta p$ gegen $\\Delta Q$ nicht gleichmäßig, wenn Sie die Spannung in gleichen Schritten erhöhen.',
    incorrectMessage: 'Wie geht $U$ in $\\frac{1}{2}CU^2$ ein?',
    answerFeedback: {
        answer2: 'Das gälte für die Ladung $Q = CU$. Wie hängt die Energie von $U$ ab?',
        answer3: 'Die Kapazität sagt, wie viel Ladung pro Volt gespeichert wird. Was ändert eine höhere Spannung?',
    },
};

export const question3: SingleChoiceQuestion = {
    questionId: 'w3-heat-3-maximum',
    question: 'Warum lesen Sie den maximalen Ausschlag ab und nicht den Wert einige Sekunden später?',
    options: [
        { value: 'answer1', label: 'Im Maximum steckt die meiste zugeführte Energie noch in der Luft; danach gibt sie sie an die Wände ab.' },
        { value: 'answer2', label: 'Das Maximum ist leichter abzulesen; physikalisch ist es gleich, wann man abliest.' },
        { value: 'answer3', label: 'Erst im Maximum ist die Energie vollständig aus dem Kondensator in den Draht geflossen.' },
        { value: 'answer4', label: 'Später schwingt das Wasser im Manometer und zeigt zu viel an.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Danach fällt $\\Delta p$, weil die Luft abkühlt. Je früher, desto weniger ist verloren; das Maximum ist der beste Wert, den man ablesen kann.',
    incorrectMessage: 'Schalten Sie „Gastemperatur“ ein und beobachten Sie, was nach dem Maximum geschieht.',
    answerFeedback: {
        answer2: 'Lesen Sie einige Sekunden später ab: Ist der Ausschlag dann noch derselbe? Warum nicht?',
        answer3: 'Der Kondensator ist nach einem Bruchteil einer Sekunde leer. Was geschieht danach mit der Wärme in der Luft?',
        answer4: 'Danach fällt der Ausschlag gleichmäßig ab. Was verliert die Luft dabei?',
    },
};

export const question4: MultipleChoiceQuestion = {
    questionId: 'w3-heat-4-ventil',
    question: 'Welche Aussagen über das Ventil treffen zu?',
    options: [
        { value: 'answer1', label: 'Während des Schusses ist es geschlossen, sonst gleicht sich der Druck über die Öffnung sofort aus.' },
        { value: 'answer2', label: 'Zwischen den Schüssen ist es offen, damit die Luft wieder Raumdruck und Raumtemperatur annimmt.' },
        { value: 'answer3', label: 'Zwischen den Schüssen bleibt es geschlossen, damit die Wärme im Zylinder bleibt.' },
        { value: 'answer4', label: 'Während des Schusses ist es offen, damit das Manometer nicht überlastet wird.' },
    ],
    correctAnswers: ['answer1', 'answer2'],
    containerId: 'question4-container',
    successMessage: 'Jeder Schuss soll mit derselben Luft bei Raumtemperatur und mit dem Ausschlag null beginnen. Das sichert das offene Ventil zwischen den Schüssen.',
    incompleteMessage: 'Probieren Sie in der Simulation beide Stellungen des Ventils während eines Schusses und zwischen zwei Schüssen.',
    incorrectMessage: 'Probieren Sie in der Simulation beide Stellungen des Ventils während eines Schusses und zwischen zwei Schüssen.',
    answerFeedback: {
        answer1: 'Was geschah in der Simulation, als Sie bei offenem Ventil entladen haben?',
        answer2: 'Womit soll der nächste Schuss beginnen: mit warmer Luft und einem Restausschlag, oder wieder bei null?',
        answer3: 'Die Wärme soll gerade nicht im Zylinder bleiben: Der nächste Schuss braucht Luft bei Raumtemperatur.',
        answer4: 'Der Ausschlag beträgt wenige Zentimeter Wasser. Was würde ein offenes Ventil mit dem Druckstoß machen?',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'w3-heat-5-erster-hauptsatz',
    question: 'Schritt 1: Welche Form des ersten Hauptsatzes beschreibt einen Schuss?',
    options: [
        { value: 'answer1', label: '$\\Delta Q = \\Delta U + p\\,\\Delta V$' },
        { value: 'answer2', label: '$\\Delta Q = \\Delta U$' },
        { value: 'answer3', label: '$\\Delta Q = p\\,\\Delta V$' },
        { value: 'answer4', label: '$\\Delta U = \\Delta Q + p\\,\\Delta V$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Die Wärme erhöht die innere Energie, und ein kleiner Teil geht als Arbeit an das Wasser im Manometer.',
    incorrectMessage: 'Die Luft schiebt beim Druckanstieg das Wasser im Manometer ein Stück weg.',
    answerFeedback: {
        answer2: 'Das gälte bei streng konstantem Volumen. Bleibt das Volumen konstant, wenn das Wasser im Manometer ausweicht?',
        answer3: 'Dann bliebe für die Erwärmung nichts übrig. Wofür wird der größte Teil der Wärme gebraucht?',
        answer4: 'Prüfen Sie das Vorzeichen: Verrichtet das Gas Arbeit, verliert es dafür Energie.',
    },
};

export const question6: SingleChoiceQuestion = {
    questionId: 'w3-heat-6-differential',
    question: 'Schritt 2: Wie hängt $nR\\,\\Delta T$ mit den Messgrößen zusammen, wenn sich $p$ und $V$ beide ein wenig ändern?',
    options: [
        { value: 'answer1', label: '$nR\\,\\Delta T = V\\,\\Delta p + p\\,\\Delta V$' },
        { value: 'answer2', label: '$nR\\,\\Delta T = V\\,\\Delta p$' },
        { value: 'answer3', label: '$nR\\,\\Delta T = p\\,\\Delta V$' },
        { value: 'answer4', label: '$nR\\,\\Delta T = V\\,\\Delta p - p\\,\\Delta V$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question6-container',
    successMessage: 'Die Änderung eines Produkts: $\\Delta(pV) = V\\Delta p + p\\Delta V$, bis auf das winzige $\\Delta p\\,\\Delta V$.',
    incorrectMessage: 'Bilden Sie die Änderung von $pV$ nach der Produktregel.',
    answerFeedback: {
        answer2: 'Das gälte bei konstantem Volumen. Hier ändert sich $V$ um $\\Delta V$.',
        answer3: 'Das gälte bei konstantem Druck. Hier steigt gerade der Druck.',
        answer4: 'Prüfen Sie das Vorzeichen: Nehmen beide, Druck und Volumen, zu oder ab?',
    },
};

export const question7: NumericQuestion = {
    questionId: 'w3-heat-7-delta-v',
    question: 'Die Ablesung ist $\\Delta h = 20\\,\\text{mm}$, die Radien $r_1 = 2{,}0\\,\\text{mm}$ und $r_2 = 9{,}2\\,\\text{mm}$. Wie groß ist $\\Delta V$?',
    unit: 'mm³',
    unitText: 'mm³',
    tolerance: 0.03,
    correctAnswerText: 'ΔV = π r₁² r₂² Δh / (r₁² + r₂²)',
    containerId: 'question7-container',
    successMessage: 'Etwa $240\\,\\text{mm}^3$, gut ein Zehntel Milliliter: wenig gegen das Volumen des Zylinders, aber nicht vernachlässigbar gegen $V\\Delta p/p$.',
    incorrectMessage: 'Setzen Sie die Radien in Millimetern in $\\Delta V = \\pi r_1^2 r_2^2 \\Delta h/(r_1^2 + r_2^2)$ ein.',
    slipHints: [
        { factor: 265.9 / 12.0, message: 'Das wäre der weite Schenkel um die ganze Ablesung verschoben. Er bewegt sich nur um seinen Teil von $\\Delta h$.' },
        { factor: 0.25, message: 'Die Radien sind Radien, keine Durchmesser.' },
    ],
    noReferenceMessage: 'Die Frage kann gerade nicht geprüft werden.',
};

export const question8: NumericQuestion = {
    questionId: 'w3-heat-8-f-aus-steigung',
    question: 'Ein (simulierter) Zylinder von $V = 2{,}5\\,\\text{L}$ ergibt die Steigung $\\Delta p/\\Delta Q = 140\\,\\text{Pa}/\\text{J}$. Welches $f$ folgt daraus, wenn Sie $\\Delta V$ zunächst vernachlässigen?',
    unit: '',
    unitText: '',
    tolerance: 0.03,
    correctAnswerText: 'f = 2/(V · Steigung) mit V in m³',
    containerId: 'question8-container',
    successMessage: '$f = 2/(V \\cdot \\Delta p/\\Delta Q) = 2/(0{,}0025\\,\\text{m}^3 \\cdot 140\\,\\text{Pa/J})$, etwas über 5.',
    incorrectMessage: 'Lösen Sie $\\Delta p = 2\\Delta Q/(fV)$ nach $f$ auf und setzen Sie die Steigung ein.',
    slipHints: [
        { factor: 0.001, message: 'Das Volumen gehört in Kubikmetern in die Formel: $2{,}5\\,\\text{L} = 0{,}0025\\,\\text{m}^3$.' },
        { factor: 0.5, message: 'Der Faktor 2 aus $U = \\frac{f}{2}nRT$ fehlt.' },
    ],
    noReferenceMessage: 'Die Frage kann gerade nicht geprüft werden.',
};

export const question9: SingleChoiceQuestion = {
    questionId: 'w3-heat-9-korrektur',
    question: 'Sie berücksichtigen nun $\\Delta V$ mit Gl. 5.3. Wie ändert sich $f$?',
    options: [
        { value: 'answer1', label: 'Es wird kleiner: Ein Teil der Wärme ging als Arbeit an das Wasser, und das größere Volumen dämpft den Druckanstieg.' },
        { value: 'answer2', label: 'Es wird größer, weil zum Nenner $p\\Delta V$ hinzukommt.' },
        { value: 'answer3', label: 'Gar nicht, $\\Delta V$ ist viel kleiner als $V$.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question9-container',
    successMessage: 'In Gl. 5.3 wird der Zähler kleiner und der Nenner größer. Ohne Korrektur erscheint der Druckanstieg zu klein und $f$ zu groß; hier um einige Prozent.',
    incorrectMessage: 'Vergleichen Sie Gl. 5.3 mit $\\Delta p = 2\\Delta Q/(fV)$: Was ändert sich im Zähler, was im Nenner?',
    answerFeedback: {
        answer2: 'Der Nenner wird größer, ja. Was macht ein größerer Nenner mit dem Bruch, und was geschieht zugleich im Zähler?',
        answer3: 'Verglichen wird nicht $\\Delta V$ mit $V$, sondern $p\\Delta V$ mit $V\\Delta p$. Wie groß ist das Verhältnis bei $\\Delta p$ von gut hundert Pascal?',
    },
};
