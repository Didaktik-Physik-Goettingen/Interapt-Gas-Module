# Lernmodul „Ideale Gase“

Lernmodul zu den Versuchen 5 (*Spezifische Wärme der Luft und Gasthermometer*) und 6 (*Der Adiabatenexponent*) des Grundpraktikums zur Experimentalphysik I der Georg-August-Universität Göttingen.

Students do one of the two experiments. The module is a **pair module**: a decision page with a test shortcut, a shared entry (the ideal gas, internal energy, degrees of freedom, adiabatic vs. isothermal), then „Ihr Versuch“, and one strand per experiment, each ending in its Anleitung (Offene Stellen, Lernpfad, HTML report).

**Not released** (2026-12-17): no card on the portal's landing pages; reachable at `/gas/` and through `login/?next=gas` only (the portal's `roadmaps.md`, section 7).

This README says how to run, deploy and extend the module. **Why** it is built the way it is: [design_notes.md](design_notes.md). The plan it was built from: `../interapt-portal/roadmaps/05-06-gas.md`.

The frame (tracking, summary and HTML report, glossary, marks, designs, `LearningPage`, `QuestionBlock`, the number question) is copied from the [diffusion module](../interapt-diffusion-module/); the decision pages, the test components and the test lock from the [Pohl module](../interapt-pohl-module/). The login, the API and the database are the portal's (`../interapt-portal/`).


## Project Structure Tree

<details>
<summary>Project Structure Tree</summary>

```
.htaccess                                       // routing: Angular URLs → index.html (RewriteBase / locally)
README.md
design_notes.md                                 // decisions and their reasons, open items
│
├── .github/workflows/deploy.yml                // CI/CD: build + SFTP deploy to /gas/ on push to master
│
├── tools/
│       make_figures.py                         // generates the drawn SVG figures in assets/images
│       make_registry.py                        // generates the report registry from the page templates
│
└── frontend/                                   // Angular application (port 4205)
    └── src/
        ├── assets/images/                      // generated figures per page, the portal's photos of 5 and 6
        └── app/
            │   app.routes.ts                   // all routes, including the dev page /dev/sims
            ├── core/services/                  // the shared frame; strand.ts (which of 5/6), study-aids-lock.ts (the test lock)
            ├── shared/
            │   ├── gas-sim/                    // the simulation: particle gas, apparatus models, presets, drawing, component
            │   ├── test/                       // Pohl's test components (single, multiple choice, end page)
            │   ├── evaluation/                 // question types; question-block picks the component (image choice added)
            │   └── nav-bar/                    // shared entry, the chosen strand, its Anleitung (segments.ts)
            └── features/
                ├── home/                       // start page
                ├── decision_features/          // dec-s-basics (Lernmodul or Test), dec-experiment (Ihr Versuch)
                ├── test_features/test-s-basics // the entry test, 5 questions, 80 %
                ├── learning_features/          // s1, s2 | w1–w4 (Versuch 5) | k1–k4 (Versuch 6)
                ├── target_features/tar-strand  // Anleitung 5 and 6 (one component, route data)
                ├── glossary/ glossary_features/// 22 terms
                └── dev/                        // /dev/sims: every embed on one page (dev mode only)
```
</details>


## Running Locally

Node.js 22 or newer; for saving progress the portal `../interapt-portal/` as its README says.

```bash
cd frontend
npm install
npx ng serve            # port 4205 (angular.json)
```

