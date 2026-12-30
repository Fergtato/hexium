# The Hexium guide

How apps built with Hexium look and behave, and why. It covers the decisions the components can't make for you: what goes where, when to use which, how to word it.

**If you're an agent building or changing an app:** read "Principles", "Page layout" and "Phones" first, then the section for what you're making. Where the app and this guide disagree, the guide wins, unless the app's own `AGENTS.md` lists that exception. If the guide doesn't cover something, follow the principles, then suggest adding the answer here.

- [Principles](#principles)
- [Page layout](#page-layout)
- [Phones](#phones)
- [Colour](#colour)
- [Type](#type)
- [Shape, borders and depth](#shape-borders-and-depth)
- [Spacing](#spacing)
- [Which component](#which-component)
- [Pop-ups, menus and full pages](#pop-ups-menus-and-full-pages)
- [Loading, empty and error states](#loading-empty-and-error-states)
- [Settings pages](#settings-pages)
- [Media pages](#media-pages)
- [Motion](#motion)
- [Icons and logos](#icons-and-logos)
- [Words](#words)
- [Accessibility](#accessibility)
- [Never](#never)
- [Checking your work](#checking-your-work)

## Principles

1. **An instrument, not a showpiece.** The person's data is the picture and the app is the frame. If something glows, pulses or decorates, remove it. These are tools people open every morning.
2. **One signal colour.** Everything is near-black and grey except the accent. The accent means "this is active, playing, switched on or needs you". If two unrelated things on a screen are accent-coloured, one of them is wrong.
3. **The same frame everywhere.** Sidebar, top bar and page never move between pages or between apps. Only what's inside them changes, so knowing one app means knowing them all.
4. **Everything follows the theme.** There are 37 themes, light and dark. Use tokens (`var(--ink-200)`), never a fixed colour, radius or font, and all of them work without extra effort.
5. **Phones are first class.** A page isn't finished until it works at 393px wide with a thumb.

## Page layout

```
┌────┬────────────┬──────────────────────────────────────────┐
│rail│  sidebar   │ top bar: Crumb / Crumb         [actions] │  56px
│64px│  248px     ├──────────────────────────────────────────┤
│    │ ▸ View     │ Page title                               │
│    │   View  12 │ One muted line                           │
│    │ ── GROUP   │ ┌───────┬───────┬───────┐                │
│    │   Item   4 │ │ Panel │ Panel │ Panel │                │
│    │ + Add …    │ └───────┴───────┴───────┘                │
└────┴────────────┴──────────────────────────────────────────┘
```

- **Rail** (`AppRail`): only for a suite that switches between apps, like Cortex. A single app leaves it out and puts its logo and name in the sidebar's title.
- **Sidebar** (`Sidebar`): where you can go in this app. Main views first with no label, then labelled groups. Counts sit on the right. A group that people add to ends in "New …". Settings sits at the foot.
- **Top bar** (`TopBar`): breadcrumbs on the left, page actions on the right, with at most one primary button.
- **Page** (`.cx-canvas`): a title (`.cx-page-head`), at most one muted line under it, then content. One title per page.
- **Width:** let dashboards, grids and tables fill the page. Settings and forms stop at 1040px and centre. Running text stops at 72 characters.
- **Dashboards** are a `Grid` of `Panel`s. Usual spans out of 12: 4+4+4 for figures, 6+6 for a list and a chart, 8+4 for main and detail, 12 for tables.
- **Lists aren't boxed twice.** Rows divided by `--line-100` need no card around each one.

| Right | Wrong | Why |
| --- | --- | --- |
| "Save" as the one primary button, "Preview" as secondary | "Save", "Preview" and "Share" all primary | If everything stands out, nothing does |
| Figures in one `Panel` each, on the page background | A `Panel` inside a `Panel` inside a card | Nested boxes add lines without adding meaning |
| Filters in the address (`?tab=albums`) | Filters kept only in the page's memory | Going back, reloading and sharing should land in the same place |

**Going back** returns to the same scroll position. Remember it for each address.

## Phones

Phone mode is any window 639px wide or less. `phone.css` changes sizes, and `usePhone()` tells components.

- **The sidebar becomes a floating bar** (`PhoneBar`) at the bottom with 3 to 5 of the main views, each an icon with a one-word label. An app with more places than that gets a "Library" or "More" page listing the rest.
- **Tapping the current tab** goes to the start of that tab, then scrolls to the top.
- **Pages below a tab's start** show a back chevron at the top left (`cx-top__back`, a small ghost `Button`), lined up with the page's edge. Page actions that don't fit go into an `OverflowMenu`.
- **Pop-ups become sheets** from the bottom. `Popover`, `Menu` and `Modal` do this themselves.
- **Smallest sizes:** running text 16px, labels 13px, text fields 16px (iOS zooms the page below that), icons 18px (20px alone in a button), anything you tap 44px. The bar's own labels are smaller, 10.5px under 26px icons, as on iOS. Draw a control smaller if you like, but give it an invisible `::before` that reaches 44px, as `phone.css` does.
- **Nothing scrolls sideways** except a row that is meant to, such as chips or cards. Give those rows `data-own-swipe`, so they don't trigger swipe back.
- **There's no hover.** Anything revealed on hover goes in `@media (hover: hover)`, and is simply visible in `@media (hover: none)`.
- **Swipe from the left edge goes back** in an app opened from the Home Screen (`attachSwipeBack`).
- **The keyboard covers the page.** `installKeyboardInset()` sets `--kb`. Anything fixed to the bottom has to move up by it.
- **Use `100dvh`**, not `100vh`, and `--safe-top` and `--safe-bottom` near the edges.
- **Status bar:** `apple-mobile-web-app-status-bar-style` is `default`. `black-translucent` blurs the top of the page on iOS 26.

## Colour

| Token | Use it for |
| --- | --- |
| `--bg-000` | The rail and the window itself |
| `--bg-100` | The sidebar, and wells such as text fields |
| `--bg-200` | The page |
| `--bg-300` | Panels, secondary buttons, dialogs |
| `--bg-400` | Hovered rows, placeholders behind pictures |
| `--line-100` | Dividers and panel edges |
| `--line-200` | Quiet control edges |
| `--line-300` | Edges that say "you can use this": checkboxes, outline buttons |
| `--ink-100` | Main text |
| `--ink-200` | Secondary text |
| `--ink-300` | Labels, counts, units. Short text only |
| `--accent`, `--accent-soft`, `--on-accent` | The one signal colour, a tint of it, and text on top of it |
| `--positive`, `--negative`, `--info` (each with `-soft`) | Status |
| `--data-1` to `--data-4` | Charts |
| `--fill-hover`, `--fill-active`, `--fill-strong` | Hovered, pressed and selected backgrounds |

- **The accent marks a state:** the current tab, a switch that's on, the song that's playing, the highlighted bar, the focus ring. The main button is **ink, not accent** (`variant="primary"`).
- **Status is never colour alone.** Pair it with a word, a sign or an arrow.
- **Charts** start in ink (`--data-1`). The current period is `--data-2`, which follows the accent. Use `--data-3` and `--data-4` only for real extra series.
- **Colour from content** is welcome: covers, photos, a category the person picked. Colour from the app is not.

| Right | Wrong | Why |
| --- | --- | --- |
| `color: var(--negative)` with "£120 over budget" | A red number with no words | Colour alone is lost on colour-blind readers |
| Accent on the playing song's title | Accent on every heading | The accent stops meaning "active" |
| `background: var(--bg-300)` | `background: #101012` | It stays dark in every light theme |

## Type

- **Sans** (`--font-sans`) is for everything people read. **Mono** (`--font-mono`) is for labels, dates, counts, units and shortcuts. **Display** (`--font-display`) is for large figures only, never words.
- Use the text tokens, which change size on phones:

| Token | Use it for |
| --- | --- |
| `--text-page-title` | The page's title, once |
| `--text-heading` | Titles in dialogs and content |
| `--text-body`, `--text-body-sm` | Text, and dense rows |
| `--text-label` with `letter-spacing: .08em` and capitals (`.cx-label`) | Names of panels, groups and fields |
| `--text-data` | Times, units, small figures |
| `--text-metric-xl`, `--text-metric`, `--text-metric-sm` | Figures. `Stat` applies them |

- **Capitals only in the mono label style**, and only for a few words. Never a sentence in mono or capitals.
- At most two weights in one panel.
- Figures line up: use `font-variant-numeric: tabular-nums` wherever numbers change or stack.

## Shape, borders and depth

- **Controls are nearly square** (`--control-radius`), **panels round a little more** (`--radius-md`), **dialogs and large cards most** (`--radius-lg`). Never type a radius: themes change them.
- **Pages, panels and cards are flat.** Depth is only for things floating above the page: menus, pop-ups, dialogs, toasts and the phone's bar. They share `.cx-floating`, `--shadow-pop` and `--shadow-modal`.
- **Corner brackets** (`bracket` on `Button` or `Panel`) mark the single most important thing on a screen. Most screens have none.
- **Artists and people are round, works are square**: see [Media pages](#media-pages).

| Right | Wrong | Why |
| --- | --- | --- |
| A card with a `--line-100` border | A card with a shadow | Shadows mean "floating above the page" |
| A card's border brightens on hover | A card grows or glows on hover | Hover lifts are 1px at most |

## Spacing

- Steps: `--space-1` 4, `--space-2` 8, `--space-3` 12, `--space-4` 16, `--space-5` 24, `--space-6` 32, `--space-8` 48.
- Between panels 8. Inside a panel 16. Between a heading and its content 16. Between sections of a page 48, or 32 on phones.
- Controls are `--control-h` tall, or `--control-h-sm` in panel heads and the top bar.
- Never set heights or spacing in fixed pixels where a token exists: people can choose compact or comfortable spacing.

## Which component

Look here before writing your own. If you need something new that another app could use, add it to Hexium.

| To… | Use |
| --- | --- |
| Do something | `Button`: `primary` (one per screen), `secondary` (default), `ghost` (quiet, in rows and bars), `danger` (deletes), `outline` (rare, technical) |
| Turn a setting on or off, at once | `Toggle` |
| Tick off a task, or select several things | `Checkbox` |
| Choose one of 2 to 5 short options | `Segmented`. On phones it turns into a dropdown when it doesn't fit; `fold="always"` does it for any long row of tabs or filters |
| Choose one of many | `.cx-select`, or a `Menu` |
| Type text | `Input` |
| Pick a date | `DateField` (with a label) or `DateInput`. Never `<input type="date">` |
| Rename something in place | `InlineRename` |
| Show the frame of an app | `AppShell`, `AppRail`, `Sidebar`, `TopBar` |
| Show the main views on a phone | `PhoneBar` |
| Group content on a dashboard | `Grid` and `Panel` |
| Show one figure | `Stat` |
| Show progress towards a total | `Meter` |
| Show a short status or category | `Badge` |
| Show a keyboard shortcut | `Kbd` |
| Compare amounts over time | `BarChart` |
| Rank things by amount | `RankedBars` |
| List actions on something | `Menu` with `MenuItem`, `MenuSeparator` and `MenuTitle` |
| Hold page actions that don't fit | `OverflowMenu` |
| Show a small floating panel | `Popover` |
| Ask a question or edit something briefly | `Modal`, or `useDialog()` for yes/no and one-line answers |
| Show that something is loading | `Skeleton`, or `Spinner` for under a second or two |
| Fill an empty page or panel | `EmptyState` |
| Lay out a settings page | `SettingsGroup`, `SettingsRow`, `ThemeSettings` |
| Preview another theme | `ThemeScope` |

## Pop-ups, menus and full pages

| Use | When |
| --- | --- |
| **Menu** | Actions on one thing. Up to about 8, the dangerous one last, after a separator |
| **Popover** | A choice or a small setting next to what it changes. No Save button: it applies at once |
| **Modal** | A short task that interrupts, then returns you to the same place: create, edit, confirm. It fits on one screen |
| **Full page** | Anything with its own address, that you'd link to, come back to or spend more than a minute on |

- **Never open a modal from a modal**, except a yes/no question.
- **Undo beats "Are you sure?"** Delete at once and offer Undo in a toast. Ask first only when it can't be undone, and say what will be lost.
- **The confirm button names the action**: "Delete playlist", not "OK" or "Yes".
- **Never use the browser's own** `alert`, `confirm` or `prompt`. They freeze the page.
- **Escape closes the top layer only**, and focus returns to what opened it. The components handle it. An overlay of your own needs `useLayer`, `useFocusTrap` and `data-layer-open`.

## Loading, empty and error states

Every page that loads something needs all three.

- **Loading:** `Skeleton` blocks in the shape of what's coming, so nothing jumps. Keep showing old content while new content loads.
- **Empty:** say what goes here and offer the one action that fills it. "No playlists yet. Make one to group songs you like." with a **New playlist** button.
- **Nothing found:** repeat what was searched for, and suggest a way out: "No results for 'blu'. Try fewer letters."
- **Error:** say what happened and what to do, next to where it happened. "Couldn't reach Navidrome. Check it's running, then try again." with a **Try again** button.
- **Toasts** confirm something that just happened elsewhere, or offer Undo. Never put an error that needs action in a toast.

## Settings pages

- Group by what the person wants to change, not by how the app works: "Sound", not "Playback engine".
- One setting to a row (`SettingsGroup` and `SettingsRow`): name on the left, one short line of help under it if needed, control on the right.
- Changes apply at once. Use a Save button only for things that must go together, such as a server address and its password.
- Dangerous actions go last, in their own group.
- Every app offers **Appearance**: theme, accent and "Match the system". `ThemeSettings` is the whole section.
- Saved passwords and keys are never shown again. Say that one is saved and offer to replace it.

## Media pages

For music, films, books and similar. Styles are in `media.css` (`mu-` classes).

- **Pictures carry the colour.** Keep everything around them grey.
- **People are round, works are square** (or poster-shaped), so you can tell them apart at a glance.
- **Cards** (`.mu-card`) are a picture, a title and one muted line. No border around the card, no buttons at rest except on touch.
- **Rows of cards** have a heading, and "See all" if there's more.
- **Detail pages** open with the picture, kind, title, one line of facts, then actions: the main one first.
- **The accent** marks what's playing or what you already have.
- A blurred wash of the picture behind a heading is the one decoration allowed, kept faint enough that text stays readable.

## Motion

- 120 to 260ms, with `--dur-1`, `--dur-2`, `--dur-3` and `--ease-out`. `--ease-spring` is only for small confirmations, like a switch.
- Motion answers an action or marks a change of page. Nothing loops except loading.
- Entrances use fill mode `backwards`, never `both`: `both` leaves a transform on, and fixed children then land in the wrong place.
- Everything stops under `prefers-reduced-motion`. `styles.css` does this for CSS; check it yourself for anything moved by script.

## Icons and logos

- Use `Icon`. It's a 24px grid with a 1.5px line, coloured by the text around it. 16px in rows and buttons, 20px in the rail, 26px in the phone's bar.
- Missing one? Draw it on the same grid and add it to `src/components/Icon.tsx` in Hexium, not to the app.
- An icon with no text beside it needs an `aria-label` and a `title`.
- **App logos belong to the app**, not Hexium. They're one colour (ink), drawn as isometric blocks, and readable at 22px. The app passes its own to `AppRail` or the sidebar's title.

## Words

- **Sentence case** everywhere: "Add to playlist", not "Add To Playlist".
- **Short and factual**, like a readout: "Synced 2 min ago", "4 songs added". No exclamation marks, no "Oops", no emoji.
- **Buttons say what happens:** "Sign out", "Delete 3 songs". Three words is plenty.
- **The same name throughout.** If the button says "Request", the message says "Requested" and the page is "Requests".
- **Everyday words, not the system's:** "Couldn't sign in", not "Authentication failed (401)".
- **British spelling.** Dates as "22 Dec 2026", with `dateLocale()`. Units after the number: "58 bpm", "2 hr 46 min".

| Right | Wrong |
| --- | --- |
| "Couldn't save. Check your connection and try again." | "Oops! Something went wrong 😕" |
| "Delete playlist" | "Confirm" |
| "No downloads yet" | "Nothing to see here!" |

## Accessibility

- Everything works from the keyboard, in reading order, with the focus ring visible. Never remove it without `box-shadow: var(--focus-ring)` in its place.
- Text is at least 4.5:1 against its background, control edges and the accent 3:1. All built-in themes pass; a new pairing of tokens needs checking.
- Things you press are `<button>`, things that go somewhere are `<a href>`.
- Announce changes that appear by themselves with `role="status"`, or `role="alert"` for errors.

## Never

- A colour, font or corner radius typed into an app's stylesheet
- A shadow on something that isn't floating
- More than one primary button on a screen
- Gradients, glows or neon as decoration
- The browser's own dialogs or date picker
- A copy of a Hexium component or stylesheet inside an app
- An app overriding a `cx-` class to look different. If the look should change, change it here

## Checking your work

1. Look at the page at 1280px and at 393px, with real-length text, not "Test".
2. Look at it in Dark, in Light, and in one theme with a strong look, such as `phosphor-green` or `bevel-light`.
3. Go through it with only the keyboard.
4. See its loading, empty and error states.
5. Search the app's stylesheets for `#` and `rgb(`. Anything found should be a token.
