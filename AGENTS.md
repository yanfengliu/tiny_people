# AGENTS.md — tiny_people

## What this is

A browser miniature with a scene menu: 26 tiny residents live in a charcoal-and-coral Joy-Con-style controller, while another neighborhood lives on and inside a tall printer. Visitors orbit, zoom and pan with shared controls; there is no game economy or objective system. Stack: Vite, TypeScript and Three.js, with every piece of production geometry, lettering and material defined in `src/`; Node 24.12.0 is pinned in `.nvmrc` and dependencies are pinned exactly through `.npmrc`. Desktop and mobile touch exploration are supported. A broad mobile redesign, runtime network service, external font, model download or raster reference in production visuals is out of scope.

Accepted touch-zoom work: `docs/work/4_pinch-zoom/plan.md`. Accepted physical-control work: `docs/work/3_pressable-controls/plan.md`. Accepted documentation and publication: `docs/work/2_docs-and-pages/plan.md`. Accepted controller expansion and phases 8–11: `docs/work/1_controller-life-expansion/plan.md`. Accepted baseline and historical phases 1–7: `docs/work/0_procedural-people-world/plan.md`. The repo's own rules, including the colour reference and coordinate frame: [docs/policies/local-rules.md](docs/policies/local-rules.md). Defects the gates missed, with the check that now covers each: `docs/learning/defect-register.md`.

<!-- FLEET-CANON:BEGIN sha=8b44e3e9b42d generated from ../fleet/FLEET.md by `npm run sync-canon` — do not edit inside this block; this repo's own rules go in docs/policies/local-rules.md -->
## Fleet constitution

Local rules cannot weaken `../fleet/FLEET.md`. [R13]

- Main agent owns delivery. Use subagents for independent work when they save main-thread tokens or improve speed or quality. Summarize bulky results. Keep small or tightly coupled tasks local. [R2, R3]
- `main` in primary checkout only. No side branches or linked worktrees. Check status first. Commit only your paths. Never revert or overwrite others' work. [R7]
- Push small coherent commits directly to `main`. Ask before force-pushing, history rewrites, deploying/publishing, major architecture/dependency/format/security changes, external actions or rule edits (propose in `../fleet/canon-candidates.md`). [R8, R14]
- Pass fast checks on intermediate commits. Pass full gates and inspect outgoing commits before push. Follow CI to completion. [R14, R15]
- Batch independent reads. Script routine work or lower effort. Back off after empty polls. At milestones trim stale context, keep evidence. [R5, R6]
- For substantial or high-risk changes, use independent review when available. Review the exact revision against the task's criteria; `../fleet/docs/skills/multi-cli-review.md` provides the review mechanics. [R10]
- Desktop only unless specified. Verify visuals headlessly at full resolution. Stop after 5 failed attempts per root cause. [R11, R16]
- Test or lint invariants and owner defects. Log owner defects in `docs/learning/defect-register.md`. Gitignore raw output. No binaries >512 KiB, files >1 MiB or `docs/devlog/`. Keep multi-session plans/reviews in `docs/work/`. [R9, R17, R23, R24]
- Node 24 baseline; plain words, one line per paragraph. Reviewers never hardcode CLI versions or model IDs; use the latest flagship model at highest thinking effort with fallback per `../fleet/docs/skills/multi-cli-review.md`. [R25, R28, R29]
<!-- FLEET-CANON:END -->

## Gates

Node 24.12.0 (`.nvmrc`): a version mismatch is not a code failure. Run Vite-based gates sequentially within one checkout so their dependency-cache writes cannot race.

- `npm run typecheck` — `tsc --noEmit`.
- `npm run build` — typecheck, then Vite production build into ignored `dist/`.
- `npm run audit` — `npm audit --audit-level=moderate` (re-run on dependency changes).
- `node scripts/check-repo-hygiene.mjs` — verifies `docs/references/{nintendo,printer}.png` SHA-256 hashes against `docs/references/README.md` and zero tracked files under `output/` or `dist/`.
- Domain, geometry, performance, and Playwright browser checks live in `package.json` (`check:*`) and `scripts/` (see each script header for bounds and negative controls; browser/touch/input gates run after `npm run build`, with `check:touch-input` and `check:mechanism-input` using installed Chrome).

## Invariants & boundaries

- The user authorized committing `docs/references/nintendo.png` and `docs/references/printer.png` as design references (hashes enforced by `scripts/check-repo-hygiene.mjs`). Production visuals remain reproducible from source alone and do not load either image.
- Task-run evidence lives only under ignored `output/`, `dist/` and `.npm/` (zero tracked files under `output/`/`dist/` enforced by `scripts/check-repo-hygiene.mjs`).
- Development-only scene inspection hooks are omitted from the production build.
- Each check script owns the browser and local server it starts and closes both in `finally`.

## Conventions

Scene code lives in `src/scene/` — controller shell, geometry helpers, materials, environment, residents, community and the physical audit — and the checks live in `scripts/`.

## Documentation and publication

The README is for people visiting the project. Keep its live link, short introduction, screenshots, controls and optional local setup easy to scan. Agent instructions and repo rules belong here or in `docs/policies/local-rules.md`. Keep historical plans and reviews intact; record new work in its own `docs/work/<id>_<theme>/` folder.

The public app is served at `https://yanfengliu.github.io/tiny_people/`. `.github/workflows/pages.yml` builds pushes to `main` and manual runs on `main`, then deploys only `dist/` through the `github-pages` environment. GitHub Pages must use GitHub Actions as its build source. The build uses `.nvmrc`, `npm ci` and `npm run build -- --base=/tiny_people/`; preserve this project-path base when reproducing or changing deployment. Default local development still serves at `/`. Keep third-party actions pinned to reviewed full commit SHAs, and keep Pages and OIDC write permissions in the deployment job.

The four reviewed screenshots in `docs/showcase/` are versioned documentation assets. The printer image is an unedited native capture, retained at 142,764 bytes after individual coordinator and independent review. The two user-authorized design references are versioned in `docs/references/`. Other captures, dependencies, builds, browser artifacts and scratch work remain ignored. Preserve the references and `LICENSE`. Production visuals require no raster image, external font, model download or runtime network service.
