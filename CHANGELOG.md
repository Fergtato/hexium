# Changes

Newest first. Each version says what changed and what apps have to do. Apps never change by themselves: they stay on their version until someone runs `npm run hexium update`.

The number says how much work to expect:

- **1.0.x**: a fix. Update and look the app over.
- **1.x.0**: something new or a changed look. There may be pages to adjust.
- **x.0.0**: something was removed or renamed. Expect to edit code.

## 1.1.0

Phones: bigger, better placed controls. Desktop looks the same.

- Smallest sizes went up: small text 16px, labels 13px, figures 15px, small controls 40px, icons in buttons 18 to 22px.
- The top bar is 52px. The back arrow and bare icon buttons line up with the page's edges, and filled buttons no longer touch the bar's top and bottom.
- The floating bar has larger icons (26px) and slightly smaller labels (10.5px).
- `Segmented` turns into a dropdown when its row doesn't fit. `fold="always"` does it for any row, `fold="never"` keeps the buttons.

### In each app

- Give long rows of tabs or filters (four or more, or labels with counts) `fold="always"`, such as a library's filters. Leave short choices alone.
- Look for phone rules in the app's own stylesheets that set 12px labels, 15px text or 36px controls, and raise them to match (13px, 16px, 40px), or use the tokens.
- Remove any phone rule that moves or resizes `.cx-top`, its buttons or `.ph-bar__btn`: Hexium does it now.
- If the app checks its own smallest sizes, use the new ones. The bar's labels are the one exception.
- Look every page over at 393px. Text is a little larger, so look for rows that now wrap or cut off.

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
