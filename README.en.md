<p align="center">
  <img src="icon.svg" width="96" height="96" alt="DeepSeek HARNESS boot splash icon" />
</p>

<h1 align="center">DeepSeek HARNESS Boot Splash</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-tech-splash"><img src="https://img.shields.io/npm/v/dsh-tech-splash" alt="npm version" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/XHSecurity/dsh-tech-splash" alt="license" /></a>
  <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/DSH-0.4.0--rc.1-black" alt="DSH 0.4.0-rc.1" /></a>
</p>

<p align="center">A monochrome sci-fi startup screen for DeepSeek Harness: the official whale mark, a HUD boot sequence, synthesized sound cues, and click-to-enter.</p>

<p align="center">English | <a href="README.md">简体中文</a></p>

---

## Features

- **Pure black and white** — dark is black with white type and a white whale; light is white with black type and an ink whale. No third color.
- **Official mark** — the DeepSeek HARNESS whale from the app's own brand artwork, the same glyph as the sidebar logo.
- **HUD boot sequence** — rotating tick rings, counter-rotating arcs, hex frame, sonar pings, targeting brackets, perspective grid, scanlines and data streams.
- **Boot log and telemetry** — six log lines light up in order, with depth / fins / bubbles / link / theme readouts.
- **Synthesized sound cues** — a low launch swell, a blip per log line, a two-note ready chime, and a rising arpeggio plus air sweep when you enter. All generated with Web Audio; **no audio files are loaded**.
- **Click to enter** — when the progress completes, the splash holds at "engine ready · awaiting launch". Click anywhere, click the button, or press <kbd>Enter</kbd> to enter; clicking during boot only fast-forwards to ready.
- **Theme aware** — reads the resolved DSH theme (light / dark, including system) through the slot's standard `useTheme` prop and follows changes live.
- **Automatic version label** — on every launch or page refresh the HUD's `BUILD <version>` tag re-reads the running DSH version (preferring `ctx.modules.manifest.release.version`, falling back to `window.__DSH_BOOT__.release.version`) so DSH upgrades need no plugin code change; the tag is hidden when neither is available.
- **Desktop clickable** — the overlay root declares `data-window-drag-exclude`, so clicks still register over Electron desktop drag regions.
- **Mute toggle** — top-right "SFX ON/OFF", persisted in `localStorage` under `dsh.techSplash.muted`.
- **No network calls** — apart from loading the DSH page itself, the plugin fetches nothing and reports nothing.

## Flow

| Stage | Screen | Sound |
| --- | --- | --- |
| Boot 0–2.4 s | rings light up, whale appears, log lines light, progress arc fills | launch swell + one blip per stage |
| Ready | "engine ready · awaiting launch", pulsing "CLICK TO START" | two-note chime |
| Click / Enter | white flash + slight zoom | air sweep + rising arpeggio + low hit |
| After | fades out to DSH | — |

## Screenshots

Captured from a real DSH `0.4.0-rc.1` Web UI session. The top-right `BUILD 0.4.0-RC.1` readout is detected at runtime, not hardcoded:

| Dark theme | Light theme |
| :---: | :---: |
| ![Dark theme runtime screenshot](screenshots/runtime-dark.png) | ![Light theme runtime screenshot](screenshots/runtime-light.png) |

After a DSH upgrade, restart or refresh the page and the label follows the newly running version with no plugin changes.

## Install

### 1. Plugin market (recommended)

Once listed on [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin), search **"DeepSeek HARNESS Boot Splash"** in dshmarket or the DSH **Plugins** page and install with one click.

### 2. Add the index source

DSH 0.2.1+ can read custom market indexes (enable the experimental "Custom plugin markets" bundle). In **Plugins → Discover → Index sources**, add:

```
https://cdn.jsdelivr.net/gh/XHSecurity/dsh-tech-splash@main/market/index.json
```

Fallback:

```
https://raw.githubusercontent.com/XHSecurity/dsh-tech-splash/main/market/index.json
```

The file is a `format: 1` index regenerated on every release by `npm run market:index`.

### 3. Install by package name

In **Plugins → Add plugin**, or with the CLI:

```sh
dsh plugin add dsh-tech-splash
```

You can also paste the repository URL: `https://github.com/XHSecurity/dsh-tech-splash`.

### 4. Local development

Clone the repository and install it from a local directory (the plugin manager dialog, or an agent calling `plugin_manager install_bundle`). Development installs are symlinks, so edits apply on refresh.

## Usage

- The splash plays on every page load (a refresh counts as a launch).
- Click during boot to fast-forward to ready; click once ready to enter.
- <kbd>Enter</kbd> behaves like a click.
- Toggle sound at the top-right. Browser autoplay policies may silence the boot cues until the first interaction; the click-to-enter sound always plays.
- Theme follows DSH settings (system / light / dark) without a restart.

## Compatibility

- DSH: `^0.4.0-rc.1` (developed and verified on 0.4.0-rc.1; versions 1.2.0 and earlier target `>=0.2.1-rc.3 <0.3.0` and need the older DSH).
- Platform: the DSH Web UI inside the desktop app or a browser; uses only `shell.overlay` and `locale`, with the theme read from the standard `useTheme` slot prop.
- No dependencies, no build step, no host-side logic.

If a DSH upgrade breaks it, adjust `engines.dsh` and `dsh.compatibility.dshReleases` in `package.json`, then regenerate the market index.

## Customize

| What | Where |
| --- | --- |
| Duration | `BOOT_MS` in `client.js` (default 2400 ms) |
| Log / title / hint copy | `ZH` and `EN` dictionaries in `client.js` |
| Sound level | `master.gain.value` and per-cue `gain` in `createSound()` |
| Sound pitch | frequencies in `stage()` / `ready()` / `enter()` |
| Black-and-white palette | `--tfs-*` variables on `.tfs-root` and `.tfs-root.is-light` |
| Mark size | `WHALE_SCALE` in `client.js` |
| Plugin card text | `locale/zh.json`, `locale/en.json` `meta` |

Run `npm run check` after editing.

## Project layout

```
.
├── client.js                  # browser half: splash, sound, theme sync
├── index.js                   # host half (empty)
├── cordis.patch.yml           # bundle entry
├── icon.svg                   # black-and-white plugin icon
├── locale/{zh,en}.json        # plugin card title and description
├── screenshots/               # runtime screenshots (dark / light)
├── market/index.json          # format 1 market index (generated)
├── scripts/make-market-index.mjs
├── scripts/test-version.mjs   # version readout regression test (run by npm run check)
├── docs/PUBLISHING.md         # release and listing guide
└── .github/workflows/         # CI checks and tag publishing
```

## Development and release

```sh
npm run check          # syntax + JSON checks
npm run market:index   # regenerate the market index
npm run market:check   # fail when the index drifted from the package
npm pack               # build a publishable .tgz
```

The full release flow (npm publish, GitHub Release, awesome-dsh-plugin submission, index update) is in **[docs/PUBLISHING.md](docs/PUBLISHING.md)**.

## Limitations

- Autoplay policies may silence boot cues until the first interaction.
- The splash plays on every page load; there is no persisted "skip next time" switch.
- Cues are synthesized, so they are electronic and light rather than sampled.

## License and credits

- Code released under [MIT](LICENSE), Copyright © 2026 XHSecurity.
- The whale mark comes from DeepSeek's official brand artwork (`welcome-brand.svg`) and remains DeepSeek's property. This is an **unofficial community plugin**, not affiliated with or endorsed by DeepSeek.
- The splash registers into DSH's `shell.overlay` slot; thanks to DeepSeek Harness for the plugin system.
