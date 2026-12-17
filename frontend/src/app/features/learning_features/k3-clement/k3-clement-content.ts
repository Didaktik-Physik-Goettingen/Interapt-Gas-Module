// ── Page 1: Pumpen, Warten, Ablesen ────────────────────────────────────────

export const clementText1a = `
    In der Flasche mit dem Volumen $V_0$ erzeugt der Blasebalg einen kleinen Überdruck gegen den Luftdruck $b$. Wie bei
    einer Fahrradpumpe wird die Luft dabei zusammengedrückt und wärmer. Nach dem Schließen des Ventils gibt sie diese
    Wärme an die Wände ab, und ihr Druck sinkt ein wenig. Erst wenn sie wieder Zimmertemperatur $T_0$ hat, wird
    abgelesen: der Überdruck $\\Delta p_1$, als Höhenunterschied $\\Delta h_1$ am Ölmanometer. Das ist Zustand a:
    $V_0$, $b + \\Delta p_1$, $T_0$.
`;

export const clementText1b = `
    <strong>Aufgabe:</strong> Pumpen Sie einige Male und beobachten Sie $\\Delta h$ im Zeitverlauf. „Gastemperatur“ zeigt,
    was im Versuch niemand sieht. Wenn sich $\\Delta h$ nicht mehr ändert, öffnen Sie kurz das Entlüftungsventil und
    warten, bis sich $\\Delta h$ wieder eingestellt hat. Der Zeitraffer verkürzt das Warten; das Öffnen selbst läuft in
    Zeitlupe.
`;

export const clementText1c = `
    <strong>Das <a data-glossary="u-tube-manometer" class="glossary-link">U-Rohr-Manometer</a>:</strong> Der Überdruck drückt das Öl auf der Seite der Flasche nach unten und auf der
    offenen Seite nach oben. Abgelesen werden beide Spiegel an der Spiegelskala, $h_l$ und $h_r$, mit Auge, Meniskus und
    seinem Spiegelbild auf einer Linie, damit kein Parallaxenfehler entsteht. Der Überdruck ist
    $$\\Delta p = \\rho g\\,\\Delta h, \\qquad \\Delta h = h_l - h_r,$$
    mit der Dichte $\\rho$ des Öls. Für $\\kappa$ braucht man sie nicht: In Gl. 6.16 steht nur ein Verhältnis von
    Druckdifferenzen, und $\\rho g$ kürzt sich heraus.
`;

export const clementText1d = `
    Das U-Rohr vor der Spiegelskala. Es zählt der Unterschied der beiden Spiegel, nicht die Bewegung eines einzelnen.
`;


// ── Page 2: Kurz öffnen ────────────────────────────────────────────────────

export const clementText2a = `
    Öffnet man das Entlüftungsventil kurz, etwa für eine
    Zehntelsekunde, strömt Luft hinaus, bis der Druck in der Flasche gleich dem Luftdruck $b$ ist. Die Luft, die in der
    Flasche bleibt, hat sich dabei ausgedehnt: Sie hat die ausströmende Luft hinausgeschoben. So schnell kommt keine
    Wärme von den Wänden nach, die Ausdehnung ist <a data-glossary="adiabatic" class="glossary-link">adiabatisch</a>, und die Luft kühlt ab. Dann schließt das Ventil.
`;

export const clementText2b = `
    <strong>Aufgabe:</strong> Führen Sie eine ganze Messung durch und beobachten Sie $\\Delta h$ nach dem Schließen.
    Beantworten Sie die Fragen darunter zuerst ohne „Gastemperatur“ und prüfen Sie dann mit ihr.
`;

export const clementText2c = `
    Nach dem Schließen erwärmt sich die kalte Luft bei konstantem Volumen wieder auf Zimmertemperatur, und ihr Druck steigt.
    Wenn sich nichts mehr ändert, lesen Sie den neuen Überdruck $\\Delta p_2$ als $\\Delta h_2$ ab. Er ist kleiner als
    $\\Delta p_1$, weil ein Teil der Luft die Flasche verlassen hat. Wie viel kleiner, hängt davon ab, wie stark sich die
    Luft abgekühlt hat, und das hängt von $\\kappa$ ab.
`;


// ── Page 3: Der Weg im p-V-Diagramm ────────────────────────────────────────

export const clementText3a = `
    Die Auswertung verlangt: „Man verfolge den Gang des Versuches im $p$-$V$-Diagramm und leite die Formel (6.16) ab.“
    Verfolgt wird die Luft, die zu Beginn in der Flasche ist. Überlegen Sie zuerst:
`;

export const clementText3b = `
    <strong>Aufgabe:</strong> Führen Sie eine Messung durch und verfolgen Sie den Zustand im $p$-$V$-Diagramm.
    „Zustände a–d“ beschriftet die Punkte, „Isotherme“ und „Adiabate“ zeichnen die Kurven durch Zustand a ein. Die
    $V$-Achse zeigt das Volumen der Luft, die beim Öffnen in der Flasche war, auch des Teils, der hinausströmt.
`;

export const clementText3c = `
    Die vier Zustände der Luft (Gl. 6.7 im Skript):
    <ul>
        <li><strong>a</strong>: $V_0$, $b + \\Delta p_1$, $T_0$, vor dem Öffnen.</li>
        <li><strong>a → b</strong>: adiabatische Ausdehnung beim Öffnen, bis der Druck $b$ erreicht.</li>
        <li><strong>b</strong>: $V_0 + \\Delta V$, $b$, $T_0 - \\Delta T$: die ganze Luft, die in der Flasche war,
        einschließlich der ausgeströmten.</li>
        <li><strong>c</strong>: $V_0$, $b$, $T_0 - \\Delta T$: derselbe Augenblick, nur die Luft, die in der Flasche
        bleibt. b und c sind kein Vorgang, sondern zwei Blicke auf denselben Zustand.</li>
        <li><strong>c → d</strong>: isochore Erwärmung auf Zimmertemperatur, das Ventil ist zu.</li>
        <li><strong>d</strong>: $V_0$, $b + \\Delta p_2$, $T_0$.</li>
    </ul>
    Pro Mol gerechnet liegen a und d bei derselben Temperatur $T_0$, also auf derselben Isotherme.
`;

