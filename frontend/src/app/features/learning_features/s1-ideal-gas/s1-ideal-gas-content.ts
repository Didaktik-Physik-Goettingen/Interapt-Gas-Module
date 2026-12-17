// ── Page 1: Druck und Temperatur im Teilchenmodell ──────────────────────────

export const gasText1a = `
    Ein Gas besteht aus sehr vielen Molekülen, die frei durch den Raum fliegen. Sie stoßen untereinander und mit den
    Wänden zusammen, und zwischen den Stößen spüren sie einander nicht. Dieses Modell heißt
    <a data-glossary="ideal-gas" class="glossary-link">ideales Gas</a>. Zwei Größen, die Sie im Versuch messen, bekommen
    darin eine anschauliche Bedeutung:
    <ul>
        <li><strong>Druck:</strong> Jedes Molekül, das an einer Wand abprallt, überträgt ihr einen kleinen Impuls. Die
        vielen Stöße pro Sekunde ergeben eine gleichmäßige Kraft auf die Wand; Kraft pro Fläche ist der Druck $p$.</li>
        <li><strong>Temperatur:</strong> Die absolute Temperatur $T$ ist ein Maß für die mittlere Bewegungsenergie der
        Moleküle: $\\langle E_\\text{kin} \\rangle = \\frac{3}{2} k_B T$ mit der Boltzmann-Konstante $k_B$.
        Je wärmer das Gas, desto schneller fliegen seine Moleküle im Mittel.</li>
    </ul>
`;

export const gasText1b = `
    <strong>Aufgabe:</strong> Die Simulation zeigt einige Hundert Atome in einem Kasten; ziehen Sie mit der Maus (oder dem
    Finger), um ihn zu drehen. Die Wände haben die eingestellte Temperatur und geben sie bei jedem Stoß an die Atome
    weiter. Die rechte Wand ist ein Kolben, mit dem Sie das Volumen ändern. Stellen Sie nacheinander zwei
    Wandtemperaturen und zwei Volumina ein, warten Sie jeweils, bis sich der Druck eingestellt hat, und beobachten Sie,
    wie er sich ändert.
`;

export const gasText1c = `
    <strong>Was das Modell vereinfacht:</strong> Ein Liter Luft enthält etwa $2{,}5 \\cdot 10^{22}$ Moleküle, die
    Simulation einige Hundert. Die Moleküle sind harte Kugeln, deren eigenes Volumen gegen das des Kastens kaum zählt,
    und sie ziehen einander nicht an. Für Luft bei Zimmertemperatur und Normaldruck ist das eine sehr gute Näherung.
`;

export const gasText1d = `
    Warum der Druck so reagiert: Er hängt davon ab, <em>wie oft</em> Moleküle auf ein Stück Wand treffen und
    <em>wie heftig</em>. Wärmere Moleküle sind schneller, sie treffen häufiger und übertragen bei jedem Stoß mehr Impuls.
    In einem kleineren Kasten sind bei gleicher Temperatur mehr Moleküle pro Volumen vor jeder Wand, sie treffen
    häufiger, jeder einzelne Stoß bleibt gleich heftig.
`;


// ── Page 2: Die Zustandsgleichung ──────────────────────────────────────────

export const gasText2a = `
    Fasst man beides zusammen, erhält man die
    <a data-glossary="equation-of-state" class="glossary-link">Zustandsgleichung des idealen Gases</a> (Gl. 5.1 im
    Skript):
    $$pV = nRT = Nk_BT.$$
    Sie gilt in zwei Schreibweisen, je nachdem, wie man die Gasmenge zählt:
    <ul>
        <li>in Mol: die <a data-glossary="amount-of-substance" class="glossary-link">Stoffmenge</a> $n$ mit der
        universellen Gaskonstante $R = 8{,}314\\,\\text{J}/(\\text{mol}\\,\\text{K})$,</li>
        <li>in Teilchen: die Teilchenzahl $N = n N_A$ mit der Boltzmann-Konstante
        $k_B = 1{,}381 \\cdot 10^{-23}\\,\\text{J}/\\text{K}$.</li>
    </ul>
    Beide Konstanten hängen über die Avogadro-Konstante zusammen: $R = N_A k_B$. Die Temperatur steht immer als
    absolute Temperatur in Kelvin in der Gleichung. Die Celsius-Temperatur ist $\\vartheta = T - 273{,}15\\,\\text{K}$.
`;

export const gasText2b = `
    Hält man eine Größe fest, bleiben einfache Gesetze:
    <ul>
        <li><strong>isotherm</strong> ($T$ konstant): $pV = \\text{const}$, das Gesetz von Boyle-Mariotte;</li>
        <li><strong>isochor</strong> ($V$ konstant): $p \\propto T$, das Gesetz von Gay-Lussac, auf dem das
        Gasthermometer beruht;</li>
        <li><strong>isobar</strong> ($p$ konstant): $V \\propto T$.</li>
    </ul>
`;

export const gasText2c = `
    <strong>Eine häufige Falle:</strong> „Druck und Volumen ändern sich beide, also bleibt die Temperatur gleich.“ Das
    gilt nur, wenn sich das Produkt $pV$ nicht ändert. Ob die Temperatur gleich bleibt, sagt die Gleichung selbst:
    $T = pV/(nR)$. Rechnen Sie im Zweifel mit Verhältnissen, und immer in Kelvin.
`;


// ── Page 3: Zustandsänderungen im p-V-Diagramm ─────────────────────────────

export const gasText3a = `
    Für eine feste Gasmenge ist jeder Punkt im $p$-$V$-Diagramm ein Zustand; die Temperatur folgt aus $pV = nRT$. Eine
    Zustandsänderung ist ein Weg durch das Diagramm. Die drei einfachen Wege haben eine typische Form: Die
    <a data-glossary="isochoric" class="glossary-link">Isochore</a> ist senkrecht, die Isobare waagerecht, und die
    <a data-glossary="isothermal" class="glossary-link">Isotherme</a> ist eine Hyperbel $p = \\text{const}/V$.
`;

export const gasText3b = `
    Die drei Wege durch einen Zustand. Auf der Isotherme liegen weiter rechts oben Isothermen höherer Temperatur.
`;

export const gasText3c = `
    Dehnt sich ein Gas aus, schiebt es seine Umgebung weg und verrichtet dabei Arbeit. Bei einer kleinen
    Volumenänderung $dV$ ist das
    $$dW = p\\,dV.$$
    Das Skript zählt die Arbeit so, wie sie das Gas verrichtet: Bei einer Ausdehnung ist $dW > 0$, bei einer Kompression
    $dW < 0$. Über einen ganzen Weg summiert, ist die Arbeit die <strong>Fläche unter der Kurve</strong> im
    $p$-$V$-Diagramm.
`;

export const gasText3d = `
    Die Arbeit des Gases bei einer isothermen Ausdehnung von $V_1$ auf $V_2$ ist die schattierte Fläche.
`;
