import { LabelingQuestion, MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: MultipleChoiceQuestion = {
    questionId: 'w1-setup-1-konstant',
    question: 'Was wird in den beiden Teilen des Versuchs (nahezu) konstant gehalten?',
    options: [
        { value: 'answer1', label: 'In Teil A das Volumen des Gases.' },
        { value: 'answer2', label: 'In Teil A der Druck des Gases.' },
        { value: 'answer3', label: 'In Teil B das Volumen des Gases; nur das Manometer ändert es ein wenig.' },
        { value: 'answer4', label: 'In Teil B die Temperatur des Gases.' },
        { value: 'answer5', label: 'In beiden Teilen die Gasmenge, solange gemessen wird.' },
    ],
    correctAnswers: ['answer1', 'answer3', 'answer5'],
    containerId: 'question1-container',
    successMessage: 'Beide Teile arbeiten isochor mit einer abgeschlossenen Gasmenge: Teil A misst $p(T)$, Teil B die Druckerhöhung durch zugeführte Wärme.',
    incompleteMessage: 'Fragen Sie für jeden Teil, was gemessen wird und was sich dabei ändern darf.',
    incorrectMessage: 'Fragen Sie für jeden Teil, was gemessen wird und was sich dabei ändern darf.',
    answerFeedback: {
        answer1: 'Die Kugel ist starr und das Manometer misst ohne Volumenänderung. Was bleibt also gleich?',
        answer2: 'Was lesen Sie in Teil A gegen die Temperatur ab?',
        answer3: 'Der Zylinder ist starr; was ändert sich in Teil B, wenn das Wasser im Manometer steigt?',
        answer4: 'Der Heizdraht erwärmt das Gas. Kann die Temperatur dabei gleich bleiben?',
        answer5: 'Die Kugel ist verschlossen, und in Teil B ist das Ventil während einer Messung zu. Kann Gas entweichen?',
    },
};

export const question2: LabelingQuestion = {
    questionId: 'w1-setup-2-aufbau-beschriften',
    question: 'Ordnen Sie den nummerierten Teilen ihre Bezeichnung zu.',
    imageSrc: 'assets/images/w1_setup/cylinder_beschriften.svg',
    imageAlt: 'Skizze von Teil B mit sieben nummerierten Bauteilen',
    options: [
        { value: 'zylinder', label: 'Zylinder mit Luft' },
        { value: 'draht', label: 'Heizdraht' },
        { value: 'ventil', label: 'Ventil (Belüftungsöffnung)' },
        { value: 'manometer', label: 'Wassermanometer' },
        { value: 'kondensator', label: 'Kondensator' },
        { value: 'schalter', label: 'Quecksilberschalter' },
        { value: 'quelle', label: 'Spannungsquelle mit Voltmeter' },
        { value: 'thermometer', label: 'Thermometer' },
        { value: 'heizplatte', label: 'Heizplatte' },
    ],
    correctLabels: ['zylinder', 'draht', 'ventil', 'manometer', 'kondensator', 'schalter', 'quelle'],
    markerFeedback: [
        'Das größte Teil: In ihm befindet sich das Gas, das erwärmt wird.',
        'Das Zickzack im Inneren wird vom Strom durchflossen und gibt Wärme ab.',
        'Oben am Zylinder: Es wird zwischen den Messungen geöffnet.',
        'Das U-förmige Rohr mit Flüssigkeit zeigt eine Druckdifferenz an.',
        'Zwei parallele Platten speichern die Energie bis zur Entladung.',
        'Ein gekipptes Röhrchen mit einem Tropfen Metall schließt den Stromkreis.',
        'Hier wird die Spannung eingestellt und abgelesen.',
    ],
    containerId: 'question2-container',
    successMessage: 'Alle Teile richtig zugeordnet. Die beschriftete Skizze steht nun unter der Aufgabe.',
    incorrectMessage: 'Einige Zuordnungen passen noch nicht. Die Hinweise beziehen sich auf die markierten Nummern.',
};

export const question3: SingleChoiceQuestion = {
    questionId: 'w1-setup-3-wassermanometer',
    question: 'Was zeigt das Wassermanometer in Teil B an?',
    options: [
        { value: 'answer1', label: 'Den Unterschied zwischen dem Druck im Zylinder und dem Luftdruck im Raum, als Höhenunterschied der Wassersäulen.' },
        { value: 'answer2', label: 'Den absoluten Druck im Zylinder.' },
        { value: 'answer3', label: 'Die Temperatur der Luft im Zylinder.' },
        { value: 'answer4', label: 'Die Energie, die der Kondensator abgegeben hat.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Ein Schenkel ist mit dem Zylinder verbunden, der andere zum Raum offen. Der Höhenunterschied $\\Delta h$ gibt $\\Delta p = \\rho g \\Delta h$.',
    incorrectMessage: 'Womit ist der eine Schenkel verbunden, womit der andere?',
    answerFeedback: {
        answer2: 'Der zweite Schenkel ist zum Raum offen. Was misst ein solches Manometer dann?',
        answer3: 'Ein Manometer misst einen Druck. Die Temperatur des Gases sehen Sie im Versuch nicht direkt.',
        answer4: 'Die Energie folgt aus der Spannung und der Kapazität. Was misst das Rohr mit Wasser?',
    },
};
