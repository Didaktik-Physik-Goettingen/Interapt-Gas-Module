import { MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'w4-measurement-1-reihenfolge',
    question: 'In welcher Reihenfolge führen Sie einen Schuss in Teil B aus?',
    options: [
        { value: 'answer1', label: 'Ventil schließen, laden, entladen, Maximum ablesen, Ventil öffnen und warten.' },
        { value: 'answer2', label: 'Laden, entladen, Ventil schließen, Maximum ablesen.' },
        { value: 'answer3', label: 'Ventil schließen, laden, entladen, nach einer Minute ablesen, Ventil öffnen.' },
        { value: 'answer4', label: 'Laden, Ventil öffnen, entladen, Maximum ablesen, Ventil schließen.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Geschlossen während des Schusses, abgelesen im Maximum, geöffnet zum Ausgleich vor dem nächsten.',
    incorrectMessage: 'Gehen Sie die Seite „Der Druckstoß“ noch einmal durch: Wann muss das Ventil zu sein, wann wird abgelesen?',
    answerFeedback: {
        answer2: 'Ist das Ventil beim Entladen schon zu? Was geschieht mit dem Druckstoß, wenn nicht?',
        answer3: 'Nach einer Minute hat die Luft ihre Wärme längst an die Wände abgegeben. Wann ist der Ausschlag am größten?',
        answer4: 'Bei offenem Ventil gleicht sich der Druck sofort aus. Wann muss es geschlossen sein?',
    },
};

export const question2: MultipleChoiceQuestion = {
    questionId: 'w4-measurement-2-viele-spannungen',
    question: 'Warum messen Sie bei vielen Spannungen und jede mehrfach, statt einmal bei der höchsten?',
    options: [
        { value: 'answer1', label: 'Aus vielen Punkten $\\Delta p(\\Delta Q)$ folgt eine Steigung, die zufällige Ablesefehler mittelt.' },
        { value: 'answer2', label: 'Ein Achsenabschnitt der Ausgleichsgeraden fängt einen Versatz auf, der eine Einzelmessung verfälschen würde.' },
        { value: 'answer3', label: 'Man sieht, ob $\\Delta p$ wirklich proportional zu $\\Delta Q$ ist.' },
        { value: 'answer4', label: 'Bei hohen Spannungen ist $\\Delta p$ nicht mehr proportional zu $\\Delta Q$, deshalb zählen nur die kleinen.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer3'],
    containerId: 'question2-container',
    successMessage: 'Die Ausgleichsgerade nutzt alle Messungen, prüft die Proportionalität und trennt eine Steigung von einem Versatz.',
    incompleteMessage: 'Denken Sie an die Auswertung: Was gewinnt man aus einer Geraden durch viele Punkte gegenüber einem einzelnen Punkt?',
    incorrectMessage: 'Denken Sie an die Auswertung: Was gewinnt man aus einer Geraden durch viele Punkte gegenüber einem einzelnen Punkt?',
    answerFeedback: {
        answer1: 'Was geschieht mit zufälligen Fehlern, wenn eine Gerade durch viele Punkte gelegt wird?',
        answer2: 'Was ist, wenn der Nullpunkt der Ablesung nicht genau stimmt: Ändert das die Steigung?',
        answer3: 'Woran sähe man, dass die Punkte nicht auf einer Geraden liegen?',
        answer4: 'In der Simulation lag $\\Delta p$ auch bei $500\\,\\text{V}$ noch auf der Geraden. Woran läge eine Abweichung, und würde man dann nur die kleinen Punkte nehmen?',
    },
};
