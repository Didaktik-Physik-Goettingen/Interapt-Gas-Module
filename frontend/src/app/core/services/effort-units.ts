// The learning units after which the mental-effort pop-up asks (Pohl's design_notes.md, section 2). The key is the
// unit id stored in effort_ratings, the route's name (so ratings join page_visits): choose once, never change.
// Module-specific; effort-rating.ts and the dialog are the same in all modules. The plan's section 5: the shared entry
// S1 and S2 as one unit (asked at the end of S2, as in the magnetism plan, so the two pair modules compare), W2, W3,
// K2, K3. Not rated: the setup pages, Messstrategie, simulations, the test.
export const EFFORT_UNITS: Record<string, string> = {
    's2-energy': 'Grundlagen: Das ideale Gas und Wohin geht die Energie?',
    'w2-thermometer': 'Teil A: Das Gasthermometer',
    'w3-heat': 'Teil B: Wärme aus dem Kondensator',
    'k2-ruechardt': 'Teil A: Rüchardt',
    'k3-clement': 'Teil B: Clément-Desormes',
};
