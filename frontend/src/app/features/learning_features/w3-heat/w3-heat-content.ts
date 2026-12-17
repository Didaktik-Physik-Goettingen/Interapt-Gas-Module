// ── Page 1: Die Energie des Kondensators ───────────────────────────────────

export const heatText1a = `
    In Teil B kommt die Wärme aus einem Kondensator. Auf die Spannung $U$ geladen, speichert er die
    <a data-glossary="capacitor-energy" class="glossary-link">Energie</a>
    $$\\Delta Q = \\tfrac{1}{2}\\,C\\,U^2 .$$
    Der Quecksilberschalter verbindet ihn mit dem Heizdraht im Zylinder; der Kondensator entlädt sich in einem Bruchteil
    einer Sekunde, und der Draht wird heiß. Von dort geht die Wärme an die Luft im Zylinder, und von der Luft, deutlich
    langsamer, an die Wände.
`;

export const heatText1b = `
    Der Weg der Energie in Teil B. Gemessen wird der Druck der Luft, solange die Wärme in ihr steckt.
`;

export const heatText1c = `
    Das Skript nennt die Kapazität „je“ $C = 10\\,\\mu\\text{F}$: Es können mehrere Kondensatoren sein. Notieren Sie am
    Versuchsplatz, wie viele es sind und wie sie geschaltet sind; parallel geschaltete Kapazitäten addieren sich.
`;


// ── Page 2: Der Druckstoß ──────────────────────────────────────────────────

export const heatText2a = `
    <strong>Aufgabe:</strong> Schließen Sie das Ventil und entladen Sie den Kondensator. Beobachten Sie im Zeitverlauf,
    wie $\\Delta h$ springt und danach wieder abfällt. Öffnen Sie zwischen den Schüssen das Ventil, bis sich alles
    beruhigt hat, schließen Sie es wieder und entladen Sie erneut, bei mehreren Spannungen. „Gastemperatur“ zeigt, wie
    warm die Luft wird, „Maximum markieren“ den höchsten Ausschlag.
`;

export const heatText2b = `
    <strong>Warum das Maximum:</strong> Unmittelbar nach dem Schuss steckt die Energie in der Luft, ihr Druck ist am
    höchsten. Danach gibt die Luft die Wärme an die Wände ab, und $\\Delta p$ fällt wieder auf null. Der höchste
    Ausschlag gehört zu dem Moment, in dem die meiste Energie in der Luft ist. Ganz ohne Verlust ist auch er nicht: Ein
    kleiner Teil der Wärme ist schon weg, während das Wasser steigt. Darum fällt $\\Delta p$ etwas zu klein aus, und $f$
    eher etwas zu groß.
`;

export const heatText2c = `
    <strong>Das Ventil:</strong> Während eines Schusses muss es geschlossen sein, sonst gleicht sich der Druck über die
    Öffnung sofort aus. Zwischen den Schüssen ist es offen, damit die Luft wieder Raumtemperatur und Raumdruck annimmt und
    der nächste Ausschlag bei null beginnt. Nach der letzten Messung bleibt es offen.
`;

export const heatText2d = `
    <strong>Die zwei Schenkel:</strong> Steigt der Druck im Zylinder, drückt er das Wasser im Schenkel auf seiner Seite
    nach unten, und es steigt im anderen. Die Luft bekommt dabei etwas mehr Platz: Ihr Volumen wächst um
    $\\Delta V$. Weil Wasser nicht verloren geht, verschiebt sich in beiden Schenkeln dasselbe Volumen:
    $\\pi r_1^2 s_1 = \\pi r_2^2 s_2$, und abgelesen wird $\\Delta h = s_1 + s_2$.
`;

export const heatText2e = `
    Das Wassermanometer mit einem weiten und einem engen Schenkel. Im engen Schenkel ist die Bewegung groß, im weiten
    klein; das verschobene Volumen ist in beiden dasselbe.
`;


// ── Page 3: Von Δp zu den Freiheitsgraden ──────────────────────────────────

export const heatText3a = `
    Aus dem Kapitel „Wohin geht die Energie?“ wissen Sie: Je mehr Freiheitsgrade ein Gas hat, desto weniger erwärmt es
    sich bei derselben Energie, und desto kleiner ist der Druckanstieg. Die Auswertung verlangt dazu Gl. 5.3, mit dem
    Hinweis „bitte herleiten!“. Die Herleitung geht in drei Schritten; jeder Schritt erscheint, sobald Sie die Frage
    davor beantwortet haben.
`;

export const heatText3b = `
    <strong>Schritt 1.</strong> Der erste Hauptsatz für einen Schuss: $\\Delta Q = \\Delta U + p\\,\\Delta V$. Die
    innere Energie der Luft ist $U = \\frac{f}{2}nRT$, ihre Änderung bei fester Gasmenge
    $$\\Delta U = \\frac{f}{2}\\,nR\\,\\Delta T.$$
    Die Temperaturänderung $\\Delta T$ misst aber niemand. Sie muss durch Messgrößen ersetzt werden.
`;

export const heatText3c = `
    <strong>Schritt 2.</strong> Aus $pV = nRT$ folgt für kleine Änderungen $nR\\,\\Delta T = V\\,\\Delta p + p\\,\\Delta V$.
    Eingesetzt:
    $$\\Delta Q = \\frac{f}{2}\\left(V\\Delta p + p\\Delta V\\right) + p\\,\\Delta V,$$
    und nach $f/2$ aufgelöst die Formel des Skripts (Gl. 5.3):
    $$\\frac{f}{2} = \\frac{c_V}{R} = \\frac{\\Delta Q - p\\,\\Delta V}{V\\,\\Delta p + p\\,\\Delta V}.$$
`;

export const heatText3d = `
    <strong>Schritt 3.</strong> Ohne Volumenänderung bleibt $\\Delta p = \\dfrac{2\\,\\Delta Q}{f\\,V}$: Der Druckstoß ist
    proportional zur Energie, die Steigung von $\\Delta p$ gegen $\\Delta Q$ ist $2/(fV)$. Das $\\Delta V$ des
    Manometers ist eine kleine Korrektur dazu. Es folgt aus der Ablesung: Mit $\\pi r_1^2 s_1 = \\pi r_2^2 s_2$ und
    $\\Delta h = s_1 + s_2$ ist
    $$\\Delta V = \\frac{\\pi r_1^2 r_2^2}{r_1^2 + r_2^2}\\,\\Delta h,$$
    gleich, auf welcher Seite der weite Schenkel sitzt. Die Radien gibt das Skript an:
    $r_1 = 2{,}0\\,\\text{mm}$, $r_2 = 9{,}2\\,\\text{mm}$.
`;

export const heatText3e = `
    <strong>Aus der Steigung, nicht aus einzelnen Schüssen:</strong> Tragen Sie $\\Delta p$ gegen $\\Delta Q$ auf
    (Auswertung B1) und bestimmen Sie die Steigung einer Ausgleichsgeraden. Sie mittelt über alle Schüsse, und ein
    Achsenabschnitt fängt einen Versatz auf (ein Nullpunkt, der nicht genau stimmt, ein Verlust, der nicht mit $\\Delta Q$
    wächst). Aus der Steigung folgt $f$, mit oder ohne die $\\Delta V$-Korrektur, und daraus die molare
    Wärmekapazität der Luft (Auswertung B3):
    $$c_V = \\frac{f}{2}\\,R.$$
`;
