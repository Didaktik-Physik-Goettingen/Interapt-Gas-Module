import { LabelingQuestion, MultipleChoiceQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: MultipleChoiceQuestion = {
    questionId: 'k1-setup-1-messgroessen',
    question: 'Was messen Sie in Versuch 6, um $\\kappa$ zu bestimmen?',
    options: [
        { value: 'answer1', label: 'In Teil A die Schwingungsdauer des Körpers, über viele Schwingungen gezählt.' },
        { value: 'answer2', label: 'In Teil A die Amplitude der Schwingung, aus der $\\kappa$ folgt.' },
        { value: 'answer3', label: 'In Teil B zwei Überdrücke als Höhenunterschiede $\\Delta h_1$ und $\\Delta h_2$ am Ölmanometer.' },
        { value: 'answer4', label: 'In Teil B die Temperatur des Gases vor und nach dem Öffnen.' },
    ],
    correctAnswers: ['answer1', 'answer3'],
    containerId: 'question1-container',
    successMessage: 'Rüchardt misst eine Zeit, Clément-Desormes zwei Höhen. Die Temperatur des Gases misst in Versuch 6 niemand.',
    incompleteMessage: 'Welche Anzeige liefert der Zähler an der Lichtschranke, welche das Ölmanometer?',
    incorrectMessage: 'Welche Anzeige liefert der Zähler an der Lichtschranke, welche das Ölmanometer?',
    answerFeedback: {
        answer1: 'Was zählt der Zähler an der Lichtschranke?',
        answer2: 'Die Amplitude notieren Sie nur ungefähr. Was geht in die Formel für $\\kappa$ ein?',
        answer3: 'Was zeigt das Ölmanometer vor und nach dem Öffnen des Ventils?',
        answer4: 'Am Aufbau gibt es kein Thermometer im Gas. Was lesen Sie stattdessen ab?',
    },
};

export const question2: LabelingQuestion = {
    questionId: 'k1-setup-2-aufbau-beschriften',
    question: 'Ordnen Sie den nummerierten Teilen ihre Bezeichnung zu.',
    imageSrc: 'assets/images/k1_setup/ruechardt_beschriften.svg',
    imageAlt: 'Skizze von Rüchardts Aufbau mit acht nummerierten Bauteilen',
    options: [
        { value: 'kolben', label: 'Glaskolben' },
        { value: 'rohr', label: 'Glasrohr' },
        { value: 'koerper', label: 'Schwingkörper' },
        { value: 'schlitz', label: 'Schlitz (Austrittsöffnung)' },
        { value: 'lichtschranke', label: 'Lichtschranke' },
        { value: 'regler', label: 'Gasregulierventil' },
        { value: 'entlueftung', label: 'Entlüftungsventil' },
        { value: 'zaehler', label: 'Zähler' },
        { value: 'blasebalg', label: 'Blasebalg' },
        { value: 'manometer', label: 'Ölmanometer' },
    ],
    correctLabels: ['kolben', 'rohr', 'koerper', 'schlitz', 'lichtschranke', 'regler', 'entlueftung', 'zaehler'],
    markerFeedback: [
        'Das runde Gefäß unten enthält fast das ganze Gas.',
        'Das lange, dünne Teil, in dem sich etwas auf und ab bewegt.',
        'Das kleine dunkle Teil im Rohr schwingt auf dem Gas.',
        'Eine kleine Öffnung in der Wand des Rohrs, auf halber Höhe.',
        'Zwei kleine Kästchen beiderseits des Rohrs mit einem Lichtstrahl dazwischen.',
        'An der Leitung von der Gasversorgung: Damit wird der Zustrom eingestellt.',
        'Ein Ventil direkt am Kolben, zum schnellen Spülen beim Gaswechsel.',
        'Die Anzeige mit der Zeit für eine eingestellte Zahl von Schwingungen.',
    ],
    containerId: 'question2-container',
    successMessage: 'Alle Teile richtig zugeordnet. Die beschriftete Skizze steht nun unter der Aufgabe.',
    incorrectMessage: 'Einige Zuordnungen passen noch nicht. Die Hinweise beziehen sich auf die markierten Nummern.',
};

export const question3: SingleChoiceQuestion = {
    questionId: 'k1-setup-3-blasebalg',
    question: 'Wozu dient in Teil B der Blasebalg?',
    options: [
        { value: 'answer1', label: 'Er pumpt Luft in die Flasche und erzeugt einen kleinen Überdruck gegen den Luftdruck.' },
        { value: 'answer2', label: 'Er saugt Luft ab, damit in der Flasche ein Unterdruck entsteht.' },
        { value: 'answer3', label: 'Er kühlt die Flasche, damit das Gas Zimmertemperatur annimmt.' },
        { value: 'answer4', label: 'Er hält während der Messung einen gleichmäßigen Gasstrom aufrecht.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Der Blasebalg erzeugt den Überdruck $\\Delta p_1$; danach wird das Ventil zu ihm geschlossen.',
    incorrectMessage: 'Beobachten Sie im Video, was mit dem Ölmanometer geschieht, wenn gepumpt wird.',
    answerFeedback: {
        answer2: 'Steigt oder fällt der Ölspiegel auf der Seite der Flasche, wenn gepumpt wird?',
        answer3: 'Das Gas nimmt Zimmertemperatur durch Warten an. Was tut der Blasebalg mit dem Druck?',
        answer4: 'Ein gleichmäßiger Gasstrom gehört zu Teil A. In Teil B ist die Flasche während der Messung geschlossen.',
    },
};
