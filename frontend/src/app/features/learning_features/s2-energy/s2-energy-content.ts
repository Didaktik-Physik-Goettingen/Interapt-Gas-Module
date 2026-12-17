// ── Page 1: Innere Energie und Freiheitsgrade ──────────────────────────────

export const energyText1a = `
    Führt man einem Gas Energie zu, wird es wärmer. Wie viel wärmer, hängt davon ab, wo die Energie bleibt. Zwei Gase
    in gleichen Kästen bekommen pro Molekül dieselbe Energie. Das eine besteht aus einzelnen Atomen, das andere aus
    Hanteln: je zwei Atome, fest verbunden. Bevor Sie die Simulation starten, eine Vorhersage:
`;

export const energyText1b = `
    <strong>Aufgabe:</strong> In der Simulation steckt die zugeführte Energie anfangs ganz in der Bewegung der
    Schwerpunkte, so viel, wie einer Temperatur von $500\\,\\text{K}$ entspricht. Die Balken rechts zeigen die mittlere
    Energie pro Molekül in jeder Richtung der Bewegung ($x$, $y$, $z$) und in der Drehung. Beobachten Sie beide Gase so
    lange, bis sich die Balken nicht mehr ändern. „Rotation hervorheben“ färbt die Hanteln nach ihrer Drehenergie.
`;

export const energyText1c = `
    Bei den Stößen wird Energie zwischen der Bewegung der Schwerpunkte (Translation) und der Drehung (Rotation)
    ausgetauscht, bis jede Art, Energie aufzunehmen, im Mittel gleich viel enthält. Jede solche Art heißt
    <a data-glossary="degree-of-freedom" class="glossary-link">Freiheitsgrad</a>, und der
    <a data-glossary="equipartition" class="glossary-link">Gleichverteilungssatz</a> sagt, wie viel: im Mittel
    $\\frac{1}{2}k_BT$ pro Freiheitsgrad und Molekül. Die Atome haben drei Freiheitsgrade (die Translation in drei
    Richtungen), die Hanteln fünf (drei der Translation, zwei der Rotation). Am Ende stecken bei den Hanteln
    $\\frac{2}{5}$ der Energie in der Rotation, und die Temperatur, die nur die Translation misst, ist auf
    $\\frac{3}{5}$ von $500\\,\\text{K}$ gefallen. Die <a data-glossary="internal-energy" class="glossary-link">innere
    Energie</a> eines idealen Gases mit $f$ Freiheitsgraden ist
    $$U = \\frac{f}{2}\\,Nk_BT = \\frac{f}{2}\\,nRT,$$
    im Skript pro Teilchen geschrieben: $U = \\frac{f}{2}k_BT$.
`;

export const energyText1d = `
    Warum zählt bei der Hantel die Drehung um ihre eigene Achse nicht? Beide Atome sitzen auf dieser Achse. Ein Stoß
    trifft sie so, dass die Kraft durch ihre Mittelpunkte geht; um diese Achse kann er sie nicht in Drehung versetzen.
    Die vollständige Begründung liefert die Quantenmechanik: Das Trägheitsmoment um diese Achse ist so klein, dass schon
    die erste Drehstufe viel mehr Energie braucht, als ein Stoß bei Zimmertemperatur mitbringt.
`;

export const energyText1e = `
    Die Rotation zählt um die beiden Achsen senkrecht zur Verbindungslinie, nicht um die Verbindungslinie selbst.
`;

export const energyText1f = `
    <strong>Freiheitsgrade zählen:</strong>
    <ul>
        <li><strong>Helium</strong>, einzelne Atome: nur Translation, $f = 3$.</li>
        <li><strong>Wasserstoff</strong> $\\text{H}_2$, eine Hantel: Translation und zwei Rotationen, $f = 5$.</li>
        <li><strong>Wasserdampf</strong> $\\text{H}_2\\text{O}$, ein gewinkeltes Molekül: Seine drei Atome liegen nicht
        auf einer Geraden, es dreht sich um alle drei Achsen, $f = 3 + 3 = 6$.</li>
    </ul>
    Schwingungen der Atome gegeneinander würden je zwei weitere Freiheitsgrade beitragen (Bewegungs- und
    Lageenergie). Bei Zimmertemperatur sind sie für die meisten kleinen Moleküle „eingefroren“; mehr dazu auf der
    letzten Seite dieses Kapitels. Wenden Sie es nun auf die Gase des Praktikums an:
`;


