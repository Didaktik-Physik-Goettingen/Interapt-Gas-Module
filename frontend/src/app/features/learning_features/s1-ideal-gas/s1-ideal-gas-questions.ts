import { ImageChoiceQuestion, MultipleChoiceQuestion, NumericQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 's1-ideal-gas-1-temperatur-verdoppelt',
    question: 'Ein Gas in einem festen Behälter wird von $300\\,\\text{K}$ auf $600\\,\\text{K}$ erwärmt. Was geschieht mit dem Druck?',
    options: [
        { value: 'answer1', label: 'Er verdoppelt sich.' },
        { value: 'answer2', label: 'Er bleibt gleich, weil sich das Volumen nicht ändert.' },
        { value: 'answer3', label: 'Er vervierfacht sich, weil die Geschwindigkeit quadratisch in die Energie eingeht.' },
        { value: 'answer4', label: 'Er steigt um den Faktor $\\sqrt{2}$.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Bei festem Volumen ist $p \\propto T$. Die Moleküle haben doppelt so viel Bewegungsenergie: Sie treffen um den Faktor $\\sqrt{2}$ häufiger und übertragen pro Stoß $\\sqrt{2}$-mal so viel Impuls, zusammen das Doppelte.',
    incorrectMessage: 'Vergleichen Sie den Druck in der Simulation bei zwei Wandtemperaturen.',
    answerFeedback: {
        answer2: 'Das Volumen bleibt gleich, aber die Moleküle werden schneller. Wie wirkt sich das auf die Stöße gegen die Wand aus?',
        answer3: 'Die Energie wächst mit $v^2$, ja. Wie hängt der Druck mit der mittleren Energie der Moleküle zusammen?',
        answer4: 'Um $\\sqrt{2}$ wachsen die Geschwindigkeiten. Bedenken Sie zwei Effekte: wie oft ein Molekül trifft und wie viel Impuls es dabei überträgt.',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 's1-ideal-gas-2-volumen-halbiert',
    question: 'Das Volumen wird bei gleicher Temperatur halbiert. Was geschieht mit dem Druck?',
    options: [
        { value: 'answer1', label: 'Er verdoppelt sich: Doppelt so viele Moleküle pro Volumen treffen auf jedes Stück Wand, jeder Stoß ist gleich heftig.' },
        { value: 'answer2', label: 'Er bleibt gleich: Es sind dieselben Moleküle mit derselben Geschwindigkeit.' },
        { value: 'answer3', label: 'Er halbiert sich: Die Wandfläche wird kleiner.' },
        { value: 'answer4', label: 'Er vervierfacht sich: Die Moleküle stoßen auch untereinander doppelt so oft.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Bei fester Temperatur ist $pV = \\text{const}$ (Boyle-Mariotte). Die Moleküle sind gleich schnell, aber dichter gepackt und treffen häufiger auf die Wand.',
    incorrectMessage: 'Stellen Sie in der Simulation ein kleineres Volumen ein und vergleichen Sie den Druck.',
    answerFeedback: {
        answer2: 'Die Geschwindigkeit bleibt, aber wie oft trifft ein Molekül die Wand, wenn der Kasten kleiner ist?',
        answer3: 'Weniger Wandfläche heißt weniger Treffer insgesamt. Der Druck ist aber Kraft pro Fläche: Wie viele Treffer bekommt ein gleich großes Stück Wand?',
        answer4: 'Stöße der Moleküle untereinander ändern den Druck auf die Wand nicht, sie verteilen nur die Energie. Was zählt, sind die Treffer auf die Wand.',
    },
};

export const question3: NumericQuestion = {
    questionId: 's1-ideal-gas-3-stoffmenge',
    question: 'Ein Gefäß von $10\\,\\text{L}$ enthält Luft bei $20\\,^\\circ\\text{C}$ und $1013\\,\\text{hPa}$. Wie groß ist die Stoffmenge $n$?',
    unit: 'mol',
    unitText: 'mol',
    tolerance: 0.03,
    correctAnswerText: 'n = pV/(RT) mit p in Pa, V in m³ und T in K',
    containerId: 'question3-container',
    successMessage: 'Mit $p = 1{,}013 \\cdot 10^5\\,\\text{Pa}$, $V = 0{,}010\\,\\text{m}^3$ und $T = 293{,}15\\,\\text{K}$ ergibt sich $n = pV/(RT)$, gut vier Zehntel Mol.',
    incorrectMessage: 'Rechnen Sie alle Größen in SI-Einheiten um und lösen Sie $pV = nRT$ nach $n$ auf.',
    slipHints: [
        { factor: 293.15 / 20, message: 'Die Temperatur muss in Kelvin eingesetzt werden, nicht in °C.' },
        { factor: 1000, message: 'Ein Liter ist $10^{-3}\\,\\text{m}^3$.' },
        { factor: 0.01, message: 'Ein Hektopascal sind $100\\,\\text{Pa}$.' },
    ],
    noReferenceMessage: 'Die Frage kann gerade nicht geprüft werden.',
};

export const question4: MultipleChoiceQuestion = {
    questionId: 's1-ideal-gas-4-konstanten',
    question: 'Welche Aussagen über die Zustandsgleichung treffen zu?',
    options: [
        { value: 'answer1', label: '$pV = nRT$ und $pV = Nk_BT$ sind dieselbe Gleichung, einmal pro Mol, einmal pro Teilchen geschrieben.' },
        { value: 'answer2', label: 'Die Gaskonstante ist die Boltzmann-Konstante, auf ein Mol umgerechnet: $R = N_A k_B$.' },
        { value: 'answer3', label: 'Wenn man nur Verhältnisse bildet, darf man die Temperatur in °C einsetzen.' },
        { value: 'answer4', label: 'Bei gleichem Druck, gleicher Temperatur und gleichem Volumen enthalten alle idealen Gase gleich viele Teilchen.' },
        { value: 'answer5', label: 'Ein Gas aus schwereren Molekülen hat bei gleichem $n$, $V$ und $T$ einen höheren Druck.' },
    ],
    correctAnswers: ['answer1', 'answer2', 'answer4'],
    containerId: 'question4-container',
    successMessage: 'Die Gleichung hängt nicht davon ab, woraus das Gas besteht: Bei gleichem $p$, $V$ und $T$ sind es gleich viele Teilchen (Avogadro). Und die Temperatur steht immer in Kelvin darin, auch in Verhältnissen.',
    incompleteMessage: 'Gehen Sie von $N = nN_A$ aus und prüfen Sie jede Aussage an $pV = Nk_BT$.',
    incorrectMessage: 'Gehen Sie von $N = nN_A$ aus und prüfen Sie jede Aussage an $pV = Nk_BT$.',
    answerFeedback: {
        answer1: 'Setzen Sie $N = nN_A$ in $pV = Nk_BT$ ein. Was erhalten Sie?',
        answer2: 'Vergleichen Sie $nR$ und $Nk_B$ für dieselbe Gasmenge.',
        answer3: 'Ist $40\\,^\\circ\\text{C}$ doppelt so warm wie $20\\,^\\circ\\text{C}$? Rechnen Sie beide Temperaturen in Kelvin um.',
        answer4: 'Lösen Sie $pV = Nk_BT$ nach $N$ auf. Kommt darin etwas vor, das vom Gas abhängt?',
        answer5: 'Schwerere Moleküle sind bei gleicher Temperatur langsamer. Kommt die Masse in $pV = Nk_BT$ vor?',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 's1-ideal-gas-5-temperatur-aus-pv',
    question: 'Ein Gas wird so zusammengedrückt, dass sich sein Volumen halbiert und sein Druck verdreifacht. Was geschieht mit der absoluten Temperatur?',
    options: [
        { value: 'answer1', label: 'Sie steigt auf das 1,5-Fache.' },
        { value: 'answer2', label: 'Sie bleibt gleich, weil sich Druck und Volumen gegenläufig ändern.' },
        { value: 'answer3', label: 'Sie verdreifacht sich.' },
        { value: 'answer4', label: 'Sie steigt auf das 6-Fache.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: '$T = pV/(nR)$: Das Produkt $pV$ steigt auf $3 \\cdot \\frac{1}{2} = 1{,}5$, also auch $T$.',
    incorrectMessage: 'Bilden Sie das Verhältnis $T_2/T_1 = (p_2V_2)/(p_1V_1)$.',
    answerFeedback: {
        answer2: 'Gegenläufig ja, aber nicht im gleichen Verhältnis. Was macht das Produkt $pV$?',
        answer3: 'Das gälte bei gleichem Volumen. Hier ändert sich auch $V$.',
        answer4: 'Prüfen Sie, ob das Volumen im Produkt $pV$ multipliziert oder geteilt wird.',
    },
};

export const question6: ImageChoiceQuestion = {
    questionId: 's1-ideal-gas-6-isochore',
    question: 'Ein Gas wird bei konstantem Volumen erwärmt. Welches Diagramm zeigt den Weg?',
    options: [
        { value: 'answer1', imageSrc: 'assets/images/s1_ideal_gas/frage_a.svg', label: 'A', alt: 'Waagerechter Pfeil nach rechts' },
        { value: 'answer2', imageSrc: 'assets/images/s1_ideal_gas/frage_b.svg', label: 'B', alt: 'Senkrechter Pfeil nach oben' },
        { value: 'answer3', imageSrc: 'assets/images/s1_ideal_gas/frage_c.svg', label: 'C', alt: 'Senkrechter Pfeil nach unten' },
    ],
    correctAnswers: ['answer2'],
    containerId: 'question6-container',
    successMessage: 'Bei konstantem Volumen bleibt der Punkt auf derselben Senkrechten, und mit $p \\propto T$ steigt der Druck beim Erwärmen.',
    incompleteMessage: 'Was bleibt auf dem Weg gleich, und was nimmt beim Erwärmen zu?',
    incorrectMessage: 'Was bleibt auf dem Weg gleich, und was nimmt beim Erwärmen zu?',
    answerFeedback: {
        answer1: 'Hier ändert sich das Volumen bei konstantem Druck: eine Isobare.',
        answer2: 'Welcher Weg hält das Volumen fest?',
        answer3: 'Das Volumen bleibt hier gleich, aber was macht der Druck, wenn das Gas wärmer wird?',
    },
};

export const question7: SingleChoiceQuestion = {
    questionId: 's1-ideal-gas-7-arbeit',
    question: 'Ein Gas dehnt sich isotherm von $V_1$ auf $V_2 = 2V_1$ aus. Welche Aussage über die Arbeit stimmt, so wie das Skript sie zählt?',
    options: [
        { value: 'answer1', label: 'Das Gas verrichtet Arbeit, $W > 0$; sie ist die Fläche unter der Isotherme zwischen $V_1$ und $V_2$.' },
        { value: 'answer2', label: '$W = p\\,(V_2 - V_1)$ mit dem Druck am Anfang.' },
        { value: 'answer3', label: '$W < 0$, weil der Druck dabei sinkt.' },
        { value: 'answer4', label: '$W = 0$, weil die Temperatur gleich bleibt.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question7-container',
    successMessage: 'Bei einer Ausdehnung schiebt das Gas seine Umgebung weg, $dW = p\\,dV > 0$. Weil der Druck dabei fällt, ist die Arbeit die Fläche unter der Kurve, nicht ein Rechteck.',
    incorrectMessage: 'Schauen Sie auf das Vorzeichen von $dV$ und darauf, was der Druck unterwegs tut.',
    answerFeedback: {
        answer2: 'Das gälte bei konstantem Druck. Auf der Isotherme fällt der Druck unterwegs. Welche Fläche ist dann die Arbeit?',
        answer3: 'Das Vorzeichen folgt aus $dV$, nicht aus der Änderung des Drucks. Wird das Volumen größer oder kleiner?',
        answer4: 'Gleiche Temperatur heißt gleiche innere Energie, nicht keine Arbeit. Schiebt das Gas beim Ausdehnen etwas weg?',
    },
};
