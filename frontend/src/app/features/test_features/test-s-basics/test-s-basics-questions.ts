// The entry test (the plan's D6): five questions on the shared entry, 20 points each, single submission, 80 % to pass.
// IDs: test-s-basics-{n}-{description} (Pohl's pattern); stored in the database, so choose once.

export interface TestSingle {
    kind: 'single';
    questionId: string;
    question: string;
    questionInstruction: string;
    options: { value: string; label: string }[];
    correctAnswer: string;
    maxPoints: number;
    containerId: string;
}

export interface TestMultiple {
    kind: 'multiple';
    questionId: string;
    question: string;
    questionInstruction: string;
    options: { value: string; label: string }[];
    correctAnswers: string[];
    maxPoints: number;
    pointsPerCorrectClick: number;
    containerId: string;
}

export type TestQuestion = TestSingle | TestMultiple;

export const TEST_QUESTIONS: TestQuestion[] = [
    {
        kind: 'single',
        questionId: 'test-s-basics-1-isochor',
        question: 'Ein ideales Gas wird bei konstantem Volumen von $300\\,\\text{K}$ auf $450\\,\\text{K}$ erwärmt. Was geschieht mit seinem Druck?',
        questionInstruction: 'Frage 1 von 5 (20 Punkte): Zustandsgleichung',
        options: [
            { value: 'answer1', label: 'Er steigt auf das 1,5-Fache.' },
            { value: 'answer2', label: 'Er bleibt gleich.' },
            { value: 'answer3', label: 'Er steigt auf das 2,25-Fache.' },
            { value: 'answer4', label: 'Er steigt um $150\\,\\text{hPa}$.' },
        ],
        correctAnswer: 'answer1',
        maxPoints: 20,
        containerId: 'test-question1-container',
    },
    {
        kind: 'multiple',
        questionId: 'test-s-basics-2-freiheitsgrade',
        question: 'Welche Aussagen über Freiheitsgrade bei Zimmertemperatur treffen zu?',
        questionInstruction: 'Frage 2 von 5 (20 Punkte): Freiheitsgrade',
        options: [
            { value: 'answer1', label: 'Helium hat $f = 3$.' },
            { value: 'answer2', label: 'Stickstoff $\\text{N}_2$ hat $f = 5$.' },
            { value: 'answer3', label: 'Die Drehung einer Hantel um ihre eigene Achse zählt als Freiheitsgrad.' },
            { value: 'answer4', label: 'Jeder Freiheitsgrad nimmt im Mittel $\\frac{1}{2}k_BT$ pro Molekül auf.' },
            { value: 'answer5', label: 'Ein Gas mit mehr Freiheitsgraden erwärmt sich bei derselben Energie stärker.' },
        ],
        correctAnswers: ['answer1', 'answer2', 'answer4'],
        maxPoints: 20,
        pointsPerCorrectClick: 4,
        containerId: 'test-question2-container',
    },
    {
        kind: 'single',
        questionId: 'test-s-basics-3-cp-cv',
        question: 'Warum ist die molare Wärmekapazität bei konstantem Druck größer als bei konstantem Volumen?',
        questionInstruction: 'Frage 3 von 5 (20 Punkte): Wärmekapazitäten',
        options: [
            { value: 'answer1', label: 'Bei konstantem Druck dehnt sich das Gas aus und gibt einen Teil der Wärme als Arbeit ab.' },
            { value: 'answer2', label: 'Bei konstantem Druck stoßen die Moleküle häufiger auf die Wände.' },
            { value: 'answer3', label: 'Bei konstantem Volumen kann das Gas keine Wärme aufnehmen.' },
            { value: 'answer4', label: 'Bei konstantem Druck sind zusätzliche Freiheitsgrade angeregt.' },
        ],
        correctAnswer: 'answer1',
        maxPoints: 20,
        containerId: 'test-question3-container',
    },
    {
        kind: 'single',
        questionId: 'test-s-basics-4-adiabatisch',
        question: 'Ein Gas dehnt sich in einem wärmeisolierten Behälter langsam aus. Was geschieht?',
        questionInstruction: 'Frage 4 von 5 (20 Punkte): Adiabatische Zustandsänderung',
        options: [
            { value: 'answer1', label: 'Es kühlt ab, weil es Arbeit verrichtet und keine Wärme nachkommt.' },
            { value: 'answer2', label: 'Seine Temperatur bleibt gleich, weil die Ausdehnung langsam ist.' },
            { value: 'answer3', label: 'Es erwärmt sich, weil die Isolierung die Wärme hält.' },
            { value: 'answer4', label: 'Seine Temperatur bleibt gleich, weil keine Wärme zu- oder abgeführt wird.' },
        ],
        correctAnswer: 'answer1',
        maxPoints: 20,
        containerId: 'test-question4-container',
    },
    {
        kind: 'single',
        questionId: 'test-s-basics-5-kappa',
        question: 'Welchen Adiabatenexponenten $\\kappa = c_p/c_V$ hat ein ideales Gas aus einzelnen Atomen?',
        questionInstruction: 'Frage 5 von 5 (20 Punkte): Adiabatenexponent',
        options: [
            { value: 'answer1', label: '$5/3$' },
            { value: 'answer2', label: '$7/5$' },
            { value: 'answer3', label: '$4/3$' },
            { value: 'answer4', label: '$1$' },
        ],
        correctAnswer: 'answer1',
        maxPoints: 20,
        containerId: 'test-question5-container',
    },
];
