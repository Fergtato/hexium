# Hexium

The shared design system for the user's apps (Cortex, Audium and those to come). A change here reaches every app once it updates, so change the shared look here and never in an app.

## What's where

- `GUIDE.md`: the rules apps follow. It ships inside the package.
- `CHANGELOG.md`: what changed and what each app has to do. It ships too, and `hexium update` prints it.
- `src/`: components, stylesheets and themes. `src/index.ts` lists everything apps can import.
- `src/themes/*.json` are generated. Edit `scripts/build-themes.mjs`, then run `npm run themes`.
- `demo/`: every component on one page (`npm run dev`).
- `template/`: the starting point for new apps (`scripts/new-app.mjs`).
- `bin/hexium.mjs`: the update command apps run.

## Changing something

1. Change it in `src/`. Keep it general: nothing about one app, no logos, no server calls.
2. **Update `GUIDE.md` in the same change** if a rule changed or a component is new. A test fails if a component isn't in it.
3. Show new components in `demo/`.
4. Look at it at 1280px and 393px, in Dark, Light and `phosphor-green`.
5. Run `npm run check`.

Rules for the code:

- Stylesheets use tokens only, and nothing may be reachable only by hover. Tests check both.
- Class names start with `cx-` (`ph-` for the phone's bar, `mu-` for media, `auth-` for sign-in). Renaming one breaks every app, so it's an x.0.0 change.
- `phone.css` overrides sizes, so apps load it after the other stylesheets. New phone rules can sit beside the component, inside `@media (max-width: 639px)`.
- React stays on 18 while Cortex needs it.
- Pin exact dependency versions at least two weeks old.

## Releasing

Apps only see releases, so an unreleased change reaches nobody.

1. Pick the number: 1.0.x for a fix, 1.x.0 for something new or a changed look, x.0.0 when something is removed or renamed.
2. Set it with `npm version <number> --no-git-tag-version`.
3. Add it at the top of `CHANGELOG.md`: what changed, then an **In each app** list. Write that list for an agent that has only the app in front of it: what to look for, what to change it to, and why. If there's nothing to do, write "Nothing to change. Look the app over after updating."
4. Merge to `main`, then push a tag: `git tag v<number> && git push origin v<number>`. GitHub checks and publishes it.

Update apps only when the user asks. Suggest it after a release.