// ── Page 2: Erster Hauptsatz und Wärmekapazitäten ──────────────────────────

export const energyText2a = `
    Der <a data-glossary="first-law" class="glossary-link">erste Hauptsatz</a> bilanziert die Energie (Gl. 5.2 im
    Skript): Die einem Gas zugeführte Wärme $dQ$ erhöht seine innere Energie und wird zum Teil als Arbeit abgegeben,
    $$dQ = dU + dW = dU + p\\,dV.$$
    Wie viel Wärme ein Mol Gas für ein Kelvin braucht, die
    <a data-glossary="molar-heat-capacity" class="glossary-link">molare Wärmekapazität</a> (im Skript „Molwärme“),
    hängt deshalb davon ab, was das Volumen dabei tut.
`;

export const energyText2b = `
    <ul>
        <li><strong>Bei konstantem Volumen</strong> ist $dV = 0$: Die ganze Wärme erhöht $U = \\frac{f}{2}nRT$. Also
        $dQ = n\\frac{f}{2}R\\,dT$ und
        $$c_V = \\frac{f}{2}R.$$</li>
        <li><strong>Bei konstantem Druck</strong> dehnt sich das Gas beim Erwärmen aus und verrichtet Arbeit. Aus
        $pV = nRT$ folgt bei festem $p$: $p\\,dV = nR\\,dT$. Damit $dQ = n\\frac{f}{2}R\\,dT + nR\\,dT$ und
        $$c_p = c_V + R.$$</li>
    </ul>
    Ein Teil der Wärme geht bei konstantem Druck in Arbeit, deshalb braucht das Gas mehr Wärme für dieselbe Erwärmung:
    $c_p > c_V$, und der Unterschied ist für jedes ideale Gas genau $R$.
`;

export const energyText2c = `
    Das Verhältnis der beiden ist der <a data-glossary="adiabatic-exponent" class="glossary-link">Adiabatenexponent</a>
    $$\\kappa = \\frac{c_p}{c_V} = \\frac{f + 2}{f}.$$
    Versuch 5 bestimmt $c_V$, Versuch 6 bestimmt $\\kappa$; beide führen auf die Zahl der Freiheitsgrade $f$.
`;


// ── Page 3: Adiabatisch oder isotherm? ─────────────────────────────────────

export const energyText3a = `
    Ein Gas dehnt sich schnell aus, zum Beispiel wenn man ein Ventil öffnet oder Luft aus einem Reifen lässt. Vorhersage:
`;

export const energyText3b = `
    <strong>Aufgabe:</strong> Der Kolben auf der rechten Seite fährt mit „Ausdehnen“ nach außen, bis sich das Volumen
    verdoppelt hat. Rechts zeichnet das $p$-$V$-Diagramm den Weg auf. Dehnen Sie einmal mit isolierenden Wänden aus
    (Wärmeaustausch 0 %) und einmal langsam mit Wärmeaustausch. Die Schalter „Isotherme“ und „Adiabate“ zeichnen die
    beiden Kurven durch den Startpunkt ein, „Temperaturfarbe“ färbt die Moleküle nach ihrer Energie.
`;

export const energyText3c = `
    <strong>Warum das Gas abkühlt:</strong> Ein Molekül, das auf den zurückweichenden Kolben trifft, prallt langsamer
    zurück, als es kam. Bewegt sich der Kolben mit $u$ nach außen, wird aus der Geschwindigkeit $v$ senkrecht zum Kolben
    $v' = 2u - v$, und $|v'| < |v|$. Das Gas verrichtet Arbeit am Kolben und verliert dabei innere Energie.
    <ul>
        <li>Mit <strong>isolierenden Wänden</strong> füllt nichts diese Energie wieder auf. Ein solcher Vorgang ohne
        Wärmeaustausch heißt <a data-glossary="adiabatic" class="glossary-link">adiabatisch</a>: Das Gas folgt der
        Adiabate und kühlt ab, <em>egal, wie langsam der Kolben fährt</em>.</li>
        <li>Mit <strong>wärmeleitenden Wänden</strong> und einem langsamen Kolben geben die Wände die Energie gleich
        wieder ab: Das Gas bleibt auf der Isotherme.</li>
    </ul>
`;

