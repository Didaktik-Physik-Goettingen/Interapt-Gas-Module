# Design notes — Lernmodul „Ideale Gase“

What was built and why: the decisions behind the module and its simulation, for anyone (or any Claude session) who extends it. **How to** run, deploy and extend it is in `README.md`. The plan it follows is `../interapt-portal/roadmaps/05-06-gas.md`; **why** these two experiments get one module is in `../interapt-portal/roadmaps.md` (section 4, *5* and *6*). This file takes over the plan's section 4 (decisions).

Built with Claude for Carlo (physics education group, Göttingen), 2026-12-17, from a copy of the diffusion module's files (not its history), plus the Pohl module's test components, decision styles and test lock, as the plan's section 8.1 says (the magnetism module, whose pair frame would have been copied, doesn't exist yet: D10).


## 1 Status (2026-12-17)

The plan's phases 1–5 are built and tested locally: the scaffold, the model with its tests, the views and the 16 embeds, the content of both strands, the frame. Unit tests: 538 green (`npx ng test --watch=false`). Looked at in headless Chrome: every embed on `/dev/sims`, the start page, both decision pages and learning pages in CVC light and dark, M, Vibe and at phone width (390 px). **Not done:** the optional virtual runs (section 8), phase 0 (Carlo's open decisions and the lab facts L1–L8: section 7), tracking against the database, the hidden deploy (no remote yet), the release.

**Not released:** no card in the portal's `index.html`, `modul: ""` stays for Versuche 5 and 6 in `index-m.html`; reachable at `/gas/` and as `login/?next=gas` (the login page lists it under `MODULES`, devPort 4205).


## 2 Concept

### Decisions

