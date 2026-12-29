# CLAUDE.md

`sentinel-space` is the standalone Sentinel Space app: the Space section (satellites) on the shared platform,
`sentinel-platform`, mounted as a git submodule at `sentinel/` and pinned to a tag.

**Status: being split out of Sentinel.** The backend runs; the web app comes next. The plan and the handoff are in
the platform repo: `docs/split/PLAN.md` and `docs/split/HANDOFF.md`, newest on its `main`, not in the pinned submodule.

## Rules
- `~/code/Sentinel` is the original app and is **read-only**.
- Never edit files in `sentinel/`: change the platform in its own repo, tag it, then move the pin here.
- Space imports the platform's `backend` and nothing else: no other section, hub, docs or composer. import-linter checks it.
- A new API route also needs a rule in the platform's `backend/security/guard-policy.json`, or the app won't start.
- Feature branches, Conventional Commits, PRs. No tests until the owner confirms at push time.

## Where things are
| Path | What |
|---|---|
| `section/backend/` | `sentinel_space` and its tests |
| `section/frontend/` | `@sentinel/section-space` |
| `sentinel-app.json` | The app's id, title, ports (8120 to 8129) and components |
| `pyproject.toml`, `uv.lock` | One venv for the whole app, at the platform's tested versions |
| `conftest.py`, `app_tests/` | Loads the platform's test fixtures from the submodule; the tests of the app's own files |
| `install.sh` | A copy of the platform's `scripts/install/app-install.sh` |

## Commands
```bash
git submodule update --init          # fetch the platform
uv sync                              # make .venv/
uv run sentinel dev                  # http://127.0.0.1:8120, data in .dev-data/
uv run pytest
uv run ruff check . && uv run ruff format --check .
uv run lint-imports --config pyproject.toml
```

## Moving the platform pin
Check out the new tag in `sentinel/`, refresh `constraint-dependencies` in `pyproject.toml` (its comment gives the
command), run `uv lock`, then the checks above.
