import { MultipleChoiceQuestion, NumericQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'k3-clement-1-delta-h-faellt',
    question: 'Warum fällt $\\Delta h$ nach dem Pumpen noch eine Weile, obwohl das Ventil dicht ist?',
    options: [
        { value: 'answer1', label: 'Die beim Pumpen erwärmte Luft kühlt auf Zimmertemperatur ab; bei konstantem Volumen sinkt ihr Druck.' },
        { value: 'answer2', label: 'Durch das Ventil entweicht langsam Luft.' },
        { value: 'answer3', label: 'Das Öl im Manometer braucht so lange, um nachzulaufen.' },
        { value: 'answer4', label: 'Die Luft löst sich im Öl.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Zusammendrücken erwärmt die Luft. Erst nach dem Temperaturausgleich hat sie $T_0$, und erst dann ist $\\Delta h_1$ der Überdruck von Zustand a.',
    incorrectMessage: 'Schalten Sie „Gastemperatur“ ein und beobachten Sie sie nach dem Pumpen.',
    answerFeedback: {
        answer2: 'Im Modell ist die Flasche dicht, und trotzdem fällt $\\Delta h$. Was tut die Temperatur der Luft dabei?',
        answer3: 'Das Öl folgt in Bruchteilen einer Sekunde. Das Fallen dauert viel länger: Was ändert sich so langsam?',
        answer4: 'Mit Gasen im Öl hat das nichts zu tun. Was geschieht mit Luft, die man zusammengedrückt hat?',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'k3-clement-2-dichte',
    question: 'Warum brauchen Sie für $\\kappa$ die Dichte des Öls nicht?',
    options: [
        { value: 'answer1', label: 'In Gl. 6.16 steht ein Verhältnis von Druckdifferenzen; $\\rho g$ kürzt sich heraus.' },
        { value: 'answer2', label: 'Weil Öl dieselbe Dichte hat wie Wasser.' },
        { value: 'answer3', label: 'Weil die Dichte am Versuchsplatz angegeben ist.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: '$\\Delta p_1/(\\Delta p_1 - \\Delta p_2) = \\rho g\\Delta h_1/(\\rho g\\Delta h_1 - \\rho g\\Delta h_2)$: Es bleiben nur die Höhen.',
    incorrectMessage: 'Setzen Sie $\\Delta p = \\rho g \\Delta h$ in Gl. 6.14 ein.',
    answerFeedback: {
        answer2: 'Öl ist leichter als Wasser. Doch selbst dann: Wo stünde die Dichte in Gl. 6.16?',
        answer3: 'Ob sie angegeben ist oder nicht: Kommt sie in Gl. 6.16 vor?',
    },
};

export const question3: SingleChoiceQuestion = {
    questionId: 'k3-clement-3-kaelter',
    question: 'Ist die Luft in der Flasche direkt nach dem Schließen des Ventils kälter oder wärmer als der Raum?',
    options: [
        { value: 'answer1', label: 'Kälter: Sie hat sich beim Ausströmen adiabatisch ausgedehnt.' },
        { value: 'answer2', label: 'Gleich warm: Sie war ja vorher auf Zimmertemperatur.' },
        { value: 'answer3', label: 'Wärmer: Durch das Ventil ist warme Raumluft hineingekommen.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Die Luft in der Flasche hat die ausströmende Luft hinausgeschoben, also Arbeit verrichtet, ohne Wärme zu bekommen: Sie ist kälter, um $\\Delta T$.',
    incorrectMessage: 'Welche Art von Zustandsänderung macht die Luft, die in der Flasche bleibt, beim kurzen Öffnen?',
    answerFeedback: {
        answer2: 'Vorher ja. Was hat sich beim Öffnen an ihrem Volumen geändert, und kam dabei Wärme nach?',
        answer3: 'Bei Überdruck strömt Luft hinaus, nicht hinein. Was geschieht mit der Luft, die bleibt?',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 'k3-clement-4-delta-h-steigt',
    question: 'Warum steigt $\\Delta h$ nach dem Schließen wieder an?',
    options: [
        { value: 'answer1', label: 'Die kalte Luft erwärmt sich bei konstantem Volumen auf Zimmertemperatur; ihr Druck steigt.' },
        { value: 'answer2', label: 'Durch das geschlossene Ventil strömt noch Luft nach.' },
        { value: 'answer3', label: 'Das Öl schwingt nach dem Öffnen zurück.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Das ist die Isochore c → d. Der Anstieg auf $\\Delta h_2$ zeigt, wie stark sich die Luft beim Öffnen abgekühlt hatte.',
    incorrectMessage: 'Was geschieht mit dem Druck einer Gasmenge in festem Volumen, die sich erwärmt?',
    answerFeedback: {
        answer2: 'Das Ventil ist zu, und draußen ist der Druck nicht höher als drinnen. Was ändert sich stattdessen an der Luft?',
        answer3: 'Das Öl kommt in Bruchteilen einer Sekunde zur Ruhe, der Anstieg dauert viel länger. Was ändert sich so langsam?',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'k3-clement-5-weg',
    question: 'Welcher Weg beschreibt die Luft, die vor dem Öffnen in der Flasche ist, im $p$-$V$-Diagramm?',
    options: [
        { value: 'answer1', label: 'a → b auf der Adiabate bis zum Druck $b$; dann bei festem Volumen hinauf bis zur Isotherme durch a.' },
        { value: 'answer2', label: 'a → b auf der Isotherme bis zum Druck $b$; dann bei festem Volumen hinauf.' },
        { value: 'answer3', label: 'a → b auf der Adiabate; dann bei festem Druck zurück zum Volumen $V_0$.' },
        { value: 'answer4', label: 'Nur senkrecht nach unten und wieder hinauf, weil die Flasche ihr Volumen behält.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Adiabatisch hinaus, isochor wieder warm. Weil a und d dieselbe Temperatur haben, endet der Weg auf der Isotherme durch a. Prüfen Sie es gleich in der Simulation.',
    incorrectMessage: 'Gehen Sie die Schritte durch: Wie dehnt sich die Luft beim kurzen Öffnen aus, und was tut sie, nachdem das Ventil zu ist?',
    answerFeedback: {
        answer2: 'Isotherm hieße: Die Wärme kommt während der Ausdehnung nach. Hat sie dafür in einer Zehntelsekunde Zeit?',
        answer3: 'Nach dem Schließen ist das Volumen fest, und der Druck steigt. Was für ein Weg ist das?',
        answer4: 'Die Flasche behält ihr Volumen, aber die Luft, die vorher in ihr war, dehnt sich aus: Ein Teil verlässt die Flasche.',
    },
};

export const question6: SingleChoiceQuestion = {
    questionId: 'k3-clement-6-poisson',
    question: 'Schritt 1: Welche Gleichung gilt für den Übergang a → b?',
    options: [
        { value: 'answer1', label: '$(b + \\Delta p_1)\\,V_0^\\kappa = b\\,(V_0 + \\Delta V)^\\kappa$' },
        { value: 'answer2', label: '$(b + \\Delta p_1)\\,V_0 = b\\,(V_0 + \\Delta V)$' },
        { value: 'answer3', label: '$(b + \\Delta p_1)/T_0 = b/T_0$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question6-container',
    successMessage: 'Die Poisson-Gleichung $pV^\\kappa = \\text{const}$, Gl. 6.8.',
    incorrectMessage: 'Welche Gleichung beschreibt eine adiabatische Zustandsänderung?',
    answerFeedback: {
        answer2: 'Das wäre die Isotherme, $pV = \\text{const}$. Ist a → b isotherm?',
        answer3: 'Das wäre eine Isochore ohne Temperaturänderung. Bleiben bei a → b Volumen und Temperatur gleich?',
    },
};

export const question7: SingleChoiceQuestion = {
    questionId: 'k3-clement-7-isochore',
    question: 'Schritt 2: Welche Gleichung verbindet die Zustände c und d?',
    options: [
        { value: 'answer1', label: '$\\dfrac{b}{b + \\Delta p_2} = \\dfrac{T_0 - \\Delta T}{T_0}$' },
        { value: 'answer2', label: '$b\\,V_0^\\kappa = (b + \\Delta p_2)\\,V_0^\\kappa$' },
        { value: 'answer3', label: '$\\dfrac{b}{b + \\Delta p_2} = \\dfrac{V_0}{V_0 + \\Delta V}$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question7-container',
    successMessage: 'Bei festem Volumen und fester Gasmenge ist $p \\propto T$, Gl. 6.13.',
    incorrectMessage: 'Was bleibt von c nach d gleich, und was ändert sich?',
    answerFeedback: {
        answer2: 'Hier stünde $b = b + \\Delta p_2$. Was ändert sich zwischen c und d, wenn nicht das Volumen?',
        answer3: 'Zwischen c und d ändert sich das Volumen nicht. Welche Größe ändert sich mit dem Druck?',
    },
};

export const question8: NumericQuestion = {
    questionId: 'k3-clement-8-kappa',
    question: 'Eine (simulierte) Messung ergibt $\\Delta h_1 = 16{,}6\\,\\text{cm}$ und $\\Delta h_2 = 4{,}7\\,\\text{cm}$. Welches $\\kappa$ folgt aus Gl. 6.16?',
    unit: '',
    unitText: '',
    tolerance: 0.01,
    correctAnswerText: 'κ = Δh₁/(Δh₁ − Δh₂)',
    containerId: 'question8-container',
    successMessage: '$16{,}6/(16{,}6 - 4{,}7) = 16{,}6/11{,}9 \\approx 1{,}39$.',
    incorrectMessage: 'Setzen Sie in $\\kappa = \\Delta h_1/(\\Delta h_1 - \\Delta h_2)$ ein.',
    slipHints: [
        { factor: (16.6 / 4.7) / (16.6 / 11.9), message: 'Im Nenner steht die Differenz $\\Delta h_1 - \\Delta h_2$, nicht $\\Delta h_2$.' },
        { factor: (11.9 / 16.6) / (16.6 / 11.9), message: 'Der Bruch steht umgekehrt: $\\Delta h_1$ gehört in den Zähler.' },
    ],
    noReferenceMessage: 'Die Frage kann gerade nicht geprüft werden.',
};

export const question9: SingleChoiceQuestion = {
    questionId: 'k3-clement-9-erwartung',
    question: 'Vorhersage: Das Ventil bleibt deutlich länger offen. Wird $\\Delta h_2$ größer oder kleiner?',
    options: [
        { value: 'answer1', label: 'Kleiner.' },
        { value: 'answer2', label: 'Größer.' },
        { value: 'answer3', label: 'Gleich, denn der Druck ist ohnehin auf $b$ gefallen.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question9-container',
    successMessage: 'Bei offenem Ventil wärmt sich die Luft schon an den Wänden, und es strömt weiter Luft hinaus. Prüfen Sie es gleich in der Simulation.',
    incorrectMessage: 'Was tut die kalte Luft, solange das Ventil offen bleibt?',
    answerFeedback: {
        answer2: 'Solange das Ventil offen ist, bleibt der Druck bei $b$. Was geschieht in dieser Zeit mit der kalten Luft, und wohin geht dabei ein Teil von ihr?',
        answer3: 'Der Druck ist gleich, aber die Luft beginnt sich bei offenem Ventil zu erwärmen. Bleibt dann gleich viel Luft in der Flasche?',
    },
};

export const question10: MultipleChoiceQuestion = {
    questionId: 'k3-clement-10-oeffnungszeit',
    question: 'Welche Aussagen über die Öffnungszeit treffen zu?',
    options: [
        { value: 'answer1', label: 'Bei längerer Öffnung fällt $\\Delta h_2$ kleiner aus, und $\\kappa$ aus Gl. 6.16 wird zu klein.' },
        { value: 'answer2', label: 'Bei sehr langer Öffnung strebt $\\kappa$ aus Gl. 6.16 gegen 1, den Wert einer isothermen Änderung.' },
        { value: 'answer3', label: 'Schließt das Ventil, bevor der Druck $b$ erreicht hat, fällt $\\kappa$ zu groß aus.' },
        { value: 'answer4', label: 'Je länger die Öffnung, desto vollständiger die adiabatische Ausdehnung und desto genauer $\\kappa$.' },
        { value: 'answer5', label: 'Die Öffnungszeit spielt keine Rolle, solange man nach dem Schließen lange genug wartet.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer3'],
    containerId: 'question10-container',
    successMessage: 'Die kürzeste Öffnung, die den Druck noch vollständig ausgleicht, kommt der adiabatischen Ausdehnung am nächsten.',
    incompleteMessage: 'Vergleichen Sie im Diagramm $\\kappa$ gegen die Öffnungszeit die kürzesten mit den längsten Öffnungen.',
    incorrectMessage: 'Vergleichen Sie im Diagramm $\\kappa$ gegen die Öffnungszeit die kürzesten mit den längsten Öffnungen.',
    answerFeedback: {
        answer1: 'Wie lagen die Punkte bei 5 oder 10 Sekunden gegenüber denen bei einer Zehntelsekunde?',
        answer2: 'Was ist $\\kappa$ aus Gl. 6.16, wenn $\\Delta h_2$ gegen null geht?',
        answer3: 'Was misst man als $\\Delta h_2$, wenn beim Schließen noch ein Rest Überdruck in der Flasche ist?',
        answer4: 'Die Ausdehnung ist nach einer Zehntelsekunde fertig. Was geschieht danach, solange das Ventil offen bleibt?',
        answer5: 'Das Warten nach dem Schließen gleicht die Temperatur aus, aber die Luft, die bei offenem Ventil hinausströmte, ist weg.',
    },
};
