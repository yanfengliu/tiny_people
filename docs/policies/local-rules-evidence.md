# Evidence behind the local rules (tiny_people)

User-direction dates, reference hashes and verification history moved out of [local-rules.md](local-rules.md).

## Visual references and assets

- **Controller HDR reference (2026-09-05):** `docs/references/nintendo.png` was replaced with an HDR-adjusted 2418x1354 reference, SHA-256 `86CE70112D28809CE994AA3821B06AA6FF759FD20AF84BCE815943D199AAF14F`, superseding earlier pale/over-bright guidance.
- **Authorized reference commits (2026-09-29):** the user explicitly authorized committing `docs/references/nintendo.png` and `docs/references/printer.png` at their existing binary sizes as versioned design assets, alongside the reviewed README showcase screenshots in `docs/showcase/`.
- **Printer scene and fidelity correction (2026-09-29):** the user requested multiple scenes (adding an accessible scene dropdown) with a printer neighborhood following `docs/references/printer.png` (blue machinery, coral homes, warm furnished interiors, planted balconies, paper chute), followed by a same-session fidelity correction requiring the reference's asymmetric architecture and proportions beyond its palette.

## Viewport, controls and camera

- **Model-only revision and `XYAB` exception:** the model-only revision superseded the original presentation UI; the user's later report that `XYAB` were missing authorized physical 3D `X`/`Y`/`A`/`B` face-button markings while keeping other device/building text absent and physical shapes/pictograms allowed.
- **Full-view `W`/`S` translation (2026-09-29):** the user directed `W` and `S` to translate the camera and its target together along the full current viewing direction including its vertical component, shared across both scenes.
- **Touch exploration and pinch-zoom (2026-09-29):** the user requested mobile two-finger pinch/spread zoom and one-finger orbit, superseding the earlier desktop-only restriction for touch exploration.

## Movable parts, residents and physical sense

- **Controller expansion (`docs/work/1_controller-life-expansion/plan.md`):** authorized the three movable non-supporting parts (hinged coral rail, recessed shoulder housing, joystick inspection lift on an attached sleeve) with full-sweep clearance and valid support, adult head/height proportions, readable limb mass, distinct skin/fabric/hair/shoe materials and thin botanical leaves.
- **Pressable controls (2026-09-28):** the user requested pressable `XYAB`, plus and home buttons and mouse joystick tilting as temporary held gestures outside history and the social simulation.
- **Proactive physical and functional sense (2026-09-29):** directed by the user after pointing out the printer stairs; requires evaluating visible spaces and activities for physical/functional sense before accepting visual work.

## Verification and publication

- **Cadence-adaptive verification (2026-09-08, F33):** directed by the user after F33 exposed fixed frame-stride and command-cadence assumptions; older absolute frame-time budgets cannot silently stand in for monitor-independent sampling, and unrelated `requestAnimationFrame` activity cannot conceal a hung action.
- **Visitor README and GitHub Pages (2026-09-28, `docs/work/2_docs-and-pages/plan.md`):** the user directed keeping `README.md` visitor-focused (live link, short description, screenshots, controls) while agent instructions and source maps live in `AGENTS.md` and `docs/policies/maintenance.md` (owner, 2026-10-29), publishing the app at `https://yanfengliu.github.io/tiny_people/`.
- **Historical plans:** accepted work remains preserved intact in `docs/work/0_procedural-people-world/plan.md`, `docs/work/1_controller-life-expansion/plan.md`, `docs/work/2_docs-and-pages/plan.md`, `docs/work/3_pressable-controls/plan.md` and `docs/work/4_pinch-zoom/plan.md`.