export const energyText3d = `
    <strong>Adiabatisch heißt: ohne Wärmeaustausch, nicht: schnell.</strong> Schnell ist der Weg, auf dem das Labor
    adiabatisch wird: Ein Vorgang ist nahezu adiabatisch, wenn er schneller abläuft, als die Wärme durch die Wände braucht.
`;

export const energyText3e = `
    Für die Adiabate gilt die <a data-glossary="poisson-equation" class="glossary-link">Poisson-Gleichung</a>
    $$pV^\\kappa = \\text{const} \\quad \\text{bzw.} \\quad TV^{\\kappa - 1} = \\text{const}.$$
    Ihre Steigung ist $dp/dV = -\\kappa\\,p/V$, die der Isotherme $-p/V$: Die Adiabate ist um den Faktor $\\kappa$
    steiler. Bei der Ausdehnung fällt der Druck adiabatisch schneller, weil zur größeren Fläche noch die Abkühlung kommt.
`;

export const energyText3f = `
    Isotherme und Adiabate durch denselben Startpunkt: Die Adiabate fällt steiler.
`;


// ── Page 4: Freiheitsgrade und κ ───────────────────────────────────────────

export const energyText4a = `
    <strong>Aufgabe:</strong> Dehnen Sie dieselbe Gasmenge einmal aus einzelnen Atomen und einmal aus Hanteln
    adiabatisch aus und vergleichen Sie die Temperaturen am Ende und die Balken.
`;

export const energyText4b = `
    Die Atome kühlen stärker ab. Beide Gase geben bei der Ausdehnung Energie als Arbeit ab, und sie fehlt zunächst der
    Translation, also der Temperatur. Bei den Hanteln füllen die Stöße die Translation aus der Rotation wieder auf: Die
    Energie hat mehr Plätze, von denen sie genommen werden kann, und die Temperatur fällt weniger. Deshalb ist der
    Adiabatenexponent umso kleiner, je mehr Freiheitsgrade das Gas hat:
    $$\\kappa = \\frac{f + 2}{f}: \\qquad f = 3 \\Rightarrow \\kappa = \\tfrac{5}{3}, \\quad f = 5 \\Rightarrow \\kappa = \\tfrac{7}{5}, \\quad f = 6 \\Rightarrow \\kappa = \\tfrac{4}{3}.$$
    Je näher $\\kappa$ an 1 liegt, desto näher liegt die Adiabate an der Isotherme.
`;

export const energyText4c = `
    <strong>Wann Schwingungen mitzählen:</strong> Ein Freiheitsgrad nimmt erst Energie auf, wenn ein Stoß genug
    mitbringt, um seine erste Stufe anzuregen. Wasserstoff zeigt das in seiner Wärmekapazität: Unter etwa
    $100\\,\\text{K}$ dreht sich $\\text{H}_2$ kaum ($c_V \\approx \\frac{3}{2}R$), bei Zimmertemperatur ist die Rotation
    voll dabei ($\\frac{5}{2}R$), und erst über etwa $1000\\,\\text{K}$ beginnt die Schwingung ($\\to \\frac{7}{2}R$).
    Eine Schwingung zählt doppelt: Sie speichert Bewegungs- und Lageenergie.
`;

export const energyText4d = `
    Die molare Wärmekapazität von Wasserstoff: Stufen, wenn Rotation und Schwingung „auftauen“.
`;

export const energyText4e = `
    <strong>Kohlendioxid</strong> ist linear, $\\text{O}{=}\\text{C}{=}\\text{O}$, als starres Molekül also mit $f = 5$
    wie Stickstoff. Seine Biegeschwingung ist aber so weich, dass sie schon bei Zimmertemperatur teilweise angeregt ist.
    $\\text{CO}_2$ nimmt deshalb mehr Energie auf als ein starres lineares Molekül: Gemessen wird ein wirksames $f$ um
    $7$ statt $5$ und ein $\\kappa$ um $1{,}29$ statt $1{,}40$ (Literaturwert). Wer für $\\text{CO}_2$ ein $\\kappa$
    unter $7/5$ misst, hat also nicht falsch gemessen.
`;

export const energyText4f = `
    Die Schwingungen des $\\text{CO}_2$: Die Biegeschwingung (unten) ist weich und bei Zimmertemperatur teilweise angeregt.
`;
