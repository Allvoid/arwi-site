# Ar site

Hub for three projects by one author: ArWi (customisation of Windows 10/11), Arsound (a SoundCloud mod for Android)
and mods for RimWorld. Static files only, made for GitHub Pages: no build step, no dependencies (fonts come from Google
Fonts and load without holding up the page).

## Pages

- `index.html` — the hub. The reception asks two questions: what the visitor came for (Arsound, ArWi or RimWorld mods)
  and what they need (download, features, install, demo, collection and so on), then opens the right page, channel or
  Workshop page. The chosen project stays visible as context; "Choose another" or Escape starts over. Without
  JavaScript the three project cards are ordinary links. Below the reception: the three projects as windows, the status
  row, what the projects have in common, and contacts.
- `arwi.html` — the ArWi home. Says plainly that ArWi is still in development: it cannot be downloaded yet, the release
  is planned for winter on Steam, news comes out in the Telegram channel. The three "windows" open the demo, the
  articles and the Telegram channel. Then what ArWi is, features, lightness (50–80 MB of RAM on average with every
  module on: the bar, all widgets, all mini-folders and a static wallpaper; up to 200 MB with all of that plus live
  wallpapers), real footage of the themes, the theme gallery (each card opens the demo with that theme,
  `demo.html#t=<id>`), themes as code and the Telegram card.
- `demo.html` — the demo: a simplified desktop mock-up with real ArWi themes, wallpapers and animations, laid out in a
  fixed 1280x760 space and scaled to the screen. A notice window says that nothing is downloaded or installed and that
  the real app is a Windows program coming to Steam. The visitor picks one of the built-in themes, the bar look (ArWi,
  Windows 11, Windows 10, Waybar, Dock, with labels), edge, length, thickness, rounding, transparency, colour or
  gradient, dock wave, bar behaviour under a maximised window, popup animation, widgets, widget panel edge and hiding,
  wallpaper (theme, gallery, gradient, own file), mini-folder shape, window magnet, inertia and border. The state is kept
  in `localStorage` and can be shared as a link (`#b=...`).
- `articles.html` — articles. Topics on the left (a horizontal strip on phones), one article at a time on the right in an
  ArWi-style window; the address keeps the topic so it can be linked to: `#why` (why ArWi and not the alternatives — the
  main one), `#steam` (the Steam release), `#paid` (why ArWi is paid), `#custom` (what can be customised; ArWi is a core
  first of all), `#resources` (resource use), `#platforms` (Windows 10 and 11), `#stack` (C++, own core, no Electron or
  WebView), `#who` (there is no "we": one solo developer).
- `arsound.html` — Arsound: what it does (downloads, own music from the phone, "My Wave", effects, offline playback),
  the offline band, three install steps and four answers. Version 1.3.6, 64-bit Android 12L and newer; the APK is
  published in Telegram, the source and patches are on GitHub.
- `rimworld.html` — RimWorld mods for 1.6 and 1.7: the four ArPerfidy parts (Belial, Spies, Settlements, Minds) with a
  link to the collection, small mods (Speed Please, Odyssey Russian Fix, Implant Salvage, Item Reroll, Mod Folders),
  older mods with GitHub links where the source exists, install steps and the Workshop profile. Newer mods live on the
  Steam Workshop only.

There are no payment, public-offer, premium-access, privacy or terms pages, and there should not be: everything on the
site is a description and a link to where the thing can be downloaded. Do not add a checkout, a price table or a
"premium" section.

Every card on the site is an ArWi window (`.awin`: a title bar with a dot, the title and the window buttons, then the
body), the same as the three cards on the hub. Every tile reacts to hover (accent border and glow, lit title bar, red
close button, glowing number, slightly bigger icon); card text stays in place. Nothing tilts, and there is no light spot
following the cursor (removed 20.11).

The header is the same on all six pages: the Ar logo, Projects / ArWi / Arsound / RimWorld, EN / RU, GitHub (Workshop on
the RimWorld page). Below 860 px the links fold into a burger menu; on project pages the text comes before the artwork.
Page-to-page navigation uses cross-document View Transitions where the browser supports them.

## Scripts

- `js/themes.js` — theme data, generated from ArWi `native-ui/data/theme-presets.json` (palettes, radii, shadows, bar
  colours). The site still lists 13 themes; ArWi has more since (Туман, Хвоя, Кармин), so the articles say "more than
  ten".
