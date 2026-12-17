import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'k4-measurement-1-reihenfolge',
    question: 'In welcher Reihenfolge messen Sie in Teil B?',
    options: [
        { value: 'answer1', label: 'Pumpen, Ventil schließen, warten, $\\Delta h_1$ ablesen, kurz öffnen, warten, $\\Delta h_2$ ablesen.' },
        { value: 'answer2', label: 'Pumpen, Ventil schließen, sofort $\\Delta h_1$ ablesen, kurz öffnen, sofort $\\Delta h_2$ ablesen.' },
        { value: 'answer3', label: 'Pumpen, kurz öffnen, warten, $\\Delta h_1$ ablesen, warten, $\\Delta h_2$ ablesen.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Beide Ablesungen gehören zu Zuständen mit Zimmertemperatur, a und d: Deshalb wird vor beiden gewartet.',
    incorrectMessage: 'Zu welchen Zuständen gehören $\\Delta h_1$ und $\\Delta h_2$, und welche Temperatur hat die Luft dort?',
    answerFeedback: {
        answer2: 'Direkt nach dem Pumpen ist die Luft warm, direkt nach dem Öffnen kalt. Zu welcher Temperatur gehören a und d?',
        answer3: '$\\Delta h_1$ gehört zum Zustand vor dem Öffnen. Wann muss es also abgelesen sein?',
    },
};

export const question2: MultipleChoiceQuestion = {
    questionId: 'k4-measurement-2-gaswechsel',
    question: 'Welche Aussagen über den Gaswechsel in Teil A treffen zu?',
    options: [
        { value: 'answer1', label: 'Die Gruppen an einer Versorgung wechseln gleichzeitig, weil sich die Drücke in den verbundenen Leitungen beeinflussen.' },
        { value: 'answer2', label: 'Nach dem Wechsel wird etwa 3 Minuten bei offenem Entlüftungsventil gespült.' },
        { value: 'answer3', label: 'Die zentrale Gasversorgung stellen die Gruppen selbst um.' },
        { value: 'answer4', label: 'Ohne Spülen wäre der Austausch nur durch den Schlitz viel langsamer.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer4'],
    containerId: 'question2-container',
    successMessage: 'Gespült, gemeinsam gewechselt, und die Versorgung bleibt in der Hand des technischen Personals oder der Betreuung.',
    incompleteMessage: 'Lesen Sie den Abschnitt über den Gaswechsel auf der Seite zur Selbststeuerung noch einmal.',
    incorrectMessage: 'Lesen Sie den Abschnitt über den Gaswechsel auf der Seite zur Selbststeuerung noch einmal.',
    answerFeedback: {
        answer1: 'Was geschieht mit dem Druck in den Nachbarleitungen, wenn eine Gruppe allein umschaltet?',
        answer2: 'Wie lange und mit welchem Ventil wird nach dem Wechsel gespült?',
        answer3: 'Wer darf laut Skript die zentrale Gasversorgung bedienen?',
        answer4: 'Wie gelangt das alte Gas hinaus, wenn das Entlüftungsventil zu ist?',
    },
};
