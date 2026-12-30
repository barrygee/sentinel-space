# CLAUDE.md

`sentinel-space` is the standalone Sentinel Space app: the Space section (satellites) on the shared platform,
`sentinel-platform`, mounted as a git submodule at `sentinel/` and pinned to a tag.

**Status: complete as an app of its own**: the backend, the web app and the native install. The other sections are still being split out of
Sentinel. The plan and the handoff are in the platform repo: `docs/split/PLAN.md` and `docs/split/HANDOFF.md`, newest on its `main`, not in the pinned submodule.

## Rules
- `~/code/Sentinel` is the original app and is **read-only**.
- Never edit files in `sentinel/`: change the platform in its own repo, tag it, then move the pin here.
- Space imports the platform's `backend` and nothing else: no other section, hub, docs or composer. import-linter checks it.
- A new API route also needs a rule in the platform's `backend/security/guard-policy.json`, or the app won't start.
- Space runs without the SDR section. Hide anything that tunes or records while `useListening().available` is false.
- `spa-dist/` is committed, because an install serves it: run `npm run build` and commit the result with every web change.
- Feature branches, Conventional Commits, PRs. No tests until the owner confirms at push time.

## Where things are
| Path | What |
|---|---|
| `section/backend/` | `sentinel_space` and its tests |
| `section/frontend/` | `@sentinel/section-space` |
| `e2e/` | Browser and accessibility specs, with a stubbed API (`support/spaceApp.ts`, on the platform's stubs) |
| `spa-dist/` | The built web app |
| `package.json`, `package-lock.json` | The npm workspace: Space's package and the platform's. Run `npm` from here |
| `sentinel-app.json` | The app's id, title, ports (8120 to 8129) and components |
| `pyproject.toml`, `uv.lock` | One venv for the whole app, at the platform's tested versions |
| `conftest.py`, `app_tests/` | Loads the platform's test fixtures from the submodule; the tests of the app's own files |
| `install.sh` | A copy of the platform's `scripts/install/app-install.sh` |
| `docs/getting-started.md` | The guide the app shows at `/getting-started/`. Links must be full `https://` addresses |
| `README.md` | For users: install, first settings, everyday commands. Update it when any of them change |

## Commands
```bash
git submodule update --init          # fetch the platform
uv sync                              # make .venv/
uv run sentinel dev                  # http://127.0.0.1:8120, data in .dev-data/
uv run pytest
uv run ruff check . && uv run ruff format --check .
uv run lint-imports --config pyproject.toml

npm ci                               # Node 24 or 25
npm run dev                          # hot reload on :5173; needs `sentinel dev` running
npm run build                        # writes spa-dist/
npm run lint && npm run typecheck
npm run test:coverage                # held at 100%
npm run test:e2e                     # tests spa-dist/, so build first
```

## Moving the platform pin
Check out the new tag in `sentinel/`, refresh `constraint-dependencies` in `pyproject.toml` (its comment gives the
command) and run `uv lock`. For npm, copy any change to the platform's `overrides` into `package.json` (npm reads them only
from the root) and run `npm install`. Then run `npm run build` and the checks above.

`npm install` on a Mac drops `@emnapi/core` and `@emnapi/runtime` from `package-lock.json`, which Linux needs. Copy both
entries back from `sentinel/package-lock.json`.