export const clementText3d = `
    Der Weg pro Gasmenge: a → b auf der Adiabate, b und c derselbe Zustand, c → d auf der Isochore bis zur Isotherme durch a.
`;

export const clementText3e = `
    <strong>Die Herleitung</strong> folgt dem Skript (Gl. 6.8 bis 6.14); jeder Schritt erscheint, sobald Sie die Frage
    davor beantwortet haben.
`;

export const clementText3f = `
    <strong>Schritt 1.</strong> Die Poisson-Gleichung für a → b, Druck und Temperatur (Gl. 6.8, 6.9):
    $$(b + \\Delta p_1)\\,V_0^\\kappa = b\\,(V_0 + \\Delta V)^\\kappa, \\qquad (T_0 - \\Delta T)(V_0 + \\Delta V)^{\\kappa - 1} = T_0\\,V_0^{\\kappa - 1}.$$
    Für $\\Delta V \\ll V_0$ ist $(V_0 + \\Delta V)^\\kappa \\approx V_0^\\kappa + \\kappa V_0^{\\kappa - 1}\\Delta V$
    (Gl. 6.10). Damit (Gl. 6.11)
    $$\\frac{\\Delta p_1}{b} = \\kappa\\,\\frac{\\Delta V}{V_0}, \\qquad \\frac{\\Delta T}{T_0} = (\\kappa - 1)\\frac{\\Delta V}{V_0},$$
    und, $\\Delta V/V_0$ eliminiert (Gl. 6.12):
    $$\\frac{\\Delta T}{T_0} = \\frac{\\kappa - 1}{\\kappa}\\,\\frac{\\Delta p_1}{b}.$$
`;

export const clementText3g = `
    <strong>Schritt 2.</strong> Die Isochore c → d (Gl. 6.13): $\\dfrac{b}{b + \\Delta p_2} = \\dfrac{T_0 - \\Delta T}{T_0}
    = 1 - \\dfrac{\\Delta T}{T_0}$. Für $\\Delta p_2 \\ll b$ ist die linke Seite $\\approx 1 - \\Delta p_2/b$, also
    $\\Delta T/T_0 = \\Delta p_2/b$. Mit Gl. 6.12 gleichgesetzt:
    $$\\frac{\\Delta p_2}{b} = \\frac{\\kappa - 1}{\\kappa}\\,\\frac{\\Delta p_1}{b} \\quad\\Rightarrow\\quad
    \\kappa\\,\\Delta p_2 = \\kappa\\,\\Delta p_1 - \\Delta p_1 \\quad\\Rightarrow\\quad
    \\kappa = \\frac{\\Delta p_1}{\\Delta p_1 - \\Delta p_2} = \\frac{\\Delta h_1}{\\Delta h_1 - \\Delta h_2}.$$
    Das ist Gl. 6.14 und, mit $\\Delta p = \\rho g \\Delta h$, Gl. 6.16.
`;


// ── Page 4: Längere Öffnungszeiten ─────────────────────────────────────────

export const clementText4a = `
    Die Herleitung setzt voraus, dass die Ausdehnung adiabatisch ist und dass der Druck beim Schließen genau $b$ ist. Die
    Auswertung fragt: „Diskutieren Sie bitte das Verhalten für größere Öffnungszeiten.“ Eine Vorhersage:
`;

export const clementText4b = `
    <strong>Aufgabe:</strong> Messen Sie mit verschiedenen Öffnungszeiten, von sehr kurz bis zu einigen Sekunden. Nach
    jeder vollständigen Messung trägt die Simulation das $\\kappa$ aus Gl. 6.16 gegen die Öffnungszeit auf.
`;

export const clementText4c = `
    <strong>Längere Öffnung:</strong> Solange das Ventil offen ist, bleibt der Druck bei $b$, aber die kalte Luft erwärmt
    sich schon an den Wänden. Dabei dehnt sie sich aus, und weitere Luft strömt hinaus. Beim Schließen ist weniger Luft in
    der Flasche und sie ist weniger kalt: $\\Delta h_2$ wird kleiner, und das $\\kappa$ aus Gl. 6.16 zu klein. Bei sehr
    langer Öffnung erreicht die Luft bei offenem Ventil Zimmertemperatur, $\\Delta h_2 \\to 0$ und $\\kappa \\to 1$: Die
    Änderung ist dann isotherm. Im $p$-$V$-Diagramm biegt der Weg von der Adiabate zur Isotherme hin ab.
`;

export const clementText4d = `
    <strong>Zu kurze Öffnung:</strong> Schließt das Ventil, bevor der Druck $b$ erreicht hat, bleibt ein Rest
    Überdruck: $\\Delta h_2$ wird zu groß und $\\kappa$ ebenfalls. Am besten ist deshalb die kürzeste Öffnung, bei der
    sich der Druck noch vollständig ausgleicht. Wie kurz das ist, hängt davon ab, wie schnell die Luft durch das Ventil
    strömt und wie schnell man es von Hand öffnen und schließen kann. Darum misst man mit drei Öffnungszeiten (etwa
    $0{,}1\\,\\text{s}$, $1\\,\\text{s}$, $5\\,\\text{s}$) und mehrfach.
`;