- **`http://localhost:8000/login/?next=gas`**: log in like a student (`gas` must be under `modules` in the portal's `api/config.php`)
- **`http://localhost:4205`**: the app directly; without a login as a guest
- **`http://localhost:4205/dev/sims`**: every simulation embed on one page (dev mode: `sessionStorage.devMode = 'true'`, or Shift+Alt+D and the phrase)

Tests: `npx ng test --watch=false` (538 specs: the physics models, the presets, the component's gates, the questions and the page rules). The model specs also run alone: `npx vitest run --globals --root . src/app/shared/gas-sim/gas-model.spec.ts`.

Figures: `python3 tools/make_figures.py frontend/src/assets/images`. Report registry, after changing a page template: `python3 tools/make_registry.py frontend/src/app`.


## Deploying to the Server

Pushing to `master` runs `.github/workflows/deploy.yml`: build with `--base-href "https://interapt.uni-goettingen.de/gas/"`, a production `.htaccess` (`RewriteBase /gas/`), and an SFTP mirror to `SFTP_REMOTE_DIR` (the `gas/` directory). Same five secrets as the other modules. The repository has no remote yet (the plan's phase 6, hidden deploy). Tracking on the server needs `'gas'` under `modules` in the server's `api/config.php`.


## API

`MODULE_NAME = 'gas'`, `STORAGE_PREFIX = 'gas:'` (`storage-prefix.ts`); the calls are the shared frame's (`../api/auth/me`, `../api/progress?module=gas`, `../api/progress/save`). Simulation interactions are not stored.


## Adding a Learning Page

As in the diffusion module: a component extending `LearningPage` with `<page>-content.ts` and `<page>-questions.ts`, one `<app-question>` line per question. Then:

1. Route in `app.routes.ts`
2. Segment and sub-pages in `segments.ts` (`SHARED_SEGMENTS` or `STRAND_SEGMENTS.W/K`)
3. Tracking ID in `MODULE_LABELS`, route in `PAGE_LABELS` and `PAGE_TOTALS` (`summary.service.ts`)
4. `python3 tools/make_registry.py frontend/src/app` (the report registry)
5. An entry in `PAGES` of `learning-question-feedback.spec.ts`
6. A simulation: its preset in `shared/gas-sim/sim-presets.ts`, `<app-gas-sim presetId="…" />`, the sub-page's id in the page's `embeds` (null for none)

Conventions: question IDs `<route>-<n>-<description>`, test IDs `test-s-basics-<n>-<description>`; IDs are stored in the database, so choose them once. German, formal "Sie".


## Learning Path

| Strand | Route | Chapter | Sub-pages | Embeds |
|---|---|---|---|---|
| S | `decision/dec-s-basics` | Einstieg: Lernmodul oder Test | — | — |
| S | `s1-ideal-gas` | Das ideale Gas | 3 | `sim-box` |
| S ★ | `s2-energy` | Wohin geht die Energie? | 4 | `sim-dof`, `sim-piston`, `sim-piston-f` |
| S | `test/test-s-basics` | Test: Grundlagen | 5 questions | — |
| S | `decision/dec-experiment` | Ihr Versuch | — | — |
| W | `w1-setup` | Versuchsaufbau 5 | 2 | — |
| W ★ | `w2-thermometer` | Teil A: Das Gasthermometer | 3 | `sim-thermometer`, `sim-thermometer-2` |
| W ★ | `w3-heat` | Teil B: Wärme aus dem Kondensator | 3 | `sim-pulse` |
| W | `w4-measurement` | Messstrategie 5 | 2 | `free-5` |
| W | `target/tar-5` | Anleitung 5 | 2 | — |
| K | `k1-setup` | Versuchsaufbau 6 | 2 | — |
| K ★ | `k2-ruechardt` | Teil A: Rüchardt | 3 | `sim-gas-spring`, `sim-ruechardt` |
| K ★ | `k3-clement` | Teil B: Clément-Desormes | 4 | `sim-bottle`, `sim-bottle-2`, `sim-bottle-3`, `sim-opening` |
| K | `k4-measurement` | Messstrategie 6 | 2 | `free-6` |
| K | `target/tar-6` | Anleitung 6 | 2 | — |

★ effort rating (S1 and S2 as one unit, asked at the end of S2). 62 retryable questions, 5 test questions, 22 glossary terms, 16 simulation embeds.
