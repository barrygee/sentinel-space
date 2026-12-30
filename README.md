# Sentinel Space

Track satellites on a live map or globe, off grid. Sentinel Space shows where satellites are now, their ground tracks and footprints, and when each one next passes over you, with alerts for the passes you choose.

It works out every position on your own computer. It uses the internet only when you ask it to, to download orbit data or map areas, and keeps working without it. It needs no radio.

Sentinel Space is one section of [Sentinel](https://github.com/barrygee/Sentinel) as an app of its own, built on [sentinel-platform](https://github.com/barrygee/sentinel-platform).

## Install

You need Git, and one of:

- **Linux:** Debian, Ubuntu or Raspberry Pi OS 64-bit, on x86_64 or arm64.
- **Mac:** Apple Silicon.

Run these as yourself, not with `sudo`. `install.sh` asks for your password when a step needs it:

```bash
sudo mkdir -p /opt/sentinel-space && sudo chown "$USER" /opt/sentinel-space
git clone https://github.com/barrygee/sentinel-space.git /opt/sentinel-space
cd /opt/sentinel-space
./install.sh
```

Open **http://localhost:8120**. From another device, use this computer's address instead, such as `http://192.168.1.20:8120`.

It takes a few minutes, and everything it downloads stays in this folder. Sentinel Space then starts by itself when the computer starts (Linux) or when you log in (Mac). `./install.sh --help` lists the options, and [Installing Sentinel](https://github.com/barrygee/sentinel-platform/blob/main/docs/native-install.md) explains them.

## First settings

Open **Settings**, the gear at the bottom right:

1. **App Settings › NAME & LOCATION:** set your latitude and longitude, then **APPLY CHANGES**. Passes are worked out for this place.
2. **App Settings › MAP › Offline Maps:** draw an area, or press **WHOLE WORLD**. The flat map needs this; the globe doesn't.
3. **SPACE › DATA SOURCES › Data Source:** choose a category, such as **Space Stations**, then **UPDATE TLE**. This downloads its orbit data from [CelesTrak](https://celestrak.org). Without internet, load a file under **TLE Import** instead.

Update the orbit data at least every 30 days: older data is not used, because positions worked out from it drift too far.

The [Getting started guide](docs/getting-started.md) goes through this step by step, up to your first pass alert. It is also inside the app, at `/getting-started/`.

## Everyday use

On Linux, put `sudo` before the commands marked *. On a Mac, none need it.

| To | Run |
|---|---|
| Start, stop or restart * | `sentinel-space start`, `sentinel-space stop`, `sentinel-space restart` |
| See whether it is running | `sentinel-space status` |
| Find out what is wrong | `sentinel-space doctor` |
| Read the log | `sentinel-space logs` |
| Change a setting in `sentinel.env` * | `sentinel-space config edit`, then `sentinel-space restart` |
| Update | `sentinel-space update` |

An update keeps your data. Reload the page in your browser afterwards.

**Backup:** your data is in `data/` and `sentinel.env`, in the install folder. Stop the app before you copy them.

**HTTPS:** the page is also on `https://localhost:8122`. Each device must trust its certificate once: follow [HTTPS](https://github.com/barrygee/sentinel-platform/blob/main/docs/https.md), using port 8122 where it says 8444, 8120 where it says 8080, and `sentinel-space` for `sentinel`.

**Beside other Sentinel apps:** Sentinel Space has its own command, services, data and ports (8120 to 8129), so it can run on the same computer as Sentinel or its other apps.

## Uninstall

This deletes your data and settings too. Add `--keep-data` to keep them.

```bash
sentinel-space uninstall             # on Linux: sudo sentinel-space uninstall
sudo rm /usr/local/bin/sentinel-space
```

Then delete `/opt/sentinel-space`, unless you kept your data, which is in it. On Linux the `sentinel` account stays, as other Sentinel apps may use it.

## Development

You need [uv](https://docs.astral.sh/uv/) and Node 24 or 25. Work in a separate clone from the installed one. If the app is installed on the same computer, stop it first, as both use port 8120.

```bash
git clone --recurse-submodules https://github.com/barrygee/sentinel-space.git
cd sentinel-space
uv sync
npm ci
```

| Task | Command |
|---|---|
| Run it | `uv run sentinel dev`, then open http://127.0.0.1:8120 |
| Hot reload for the web app | `npm run dev` as well, then open http://localhost:5173 |
| Build the web app | `npm run build`, then commit `spa-dist/` |
| Backend tests and checks | `uv run pytest`, `uv run ruff check .`, `uv run ruff format --check .`, `uv run lint-imports --config pyproject.toml` |
| Web tests and checks | `npm run lint`, `npm run typecheck`, `npm run test:coverage` |
| Browser and accessibility tests | `npx playwright install chromium` once, then `npm run test:e2e`, which tests the last build |

- **Deployment build:** none beyond `npm run build`. `./install.sh` serves the committed `spa-dist/`, so installing needs no Node.
- **Database:** SQLite. The app creates and updates its tables when it starts, so there is no migration step.
- **Docker:** not used. The app runs directly on the machine, under systemd or launchd.

The Space section is in `section/`. The shared platform is the `sentinel/` submodule: change it in [its own repo](https://github.com/barrygee/sentinel-platform). [CLAUDE.md](CLAUDE.md) has the project's rules and how to move to a newer platform.

## Licence and disclaimer

Open source under the [Apache License 2.0](LICENSE). Copyright 2026 Barry Gee and the Sentinel contributors. Keep the [NOTICE](NOTICE) file with any copy you share; it also lists the third-party software and data.

Provided "as is", without warranty of any kind. Positions may be delayed, inaccurate or incomplete: **do not use Sentinel Space for navigation, collision avoidance or any safety-of-life purpose.**
