// Notation (decision D9): on these pages T is the period, as in the script's 6.4.1 and 6.8.1. Temperature appears
// only in words.

// ── Page 1: Die Gasfeder ───────────────────────────────────────────────────

export const springText1a = `
    Ein Körper der Masse $m$ sitzt in einem Glasrohr mit dem Querschnitt $A$, dicht anliegend, auf dem Gas im Kolben
    darunter. Im Gleichgewicht trägt der Gasdruck $p$ den Körper und den Luftdruck $b$ über ihm (Gl. 6.1):
    $$p = b + \\frac{mg}{A}.$$
    Steigt der Körper um $\\Delta x$, wird das Volumen des Gases größer und sein Druck kleiner; sinkt er, wird das Gas
    zusammengedrückt. Die Druckänderung $dp$ treibt den Körper zurück (Gl. 6.2):
    $$m\\ddot{x} = A\\,dp.$$
    Das Gas wirkt wie eine Feder.
`;

export const springText1b = `
    Der Körper im Rohr über dem Gas (nach Bild 6.2 des Skripts).
`;

export const springText1c = `
    Wie steif diese Feder ist, hängt davon ab, was das Gas beim Zusammendrücken mit der Wärme tut. Eine Vorhersage:
`;

export const springText1d = `
    <strong>Aufgabe:</strong> Die Simulation zeigt nur das Rohr mit dem Körper; das $p$-$V$-Diagramm daneben zeigt einen
    kleinen Ausschnitt um den Ruhezustand. „Wärmeaustausch“ stellt ein, wie schnell Wärme zwischen Gas und Wänden
    fließt: bei 0 % gar nicht, bei 100 % so schnell, dass das Gas immer die Temperatur der Wände hat. Messen Sie die
    Schwingungsdauer an beiden Enden des Reglers und probieren Sie Werte dazwischen.
`;

export const springText1e = `
    Ohne Wärmeaustausch ist die Änderung <a data-glossary="adiabatic" class="glossary-link">adiabatisch</a>,
    $pV^\\kappa = \\text{const}$, und für kleine Auslenkungen (Gl. 6.3)
    $$dp = -\\kappa\\,p\\,\\frac{dV}{V} = -\\kappa\\,\\frac{pA\\,\\Delta x}{V},$$
    also (Gl. 6.4)
    $$m\\ddot{x} = -\\kappa\\,\\frac{pA^2}{V}\\,\\Delta x .$$
    Das ist eine harmonische Schwingung mit der Federsteifigkeit $\\kappa pA^2/V$. Wird das Gas beim Zusammendrücken
    wärmer, steigt sein Druck stärker, als es das kleinere Volumen allein bewirkt: Die adiabatische Feder ist um den
    Faktor $\\kappa$ steifer als eine isotherme, bei der die Wärme sofort abfließt. Isotherm wäre die Schwingungsdauer um
    $\\sqrt{\\kappa}$ länger. Dazwischen fließt Wärme hin und her, die Schleife im $p$-$V$-Diagramm öffnet sich, und die
    Schwingung verliert Energie. Im Versuch geht die Schwingung so schnell, dass kaum Wärme fließt: Sie ist nahezu
    adiabatisch, und $\\kappa$ steckt in der Schwingungsdauer.
`;

export const springText1f = `
    <p class="link-box-title">Zum Versuch Pohlscher Resonator</p>
    Dieselbe Form: Die Schwingungsdauer ist $2\\pi\\sqrt{\\text{Trägheit}/\\text{Rückstellung}}$. Beim Pohlschen Rad
    sind es das Trägheitsmoment und das Richtmoment der Spiralfeder, hier die Masse $m$ und die Steifigkeit der Gasfeder.
`;

export const springText1g = `
    <p class="link-box-title">Zum Versuch Trägheitsmoment</p>
    Auch die Drehschwingung von Versuch 2 hat diese Form, $T = 2\\pi\\sqrt{\\Theta/D^*}$ mit dem Trägheitsmoment
    $\\Theta$ und der Winkelrichtgröße $D^*$. Hier wird aus der Schwingungsdauer nicht das Trägheitsmoment bestimmt,
    sondern die Steifigkeit der Feder, und damit $\\kappa$.
`;


// ── Page 2: Schwingungsdauer und κ ─────────────────────────────────────────

export const springText2a = `
    Aus Gl. 6.4 folgt die Schwingungsdauer (Gl. 6.5)
    $$T = 2\\pi\\sqrt{\\frac{mV}{\\kappa A^2 p}}$$
    und, nach $\\kappa$ aufgelöst (Gl. 6.6),
    $$\\kappa = \\frac{4\\pi^2 m_\\text{eff} V}{A^2 p\\,T^2}.$$
    Mit dem Durchmesser $d$ des Rohrs, $A = \\frac{1}{4}\\pi d^2$, wird daraus die Formel der Auswertung (Gl. 6.15):
    $$\\kappa = \\frac{c_p}{c_V} = \\frac{64\\,m_\\text{eff}\\,V}{T^2\\,p\\,d^4}.$$
    <ul>
        <li>$V$ ist das Volumen von Kolben und Rohr bis zum Schlitz, $p$ der Druck im Gas nach Gl. 6.1, nicht der
        Luftdruck $b$ allein.</li>
        <li>$m_\\text{eff} = m + m_L$, die <a data-glossary="effective-mass" class="glossary-link">effektive Masse</a>: Die Luftsäule im Rohr schwingt mit und erhöht die schwingende Masse ein wenig.</li>
        <li>Masse, Durchmesser und Volumen stehen am Versuchsplatz; notieren Sie sie im Protokoll.</li>
    </ul>
`;