- `js/i18n.js` — English / Russian, see below.
- `js/site.js` — effects shared by every page: nav, the mobile burger, reveal on scroll, the demo bar wave, the theme
  gallery, the typed "theme as code" demo, the real footage, the hero clock.
- `js/hub.js` — the two-step reception on `index.html`. The project and intent lists live at the top of the file; the
  first intent is selected automatically, and external links open in a new tab.
- `js/app.js` — the builder, `demo.html` only. `#t=<theme id>` puts that theme on the current build.
- `js/articles.js` — topic switching on `articles.html`.

## Languages

English (default) and Russian, switched by EN / RU in the header; the choice is kept in `localStorage`. The pages and the
builder are written in Russian; `js/i18n.js` swaps every Russian text node and the `title`, `placeholder`, `aria-label`
and `alt` attributes for the English text from its `EN` table (exact match on the trimmed text) or its `PATTERNS`
(texts built from parts, such as "Desktop 2"). It also translates `meta[name=description]` and the `og:title` /
`og:description` cards. A `MutationObserver` translates whatever the builder or the hub renders later, and switching
back to Russian restores the originals. New Russian text needs a line in `EN`; to find what is missing, switch to
English and look for Cyrillic left on the page.

The articles are long, so each one is written twice instead: a `.lang-ru` block and a `.lang-en` block, and CSS shows
the one that matches `html[lang]`. Only the topic titles in the left column go through the `EN` table; the checker
should skip `.lang-ru` bodies.

## Where the data comes from

- `assets/wall/*.webp` and `assets/live/*.mp4` are the built-in ArWi wallpapers (`native-ui/assets/wallpapers`).
- `assets/logo.svg` is the ArWi bar logo, `assets/splash.svg` is the ArWi start-up animation, set here to play once
  and keep the logo on screen (a loop kept the hero redrawing forever).
- `assets/wall/thumb/*.webp` are 640x360 copies of the wallpapers for the small previews (theme gallery, theme and
  wallpaper cards in the demo). Make one for every new wallpaper.
- `assets/real-themes.mp4` is a silent full-screen recording of the real desktop cycling through the themes (ArWi
  `docs/private/promo-1112/assets/theme_cycle_all.mp4`, scaled to 1600x900). The widget panel was hidden in that take.
- Motion curves are the ArWi ones: edge reveal `cubic-bezier(.2,1.45,.35,1)` with overshoot, conceal
  `cubic-bezier(.45,0,.25,1)`, popup slide `cubic-bezier(.16,.9,.3,1)`, hover colour 0.16 s.
- Arsound facts come from the app's README (`Allvoid/arsound`): 1.3.6, target SoundCloud 2026.12.03, arm64-v8a and
  x86_64, Android 12L by default, APK in `t.me/arsound_git`, patches at
  `https://raw.githubusercontent.com/Allvoid/arsound/main/patches.json`.
- RimWorld descriptions and links come from `C:\Ar\rimworld-mods\workshop\release.py`, the Workshop IDs from
  `workshop/ids.json`; the hub's collection link is `id=3840249909`. When a mod moves versions or gets a new ID, update
  `rimworld.html` (and the intent list in `js/hub.js` if the download target changes).

When ArWi gets a new theme or feature, update `js/themes.js` and the texts in the pages. After changing CSS or JS, bump
the `?v=` number on the style and script links of all six pages so browsers fetch the new files.

## Keeping it smooth

Measured 20.11 in Chrome with software drawing and a 4x slower CPU (a weak laptop). The rules that came out of it:

- No `backdrop-filter` blur outside the demo desktop. A blur under the fixed header was redrawn on every scroll frame
  and caused most of the stutter; the ArWi windows sit on a flat background, so their blur showed nothing anyway.
- Animate `transform` and `opacity` only. `width` (meter bars, widget tracks) and `box-shadow` (the pulsing dot) made
  the page recalculate or repaint on every frame.
- No endless animation that keeps the page busy: the hero wallpaper is still, the splash plays once, the typed code
  pauses off screen, the demo clock blinks its colon from the one-second tick and writes only changed values.
- Small previews use `assets/wall/thumb`, never the 2560x1440 wallpapers.
- The reception is a plain form in a window: no blocking overlay, no focus trap, no scroll lock. `[hidden]` really
  hides an element; the chosen project card stays in place as context.

## Local preview

Run `serve.cmd` and open http://127.0.0.1:8417 (needs Python).

## Publishing

GitHub Pages from the `main` branch, root folder.
