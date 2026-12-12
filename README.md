# BA Atlas

**Live app:** https://uditjain8792.github.io/Ba-atlas/

An animated, scroll-driven study app for business analysis concepts, based on the ideas in the BABOK® Guide v3.
One codebase ships in three forms:

| Form | What it is | Where |
|---|---|---|
| Web app | Static site, works in any modern browser | `www/` (built from `src/`) |
| Installable app (PWA) | Same site, works offline and installs to the home screen or desktop | `www/` with `manifest.webmanifest` and `sw.js` |
| Native apps | Capacitor wrappers for Android and iOS | `android/`, `ios/`, debug APK in `dist/` |

## What's inside

A multi-page app with page transitions. Desktop has a sidebar; phones have bottom tabs with a menu. Every page has breadcrumbs, a back button and previous/next links.

| Page | Address | What it shows |
|---|---|---|
| Home | `#home` | Continue where you left off, the 9-module learning path with progress bars, technique of the day |
| Basics | `#basics` | What BA is, who does it, the five building blocks |
| Core concept model | `#core` | Sticky, scroll-driven walkthrough of the six concepts with a worked example |
| Requirements | `#requirements` | Classification schema, requirements versus designs, key terms |
| Stakeholders | `#stakeholders` | The 11 generic roles |
| Knowledge areas | `#areas`, `#ka-3` … `#ka-8` | Overview and how areas connect; one page per area with its tasks and top techniques |
| Task pages | `#task-3-1` … `#task-8-5` | 30 pages: purpose, animated input-to-output flow, elements, techniques, mark as learned |
| Competencies | `#skills` | 6 groups with animated bars |
| Techniques | `#techniques`, `#tech-<name>` | Search and filter by area; 50 detail pages with every task that uses it and related techniques |
| Perspectives | `#perspectives` | Pinned section that scrolls sideways through the 5 perspectives |
| Quiz | `#quiz` | 12 random questions, best score saved |
| My progress | `#progress` | Overall ring and progress per module and area, with reset |

Search everything with `/` or the search button. Progress (86 items) is saved on the device. Motion is switched off for users who set "reduce motion", and light and dark themes are both supported.

All explanations are written in plain language rather than copied from the guide. The app is an independent study aid and is not affiliated with or endorsed by IIBA®.

## Develop

```bash
npm install
npm run build          # src/ → www/
npm run serve          # build and serve at http://localhost:5173
```

Edit content in `src/index.html`: the `CORE`, `REQ`, `KA`, `TECH`, `PERSP` and `QUIZ` arrays near the top of the script. Each page is a function in `V` (for example `V.task`), and the learning-path order is the `PAGES` list. The mapping of techniques to tasks is in `src/map.json`.
When you change files, bump `VERSION` in `src/sw.js` so installed copies update.

## Deploy the web app / PWA

The live site is served by GitHub Pages from the `gh-pages` branch, which holds the contents of `www/`. After changing `src/`, run:

```bash
npm run deploy   # builds www/, commits it, and pushes it to gh-pages
```

Then push `main` as usual. Changes appear on the site within a minute or two. Bump `VERSION` in `src/sw.js` so installed copies pick up the update.

`www/` also works on any other static host (Netlify, Vercel, S3 and so on). It must be served over HTTPS for the app to install and work offline.

## Android

A debug build is in `dist/BA-Atlas-debug.apk`. To install it on a phone, allow installs from unknown sources and open the file.

To rebuild, you need the Android SDK and JDK 21:

```bash
npm run build && npx cap sync android
cd android && ./gradlew assembleDebug      # → app/build/outputs/apk/debug/app-debug.apk
./gradlew bundleRelease                    # Play Store bundle (configure signing first)
```

Or run `npm run android` to open the project in Android Studio.

## iOS

This needs a Mac with Xcode. Run `npm run ios`, choose your team under Signing & Capabilities, then run the app on a simulator or a device, or archive it for the App Store.

## Change the app id

`capacitor.config.json` uses `com.baatlas.app`. Change it to your own reverse-domain id before publishing to the stores.