| Decision | Why |
|---|---|
| **The pair frame** (the plan's D6, as recommended): decision page with a test shortcut → shared entry S1, S2 → „Ihr Versuch“ → one strand → Anleitung | The choice students make anyway becomes the adaptivity, and the strand records which of 5/6 a student does. The same frame is planned for the graded pair 14/15, so the data can compare an ungraded with a graded pair. Written here first (D10): the magnetism module copies it. |
| **Built from the diffusion module, with Pohl's test pieces** | Diffusion has `LearningPage`, `QuestionBlock`, the number question and a canvas simulation (nothing to strip); Pohl has decision cards, single-submission tests and the test lock. Copied: `shared/test/` (single, multiple choice, end page), `styles_test.css`, `styles_decision.css`, `test-tracking.ts` (with `isTestFinished`), `StudyAidsLock`. |
| **The strand is the first card chosen on „Ihr Versuch“** (`strand.ts`) | Kept per student in `localStorage`; on another device the saved visits tell it (the strand whose first page was visited). The research data is the page visits themselves; the service only drives the nav and the decision page. A plain field, not a signal: it is read lazily while the nav renders, where writing a signal is an error (NG0600). |
| **The other strand opens after the own strand's Anleitung** | „Ihr Versuch“ greys the other card out until then; the Anleitung's Lernpfad offers it quietly (`.optional-offer`). The nav shows the strand of the open page, else the own one; dev mode has Pohl's „⇄“ link. |
| **The nav opens every visited page; the entry test locks it** (the magnetism plan's D3) | Precession's rule inside the strands; Pohl's lock (`StudyAidsLock`, the test row opens only once the test is finished) for the one test. The test row is listed only once the test was visited. |
| **The entry's decision cards show this module's own pages** (Carlo, 2026-12-17) | Pohl's card images were screenshots of its own module („Test: Gedämpfte Schwingungen“), so none were copied; Carlo made the module's own (`assets/decision/learn.png`, an S1 question; `test.png`, a test question). „Ihr Versuch“ shows the portal's photos of the two experiments; its two cards share their rows (a CSS subgrid, `.decision-options--rows`), so Versuch 5's long title doesn't push its card's content below Versuch 6's. The start page's two strands line up the same way. |
| **The Auswertung's questions are prepared, not withheld** (Carlo, D2) | This is a rule about what the module may contain, not its purpose: the main goal is the experiment itself (Carlo, 2026-12-17). The first version's lamp on the Versuchsaufbau pages said „Das Lernmodul bereitet die Auswertung vor“; it now says the module prepares for the experiment, from the setup to the Messstrategie, with the same physics needed for the Auswertung. Every Auswertung item has its page (the plan's section 7): the derivations of Gl. 5.3 and 6.16 step by step, the p-V path, longer opening times, the Selbststeuerung, f for the lab's gases. Only the lab's data and apparatus values stay out. So there is no spoiler list; the spec checks page rules instead (section 2, below). |
| **A canvas simulation in Angular, no Unity** (D1) | One component (`GasSim`), one preset per embed, pure models without Angular (`particle-gas.ts`, `gas-model.ts`) that the specs test directly (section 4). |
| **Linked representations** (the research question, D7) | Molecules, p-V diagram and apparatus side by side, driven by one state: the piston with its p-V trace, the gas spring with a p-V detail, the bottle with Zeitverlauf and the p-V path a → d. Measuring the effect needs survey items (D7, open). |
| **Predictions before the simulations that answer them** | S2 1/4 (which gas gets warmer), S2 3/4 (a quick expansion), K2 1/3 (isothermal spring), K2 3/3 (slit closed), K3 3/4 (the path, before the states are shown), K3 4/4 (longer openings). A test checks the order. |
| **Derivations: each step a question first, then shown** (D5) | W3 3/3 (Gl. 5.3) and K3 3/4 (Gl. 6.16): the next step appears once the question before it is solved (dev mode shows all). A test checks it. The plan's „drag the four states onto the diagram“ is a single-choice question on the path: the learning drag-and-drop is a stub in the frame. |
| **Colours mean quantities, in the university's colours** (Carlo, 2026-12-17: uni-blau first, then jura-rot; the portal's `roadmaps.md`, section 9) | Isotherm uni-blau-2, adiabat jura-rot (also dashed and dotted), translation uni-blau-1 (the molecules' own navy) and rotation uni-blau-3, the gas's temperature a cold-to-warm scale (helpers only), liquids and pressures graphite, measured points in figures navy. Until 2026-12-17 the isotherm was a non-university blue, the adiabat crimson, translation brown and rotation teal. No clash: the energy bars share an embed with the adiabat (S2, page 4), never with the isotherm. The sim's p(ϑ) keeps its heating points red-orange and cooling points blue (warm and cold). Not test yellow, target purple, nor the marks' green and orange. Same in `gas-draw.ts` and `tools/make_figures.py`. |
| **Notation as in the script** (D9) | κ, c_V, c_p (molar), f, n, N, R, k_B, b, Δp₁, Δp₂, Δh₁, Δh₂, m_eff, ϑ. On the Rüchardt pages T is the period and the temperature is named in words; a test rejects temperature symbols there. „Clément-Desormes“ with the accent (the script writes „Clement“). |
| **Link boxes to Versuch 3 and Versuch 2 on K2 (1/3)** | As inertia's: text only, no navigation, no remark on another module's notation. |

### Page rules checked by `learning-question-feedback.spec.ts`

Predictions before their embeds; labelled figures (W1, K1) only after the labelling task is solved; derivation steps only after the question before them; no temperature symbol on K2; every `data-glossary` link names an existing term. Plus the frame's checks (IDs, templates and registry agree, feedback rules, valid TeX).


## 3 Learning path

As in the README's table. Effort units (`effort-units.ts`): `s2-energy` (S1 and S2 as one, asked at the end of S2, as the magnetism plan does), `w2-thermometer`, `w3-heat`, `k2-ruechardt`, `k3-clement`. Not rated: setup pages, Messstrategie, the test.

Differences from the plan's page list: K3 (2/4) and (3/4) have their own embeds (`sim-bottle-2`, `sim-bottle-3`), since a gate belongs to one embed id; W2 (3/3) uses `sim-thermometer-2` (gas temperature shown, no particle inset). The virtual runs (W5, K5) are not built (section 8). The target pages are called „Anleitung“ (the plan's D6 mentions „Abschluss“ as the alternative: open).


## 4 Simulation (`shared/gas-sim/`)

### 4.1 Models

- **`particle-gas.ts`**: 300–400 hard spheres in 3D, reduced units (temperature 1 = 300 K, box 1 = 1 L), cell grid, collisions detected per step (overlapping and approaching). Dumbbells carry a rotational energy (2 degrees of freedom); every collision shares the pair's energy out again by **Borgnakke-Larsen**: the relative translation takes a Beta(2, 2) fraction (for hard spheres the collision-weighted equilibrium), the rest splits uniformly between the two rotations. Equipartition follows (tested: rot/tr = 2/3 within 6 %). Walls reflect the molecules' centres (with the spheres' excluded volume the wall pressure read 6 % high; now about 2 %, the hard-sphere virial term); heat exchange is diffuse reflection at the wall's temperature with a probability; the piston reflects v' = 2u − v in its frame. Start velocities are normalised to the exact temperature and zero momentum.
- **The temperature readout**: in the piston embeds from all the gas's energy, 2E/f, because the split between translation and rotation fluctuates slowly with a few hundred molecules (the total follows the adiabat to 0.5 % on every seed; translation alone scattered by 5 %). In sim-dof and sim-box from the translation (sim-dof starts out of equilibrium on purpose).
- **`gas-model.ts`**: closed forms (κ(f), Poisson, Gl. 5.3, 6.6/6.15, 6.16, weighted mean, regression) and four apparatus:
  - *thermometer*: plate → bath → gas, each a first-order lag; p = p₀ T_gas/T₀; the gas lags the bath (≈ 2 K while heating, ≈ 0.5 K while cooling);
  - *pulse*: ½CU² × an efficiency into the gas via the wire, loss to the walls, the valve, a critically damped water column, ΔV from both limbs (ΔV = π r₁²r₂²/(r₁² + r₂²) Δh, independent of which limb is on the gas side). Lossless it reproduces Gl. 5.3 exactly; with the losses f from the maximum comes out ≈ 6 for air, as real setups tend to;
  - *gas spring and Rüchardt*: RK4 of m ẍ = A(p − b) − mg − γẋ with the gas's energy equation, heat exchange, supply, slit and leak; the light barrier at the slit counts upward passages. Periods match Gl. 6.5 to 10⁻⁴ (adiabatic and isothermal); self-excited the error stays below 0.03 %. The supply that gives a symmetric oscillation lies near 45 % of the slider; too little and the body oscillates below the slit, too much and it hovers above it. Flushing mixes c_V of the old and new gas with a time constant (vent open: 35 s, slit only: 600 s);
  - *bottle*: bellows strokes (gas in at room temperature, so it warms), heat exchange with the walls (τ = 15 s), the vent as an orifice (τ = 22 ms), the oil as a first-order lag. κ from the simulated Δh: 1.39 at 0.1 s, 1.37 at 1 s, 1.29 at 5 s, 1.21 at 10 s, towards 1; 1.64 at 0.03 s (pressure still above b).
- **Every apparatus number is the module's own** (`APPARATUS`, each marked ASSUMED), of the lab's order, never the lab's (L2–L5 open). The script's own Angaben are used freely: C = 10 µF, r₁, r₂, 1180 hPa.

### 4.2 Embeds and panel rules

Diffusion's and precession's panel rules: helpers off unless needed (every preset sets every flag: tested), at most three controls that change the experiment, Pause and Zurücksetzen always, a greyed-out gate with its hint, a canvas without a 2D context releases the gate. **Recorded exceptions:** the gas and the counter are segmented choices (inertia's `.sim-choice`); the slit and the vent are switches with a heavier label (they are parts of the apparatus, not helpers); the lab's actions are buttons; the Zeitraffer and the counter with its start button don't count towards the three (time and the measuring instrument, not the experiment). The bottle runs in slow motion while the vent is open for less than 2 s, so an opening can be seen. Three or more views wrap instead of shrinking (each at least 70 % of its own size; 340 px for all until 2026-12-17). Views share a row's width in proportion to their aspect ratio, so a row's canvases have one height and line up at top and bottom (Carlo, 2026-12-17: in proportion to the width, Messstrategie 5's four views stood at different heights). The particle box turns by drag (pointer events, `touch-action: none`). The canvases sit on the grey plate of every module's simulations; with a single view (S1's box) the plate hugs the canvas (`.gsim-canvases--single`, its width bound to the canvas's largest size), since at full width it left a wide grey margin beside it (Carlo, 2026-12-17; removing the plate was tried the same day and reverted). „Rotation hervorheben“ draws each whole dumbbell in the rotation's colour, faint to full from 0 to 2.5 k_B T of rotational energy, so the spread between molecules shows; before, only the bar between navy atoms was coloured and hardly visible.

**The free simulations (free-5, free-6) have no helper switches** (Carlo, 2026-12-18: free-6 had seven and was overloaded, „even for an Abschluss simulation“). A helper is either always on or gone: free-5 shows the gas's temperature and the Ausgleichsgerade, free-6 the gas's temperature, the isotherm and the adiabat; the Selbststeuerung's helpers (Druck unter dem Körper, Gasströme, Energie pro Periode), the states a–d, Teilchen im Kolben and Maximum markieren stay on the pages that teach them. `sim-presets.spec.ts` checks it; the rule „helpers only as switches“ holds for the other embeds. A gas's temperature is the plain gas fill at room temperature, tinted blue when colder and red when warmer (`gasTint`); until then the cold-to-warm scale's brown middle made a gas at room temperature look hot. Druck unter dem Körper's value was drawn partly below the Rüchardt view's edge; the gauge is shorter since.

`gas-sim.spec.ts` drives every gated embed as a student would and checks that the gate opens after its hint's actions and not before.


## 5 Figures

`tools/make_figures.py` (white plates): Bild 5.1 and 5.2 and Rüchardt's apparatus redrawn (5.2 and Rüchardt also numbered, for labelling), the bottle, the three changes in p-V, work as an area, the three small p-V diagrams of S1's image question, isotherm and adiabat, the states a–d, the dumbbell's axes, H₂'s c_V(T), CO₂'s vibrations, a simulated p(ϑ) data set with its extrapolation and three extrapolations for W2's image question (image questions have three options: the portal's `roadmaps.md`, section 9; S1 dropped the isotherm and W2 the too-steep line, 2026-12-17), the energy's way in 5 B, the two-limb manometer, the gas spring after Bild 6.2, the Selbststeuerung in four phases, the U-tube with its mirror scale. The photos are the portal's `assets/m/versuch-5.jpg` and `versuch-6.jpg` (labelled by the Lehrportal). The module icon is new (`assets/icons/gas_icon.svg`, also the favicon).


## 6 Shared files that differ from the diffusion copy

- `shared/evaluation/question-block/`: image-choice questions (diffusion had the component but no branch).
- `shared/nav-bar/`: rewritten for strands (`segments.ts`: `SHARED_SEGMENTS`, `STRAND_SEGMENTS`, `strandOfUrl()`); Pohl's `.nav-strand` styles added.
- `core/services/study-aids-lock.ts`, `test-tracking.ts`: Pohl's.
- `core/services/learning-report-registry.ts`: generated (`tools/make_registry.py`); the `runTable` block takes a run id and `SummaryData.runTables` holds generic columns and rows (for the virtual runs to come).
- `features/learning_features/learning-page.ts`: `gate(null)` and an embed without a gate release „Weiter“; `learning-page.css` gained the link box, the video and the derivation step.
- `core/services/mark-anchor.ts`: `app-gas-sim` in `MARK_EXCLUDE`.
- Removed: `diffusion-sim/`, `run-table/`, `virtual-run.ts`, diffusion's pages, terms and figures; the Pohl decision images.

This is the sixth copy of the shared files (Pohl's `design_notes.md`, section 8, should name it).


## 7 How the plan's open points stand

| | |
|---|---|
| D6 structure | as recommended; the target pages are called „Anleitung“ as in the plan's table (whether both pair modules say „Abschluss“: Carlo) |
| D7 surveys | open (survey work for the research group) |
| D8 2FB | a sentence on the card for Versuch 5, no lock on 6 |
| D10 pair frame | written here first |
| D11 names | `interapt-gas-module`, `/gas/`, `gas`, „Ideale Gase“, port 4205 |
| L1–L5, L7, L8 | open; every apparatus number is ASSUMED in `gas-model.ts`. The texts avoid the lab's values. W3 (1/3) asks students to note the number of capacitors at the setup. |


## 8 Open items

- **The virtual runs (W5, K5)**, the plan's optional chapters off the line: not built. The plan's design holds (a Testgas with f between 5 and 7 per student, readings into a table, number questions whose tolerance lets a careful evaluation pass and no stated value), but the tolerances need the run engines first: for κ the stated values (7/5, 4/3, the literature CO₂) lie within 2 % of each other. The nav's „Optional“ group is empty until then; the report's `runTable` hook is ready.
- **Review of texts and questions** (Carlo, tutors): all first drafts. In particular the Selbststeuerung's explanation and its link to a clock's escapement, the claim that losses make f from the maximum too large, the error formula for ϑ₀ (correlation of a and b neglected), and the handling advice on K4.
- **Phase 0**: the lab facts L1–L8, then the values in `APPARATUS` and the screenshots again.
- **Tracking against the database**, the effort pop-up and the marks overlay in this module: not tried (no portal running). The local `api/config.php` needs `'gas'` under `modules`.
- **Hidden deploy (phase 6)**: a GitHub repository and its secrets; the workflow is ready.
- **Not yet looked at**: Classic and Barbie, real touch devices (dragging the box, the sliders), screen readers on the canvases (fixed `aria-label`s).
