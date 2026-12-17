// ── Page 1: Druck bei konstantem Volumen ───────────────────────────────────

export const thermoText1a = `
    Hält man das Volumen einer festen Gasmenge konstant, steigt ihr Druck linear mit der Celsius-Temperatur. Das ist das
    Gesetz von Gay-Lussac, wie es im Skript steht:
    $$p(\\vartheta) = p_0\\,(1 + \\beta\\vartheta),$$
    mit dem Druck $p_0$ bei $0\\,^\\circ\\text{C}$ und dem Spannungskoeffizienten $\\beta$. Für ideale Gase ist
    $\\beta = 1/(273{,}15\\,^\\circ\\text{C})$. Mit $T = \\vartheta + 273{,}15\\,\\text{K}$ ist das nichts anderes als
    $p = nRT/V$ bei festem $V$: $p \\propto T$.
`;

export const thermoText1b = `
    Dafür muss das Volumen wirklich konstant bleiben. Das Skript betont es in einer Fußnote: Der Druck wird gemessen,
    ohne das Volumen zu ändern. Ein Manometer, in dem eine Flüssigkeit verschoben wird, würde der Luft beim Erwärmen
    Platz geben.
`;

export const thermoText1c = `
    <strong>Aufgabe:</strong> Die Simulation zeigt die Kugel im Wasserbad, das zu Beginn etwa $0\\,^\\circ\\text{C}$ hat.
    Schalten Sie die Heizplatte ein. Alle $5\\,\\text{K}$ der Badtemperatur trägt die Simulation einen Messpunkt ein,
    so wie Sie im Versuch ablesen. Mit dem Zeitraffer läuft es schneller; „Teilchen im Kolben“ zeigt, wie sich die
    Moleküle in der Kugel bewegen.
`;


// ── Page 2: Der absolute Nullpunkt ─────────────────────────────────────────

export const thermoText2a = `
    Verlängert man die Gerade $p(\\vartheta)$ nach unten, erreicht sie $p = 0$ bei $\\vartheta_0 = -1/\\beta =
    -273{,}15\\,^\\circ\\text{C}$, unabhängig von der Gasmenge und vom Gas. Diese Temperatur ist der
    <a data-glossary="absolute-zero" class="glossary-link">absolute Nullpunkt</a>: Dort hätte ein ideales Gas keinen
    Druck mehr, seine Moleküle keine Bewegungsenergie. Er ist der Nullpunkt der absoluten Temperaturskala
    $T = \\vartheta + 273{,}15\\,\\text{K}$.
`;

export const thermoText2b = `
    Die Gerade wird nur gedacht, nicht gemessen: Echte Gase werden lange vorher flüssig (Luft bei etwa
    $-190\\,^\\circ\\text{C}$). Der absolute Nullpunkt ist nicht die Temperatur, bei der „das Gas verschwindet“, sondern
    der Punkt, auf den die Gerade des idealen Gases zeigt.
`;

export const thermoText2c = `
    Ein simulierter Datensatz und seine Ausgleichsgerade bis $p = 0$. Im Versuch verlängern Sie die Geraden aus Ihren
    eigenen Messpunkten.
`;

export const thermoText2d = `
    <strong>So wird ausgewertet</strong> (Auswertung A2): Durch die Messpunkte eines Durchgangs legt man eine
    <a data-glossary="linear-regression" class="glossary-link">lineare Regression</a>
    $$p = a + b\\,\\vartheta$$
    mit dem Achsenabschnitt $a$ (Druck bei $0\\,^\\circ\\text{C}$) und der Steigung $b$, beide mit ihren Fehlern
    $\\sigma_a$ und $\\sigma_b$. Die Nullstelle ist
    $$\\vartheta_0 = -\\frac{a}{b},$$
    und $0\\,^\\circ\\text{C}$ entspricht der absoluten Temperatur $T = -\\vartheta_0$. Den Fehler liefert die
    Fehlerfortpflanzung,
    $$\\sigma_{\\vartheta_0}^2 = \\left(\\frac{\\sigma_a}{b}\\right)^2 + \\left(\\frac{a\\,\\sigma_b}{b^2}\\right)^2 ,$$
    wobei diese Form die Korrelation von $a$ und $b$ vernachlässigt; weil die Messpunkte weit von der Nullstelle entfernt
    liegen, ist der Fehler der Extrapolation groß. Das Skript verlangt beide Durchgänge getrennt, Erwärmen und Abkühlen.
`;

export const thermoText2e = `
    Das Skript gibt die Definition des Kelvin über den Tripelpunkt des Wassers an, der bei $273{,}16\\,\\text{K}$ liegt.
    (Seit 2019 ist das Kelvin über einen festen Wert der Boltzmann-Konstante definiert; am Tripelpunkt ändert das
    praktisch nichts.) Für den Literaturwert, mit dem Sie vergleichen: $0\\,^\\circ\\text{C}$ entspricht
    $T_0 = 273{,}15\\,\\text{K}$.
`;


// ── Page 3: Erwärmen und Abkühlen ──────────────────────────────────────────

export const thermoText3a = `
    Das Thermometer misst das Bad, das Manometer misst das Gas. Beide stimmen nur, wenn das Gas die Temperatur des Bades
    hat. Die Wärme braucht aber Zeit, um durch die Wand der Kugel ins Gas zu gelangen: Das Gas läuft dem Bad hinterher.
    Das Rühren sorgt dafür, dass das Bad überall dieselbe Temperatur hat und das Thermometer misst, was die Kugel umgibt.
`;

export const thermoText3b = `
    <strong>Aufgabe:</strong> Erwärmen Sie bis etwa $70\\,^\\circ\\text{C}$, schalten Sie die Heizplatte aus und lassen Sie
    das Bad abkühlen. Vergleichen Sie die Punkte beim Erwärmen (Kreise) und beim Abkühlen (Quadrate). „Gastemperatur“
    zeigt, was im Versuch niemand sieht. Probieren Sie auch eine größere Heizleistung.
`;

export const thermoText3c = `
    Beim Erwärmen ist das Gas kälter, als das Thermometer anzeigt: Zu jeder abgelesenen Badtemperatur gehört ein etwas zu
    kleiner Druck, die Heizkurve liegt unter der richtigen Geraden. Beim Abkühlen ist es umgekehrt. Beide
    Extrapolationen sind deshalb verschoben, in entgegengesetzte Richtungen, und der Mittelwert ist besser als jede für
    sich. Darum misst man in beide Richtungen. Kleine Schritte ($\\Delta T \\le 5\\,^\\circ\\text{C}$) geben genug Punkte
    für eine gute Regression, und ein langsames Erwärmen hält den Abstand klein.
`;
