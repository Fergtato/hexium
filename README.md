# Hexium

One design for all my apps: the components, 37 themes, phone behaviour, and the written rules they follow. Change it here once, and each app picks it up when it updates.

![The demo's overview page in the dark theme](docs/images/overview.png)

Used by [Audium](https://github.com/Fergtato/audium) and Cortex.

## What's in it

| | |
| --- | --- |
| [GUIDE.md](GUIDE.md) | The brand guide: layout, phones, colour, wording, which component to use when, and why |
| [CHANGELOG.md](CHANGELOG.md) | What changed in each version, and what each app has to do about it |
| [src/](src) | The components, styles and themes |
| [demo/](demo) | Every component on one page. [See it live](https://fergtato.github.io/hexium/) |
| [template/](template) | A working app to start from |

## Changing the look of every app

1. **Here:** ask your agent for the change. It edits Hexium and the guide, adds a change list entry and releases a new version.
2. **In each app:** tell its agent "update Hexium". It runs the command below, which installs the new version and prints what to change in that app.

```bash
npm run hexium update
```

Apps stay on the version they have until you do this, so a change here can't break one by surprise. To see whether an app is behind:

```bash
npm run hexium check
```

## Starting a new app

From this folder:

```bash
npm install
```

```bash
node scripts/new-app.mjs ../my-app "My App"
```

You get a working app with the sidebar, phone bar, settings page and themes in place, and an `AGENTS.md` that tells agents to follow the guide.

## Moving an app to Hexium

For a React 18 app built with Vite:

1. Download `hexium-<version>.tgz` from the [latest release](https://github.com/Fergtato/hexium/releases/latest) into the app's `vendor` folder, and run `npm install ./vendor/hexium-<version>.tgz`. Commit the file: the app then installs without reaching GitHub.
2. Add `"hexium": "hexium"` to the scripts in `package.json`.
3. Import the styles in this order: `hexium/styles.css`, `hexium/shell.css`, `hexium/media.css` if it needs them, `hexium/phone.css`, then the app's own.
4. Import components from `"hexium"`, and delete the app's copies.
5. If it builds with Docker, copy `vendor` in before `npm ci`.
6. Copy the Design section of [template/AGENTS.md](template/AGENTS.md) into the app's `AGENTS.md`.

## Working on Hexium

```bash
npm run dev
```

```bash
npm run check
```

`check` runs the type checks and tests, builds the package and demo, then makes a new app from the template and builds that. [AGENTS.md](AGENTS.md) has the rules and how to release.

## Credits

Several themes use well-known palettes, each credited in its theme file: Catppuccin, Dracula, Gruvbox, Nord, Rosé Pine, Solarized, Tokyo Night and others. Fonts are Geist, Saira, IBM Plex, VT323 and Pixelify Sans, from [Fontsource](https://fontsource.org).

MIT licence.
