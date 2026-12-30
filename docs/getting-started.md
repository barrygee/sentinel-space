# Getting started: Sentinel Space

Sentinel Space shows where satellites are now, and when each one next passes over you. This guide takes you from a fresh install to your first pass alert. Do each step in order, and check you see what it says before going on.

You need:

- Sentinel Space installed and running. [How to install it](https://github.com/barrygee/sentinel-space#install).
- An internet connection for steps 3 and 4, to download maps and orbit data. After that it works without one.

You don't need a radio.

## 1. Open Sentinel Space

Open **http://localhost:8120** in your browser. From a phone or another computer, use this computer's IP address instead, such as `http://192.168.1.20:8120`.

**You should see:** the Sentinel Space page, with a card saying **No map tiles downloaded**.

## 2. Set your location

1. Open **Settings**: the gear at the bottom right.
2. Go to **App Settings** and open **NAME & LOCATION**.
3. Under **Location**, type your latitude and longitude. To find them, right-click your home in Google Maps: the first line of the menu is the latitude, then the longitude.
4. Click **APPLY CHANGES**.

**You should see:** your latitude and longitude still there after you reload the page. Passes are worked out for this place.

## 3. Download a map

1. In **Settings**, go to **App Settings**, open **MAP** and find **Offline Maps**.
2. Press **DRAW AREA** and draw on the map, or press **WHOLE WORLD**. The whole world needs up to 2.6 GB; a smaller area is quicker.
3. Press **DOWNLOAD**.

**You should see:** the download finish, and the **No map tiles downloaded** card gone when you close Settings.

## 4. Load the satellites

1. In **Settings**, go to **SPACE**, open **DATA SOURCES** and find **Data Source**.
2. Pick a category, such as **Space Stations**.
3. Click **UPDATE TLE**. TLE is the orbit data that positions are worked out from.
4. Close Settings.

**You should see:** the map, in place of the card that asks for satellite data. Repeat this at least every 30 days: older orbit data is not used.

No internet on this computer? Download a `.txt` TLE file on another one, and load it under **TLE Import**, just below.

## 5. Find a satellite

1. Open the **FILTER** tab in the side panel. If you can't see the panel, the button at the bottom left opens it.
2. Type a name in the search box, such as `ISS`.
3. Click it in the list.

**You should see:** the satellite's details open, with its position now and its next passes. The **VIEW** button on the right of the map switches between the flat **MAP** and the **GLOBE**.

## 6. Get an alert for a pass

1. Open the **PASSES** tab in the side panel. It lists what passes over you next, soonest first.
2. Click a pass to open it, then press the bell, **Enable pass alerts**.

**You should see:** the bell lit. Sentinel Space tells you when that satellite is about to pass. To see or cancel your alerts, open **ALERTS** in **Settings › App Settings**.

## Everyday use

On Linux, starting, stopping and restarting need `sudo`; on a Mac, leave it out.

| To | Run |
| --- | --- |
| Start | `sudo sentinel-space start` |
| Stop | `sudo sentinel-space stop` (your settings are kept) |
| Update | `sentinel-space update` |
| See what's wrong | `sentinel-space status`, then `sentinel-space doctor` |
| Read the log | `sentinel-space logs` |

For backups, HTTPS and removing it, see the [README](https://github.com/barrygee/sentinel-space#everyday-use).