export const springText2b = `
    <strong>Warum viele Schwingungen:</strong> $T$ steht im Quadrat in der Formel. Ein relativer Fehler der
    Schwingungsdauer wirkt doppelt:
    $$\\frac{\\delta\\kappa}{\\kappa} = 2\\,\\frac{\\delta T}{T}.$$
    Der Zähler an der Lichtschranke misst die Zeit für eine eingestellte Zahl $N$ von Schwingungen. Ein Fehler beim
    Starten und Stoppen trifft die ganze Messung nur einmal; geteilt durch $N$ wird er für die einzelne Schwingung klein.
    Deshalb misst man 10-mal eine Schwingung und je 3-mal 10, 20, 50 und 100.
`;

export const springText2c = `
    <strong>Der <a data-glossary="weighted-mean" class="glossary-link">gewichtete Mittelwert</a>:</strong> Die
    Auswertung berechnet $\\kappa$ für jede Einzelmessung und mittelt dann gewichtet. Jede Messung $\\kappa_i$ zählt mit
    dem Kehrwert ihres Fehlerquadrats:
    $$\\bar\\kappa = \\frac{\\sum_i \\kappa_i/\\sigma_i^2}{\\sum_i 1/\\sigma_i^2}, \\qquad
    \\sigma_{\\bar\\kappa} = \\frac{1}{\\sqrt{\\sum_i 1/\\sigma_i^2}}.$$
    Eine Messung über 100 Schwingungen ist viel genauer als eine über eine und zählt entsprechend mehr. Dieselbe Formel
    verbindet am Ende die Werte für Luft aus beiden Teilen des Versuchs.
`;

export const springText2d = `
    <strong>Von $\\kappa$ zu den Freiheitsgraden:</strong> $\\kappa = (f + 2)/f$ nach $f$ aufgelöst:
    $$f = \\frac{2}{\\kappa - 1}.$$
    Vergleichen Sie mit dem Abzählen aus dem Kapitel „Wohin geht die Energie?“: Argon 3, Luft 5, und Kohlendioxid mehr
    als 5, weil seine Biegeschwingung mitmacht.
`;


// ── Page 3: Selbststeuerung und Gaswechsel ─────────────────────────────────

export const springText3a = `
    Im echten Rohr schließt der Körper nicht vollkommen dicht: Etwas Gas entweicht an ihm vorbei, und er reibt an der
    Wand. Allein gelassen wäre seine Schwingung gedämpft, wie die freie Schwingung des Pohlschen Rads in Versuch 3, und
    nach einigen Perioden käme er zur Ruhe. Für 100 Schwingungen am Zähler braucht man aber eine gleichbleibende
    Schwingung. Dafür sorgen der Gaszufluss über das Gasregulierventil und der Schlitz in der Mitte des Rohrs. Zwei
    Vorhersagen:
`;

export const springText3b = `
    <strong>Aufgabe:</strong> Stellen Sie die Gaszufuhr so ein, dass der Körper symmetrisch um den Schlitz schwingt,
    ohne anzuschlagen, und zählen Sie dann 10 Schwingungen. Schließen Sie danach einmal den Schlitz. Die Hilfen zeigen
    den Druck unter dem Körper, die Gasströme und die Energie, die das Gas dem Körper pro Periode zuführt.
`;

export const springText3c = `
    <strong>Die <a data-glossary="self-control" class="glossary-link">Selbststeuerung</a></strong> (Auswertung A):
    Der Regler lässt etwas mehr Gas nach, als am Körper vorbei entweicht.
    <ol>
        <li>Solange der Körper den Schlitz bedeckt, steigt deshalb der Druck unter ihm.</li>
        <li>Der Druck schiebt ihn nach oben, über seine Ruhelage hinaus.</li>
        <li>Sobald er über dem Schlitz steht, entweicht dort Gas, und der Druck fällt.</li>
        <li>Der Körper fällt zurück unter den Schlitz, und alles beginnt von vorn.</li>
    </ol>
    Das Gas wird also immer dann abgelassen, wenn der Körper oben ist, und staut sich, wenn er unten ist: Der Körper
    selbst schaltet den Ausfluss, im Takt seiner eigenen Schwingung. So bekommt er in jeder Periode etwas Energie, genau
    so viel, wie Reibung und Leck ihm nehmen. Eine solche selbsterregte Schwingung kennen Sie von der Hemmung einer
    Pendeluhr, die das Pendel im richtigen Moment anstößt.
`;

export const springText3d = `
    Die Selbststeuerung in vier Phasen.
`;

export const springText3e = `
    <strong>Symmetrisch um den Schlitz:</strong> Die Ruhelage liegt am Schlitz. Schwingt der Körper symmetrisch um ihn,
    ist der mittlere Druck der von Gl. 6.1, die Amplitude bleibt klein, und Gl. 6.5 gilt. Bei zu wenig Gas sinkt der
    Körper unter den Schlitz, bei zu viel steigt er darüber; schlägt er an, stört das die Schwingungsdauer. Notieren Sie
    die ungefähre Amplitude um den Schlitz.
`;

export const springText3f = `
    <strong>Gaswechsel:</strong> Beim Wechsel zu einem anderen Gas wird der Kolben etwa 3 Minuten bei offenem
    Entlüftungsventil gespült; nur durch den Schlitz dauert der Austausch viel länger. Die Gruppen an derselben zentralen
    Versorgung arbeiten parallel mit verschiedenen Gasen und wechseln gleichzeitig, weil sich die Drücke in den
    verbundenen Leitungen beeinflussen. Die zentrale Versorgung bedient nur das technische Personal oder die
    betreuende Person. Streuen die Zeiten derselben Messung stark, war der Gasaustausch wohl noch nicht vollständig
    (Fußnote 2 im Skript): Das Gas im Kolben ändert sich dann noch während der Messung.
`;
