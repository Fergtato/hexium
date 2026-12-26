# Changes

Newest first. Each version says what changed and what apps have to do. Apps never change by themselves: they stay on their version until someone runs `npm run hexium update`.

The number says how much work to expect:

- **1.0.x**: a fix. Update and look the app over.
- **1.x.0**: something new or a changed look. There may be pages to adjust.
- **x.0.0**: something was removed or renamed. Expect to edit code.

## 1.0.0

The first version: everything Cortex and Audium shared, now in one place.

- Components, 37 themes and phone behaviour, from Cortex's `packages/ui`.
- `shell.css`: the sidebar toggle, sign-in card, phone bar and app drawer. Cortex and Audium each had a copy.
- `media.css`: the Music styles (`mu-`). Cortex and Audium each had a copy.
- `DialogProvider` and `useDialog`, `attachSwipeBack`, and `useTheme`, which keeps the page on the chosen theme.
- `SettingsGroup`, `SettingsRow` and `ThemeSettings` for settings pages, and `PhoneBar` for phones, from Audium.
- Audium's player icons: `pause`, `next`, `prev`, `queue`, `mic`, `volume`, `mute`, `moon`, `radio`, `disc`, `chart`, `info`, `refresh`, `logout`, `share`.

### In each app

- Follow "Moving an app to Hexium" in the README.
- Pass your own `logo` to `AppRail`. It no longer has one of its own.
