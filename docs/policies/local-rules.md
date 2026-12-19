# Local rules

Repo-specific product and verification rules alongside `AGENTS.md` canon. Dates, hashes and directive history live in [local-rules-evidence.md](local-rules-evidence.md).

## Visual references and assets

- **Controller reference (`nintendo.png`):** match HDR-adjusted `docs/references/nintendo.png` (deeper charcoal Joy-Con, saturated salmon/coral rail and collar, richer green PCB, neutral-gray highlights, vivid cyan/yellow/orange resident clothing).
- **Printer reference (`printer.png`):** match `docs/references/printer.png`'s palette and asymmetric architecture (looping corrugated duct, curved paper waterfall from middle housing, projecting coral/pale-cyan rooms, zigzag stairs, warm interiors/rooftops, dense planted terraces), comparing actual renders directly against it.
- **Preserve authorized binary assets:** keep exact original bytes of `docs/references/nintendo.png`, `docs/references/printer.png` (authorized despite large size) and the reviewed README showcase screenshots in `docs/showcase/`.
- **Source-only production visuals:** generate everything reproducibly from source with no runtime raster reference, external font, downloaded model or network service.

## Viewport, controls and camera

- **Model-only viewport with narrow exceptions:** show only the full-viewport miniature and accessible scene dropdown — no other visible UI words/overlays except 3D `X`/`Y`/`A`/`B` face-button marks (X top toward shoulder, Y left, A right, B bottom), nonvisual accessibility metadata and a concise render-failure diagnostic.
- **Coordinate frame and `WASD` camera:** use Y up, −Z toward shoulder and −X toward rail with a recognizable Joy-Con silhouette and button diamond; across both scenes, `W`/`S` translate camera and target along the full viewing direction (including vertical) and `A`/`D` translate sideways; keep controls hidden before JS init.
- **Mobile touch and pinch-zoom:** support one-finger orbit and two-finger pinch/spread zoom in portrait and landscape (two fingers override held controls without opening a part) while preserving desktop controls; broad mobile redesign is out of scope.

## Movable parts, residents and physical sense

- **Movable parts and pressable controls:** allow three reversible non-supporting controller parts (hinged coral rail, recessed shoulder housing, sleeved joystick lift) plus temporary pressable `X`/`Y`/`A`/`B`/plus/home and joystick tilt (cancelling on interruption, outside history/social sim, keeping click-to-open, drags and keyboard equivalents); keep inhabited face, PCB, ramp, furniture, supports and residents fixed; printer operates unoccupied parts only.
- **26 deterministic residents and authoritative state:** keep 26 stable IDs, deterministic traits, routes, audited supported approaches, adult proportions, thin leaves, geometry contact checks and unchanged global exposure; keep social/reservation and mechanical state authoritative upstream of rendering (no seek/restore teleportation, reciprocal pairs with single prop ownership, occlusion-aware arbitration, keyboard focus, preserved pause/reduced motion).
- **Physical and functional sense:** verify every visible place and activity makes sense — supported connected routes, usable entrances/landings, resident-proportionate steps/guards, clear bodies/props and meaningful machinery motion — beyond feature presence or resemblance.

## Verification and publication

- **Cadence-adaptive verification:** adapt sampling and input pacing to low/high/changing native refresh rates via elapsed time, frame/command coverage, raw timestamps and workload checks (never fixed frame-stride or refresh-interval budgets); collect adequate observations before asserting without waiting for defects to clear, and watch action progress rather than whole-suite deadlines (reporting watchdog stops as incomplete).
- **GitHub Pages publication:** publish at `https://yanfengliu.github.io/tiny_people/` without replacing the scene with docs or exposing task artifacts.
