# Ar site

Hub for three projects by one author: ArWi (customisation of Windows 10/11), Arsound (a SoundCloud mod for Android and PC: Windows and Linux)
and mods for RimWorld. Static files only, made for GitHub Pages: no build step, no dependencies (fonts come from Google
Fonts and load without holding up the page).

## Pages

- `index.html` — the hub. The hero has one step only: three project links that open the Arsound, ArWi or RimWorld page
  directly, plus three facts that hold for every project (no ads, one author, you can write to the author). The links
  block at the bottom is five equal tiles (ArWi and Arsound Telegram, RimWorld Steam Workshop, GitHub, Support). Below: the three projects as windows, the status row, what the projects have in
  common, and contacts.
- `arwi.html` — the ArWi home. Says plainly that ArWi is still in development: it cannot be downloaded yet, the release
  is planned on Steam, news comes out in the Telegram channel. The three "windows" open the demo, the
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
- `arsound.html` — Arsound: what it does (downloads, own music from the device, "My Wave", effects, offline playback),
  the offline band (short text and four icon tiles), three install steps plus a note on the PC version, and four answers
  that open and close with a height animation (`site.js`, Web Animations; the chevron follows the state). A small floating section strip (Features / Offline / Install /
  Questions / Download) appears under the header once the hero is scrolled away and marks the section being read. The
  feature grid ends with a wide card about the YouTube Music search (Arsound's own search switch). The Android APK and the Windows/Linux builds are published in Telegram (`t.me/arsound_git`, one channel for both), the source and patches are
  on GitHub. Exact app and SoundCloud versions are deliberately not shown: the app README and the Telegram channel
  carry them, so the site does not go stale.
- `rimworld.html` — RimWorld mods (with the same floating section strip): the ArPerfidy family (Belial, Spies, Settlements, Minds) with a link to the
  collection, small mods (Speed Please, Odyssey Russian Fix, Implant Salvage, Item Reroll, Mod Folders), older mods
  with GitHub links where the source exists, install steps and the Workshop profile. Newer mods live on the Steam
  Workshop only. Game versions are left to the Workshop pages for the same reason.
- `support.html` — support: one short page that sends people to the Telegram bot `@ArapplicationsBot` for requests,
  bug reports, ideas and voluntary donations. It has no checkout, prices or forms of its own. It ends with the three
  projects as cards, so it is not a dead end.

The project pages end with an "Other projects" block that links the other two, and every footer repeats the project
links, so the three projects stay one site.

There are no checkout, public-offer, premium-access, privacy or terms pages, and there should not be: the site only
describes the projects and links to where they can be downloaded. The support page is the one place for voluntary
donations: it sends people to the Telegram bot and has no prices, checkout or forms of its own. Do not add a price table
or a "premium" section.

Every card on the site is an ArWi window (`.awin`: a title bar with a dot, the title and the window buttons, then the
body), the same as the three cards on the hub. Every tile reacts to hover (accent border and glow, lit title bar, red
close button, glowing number, slightly bigger icon); card text stays in place. Nothing tilts, and there is no light spot
following the cursor (removed 20.11).

The header is the same on all seven pages: the Ar logo, Projects / ArWi / Arsound / RimWorld / Support, EN / RU, GitHub
(Workshop on the RimWorld page, the bot on the support page). Below 860 px the links fold into a burger menu: it slides in, closes by a tap outside, a link or Escape, and its label
switches between "Open menu" and "Close menu". On project pages the text comes before the artwork. Footers carry the
same links everywhere (Projects, ArWi, Arsound, RimWorld, Support).
Page-to-page navigation uses cross-document View Transitions where the browser supports them: the header has its own
transition group (`site-nav`), so it stays put while the page under it cross-fades.

## Scripts

- `js/themes.js` — theme data, generated from ArWi `native-ui/data/theme-presets.json` (palettes, radii, shadows, bar
  colours). The pages no longer state a theme count; the gallery just renders whatever is in this file.
- `js/i18n.js` — English / Russian, see below.
- `js/site.js` — effects shared by every page: nav, the mobile burger, reveal on scroll, the section strip scroll-spy,
  pausing decorations off screen, the demo bar wave, the theme gallery, the typed "theme as code" demo, the real footage, the hero clock.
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

## Writing the text

Plain spoken Russian, short sentences, concrete facts, no slogans ("Ничего лишнего", "Одна ссылка на всё") and no
first person or gendered pronouns for the author ("один человек", "разработчик"). English is written as English, not
translated word for word. Every Russian line needs an `EN` entry whose key is the exact new Russian text; the ArWi pages
keep their own wording and are not part of this rewrite. To find what is missing, open a page in English and look for
Cyrillic left on it (the `.lang-ru` article bodies are skipped).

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
- Arsound facts come from the app's README (`Allvoid/arsound`; the PC version is `Allvoid/arsound-releases`, same Telegram channel): the APK is in `t.me/arsound_git`, patches at
  `https://raw.githubusercontent.com/Allvoid/arsound/main/patches.json`. Version numbers, the SoundCloud target and
  the minimum Android version stay in that README, not on the site.
- RimWorld descriptions and links come from `C:\Ar\rimworld-mods\workshop\release.py`, the Workshop IDs from
  `workshop/ids.json`; the hub's collection link is `id=3840249909`. When a mod moves versions or gets a new ID, update
  `rimworld.html`.

When ArWi gets a new theme or feature, update `js/themes.js` and the texts in the pages. After changing CSS or JS, bump
the `?v=` number on the style and script links of all seven pages so browsers fetch the new files.

## Keeping it smooth

Measured 20.11 in Chrome with software drawing and a 4x slower CPU (a weak laptop). The rules that came out of it:

- No `backdrop-filter` blur outside the demo desktop. A blur under the fixed header was redrawn on every scroll frame
  and caused most of the stutter; the ArWi windows sit on a flat background, so their blur showed nothing anyway.
- Animate `transform` and `opacity` only. `width` (meter bars, widget tracks) and `box-shadow` (the pulsing dot) made
  the page recalculate or repaint on every frame. The hub equaliser and the phone wave are plain boxes moved on
  `transform`; every bar has its own period (1.2-1.9 s) and gets `will-change: transform` only while it is on screen, so it is
  rasterised once at full size and scaled by the graphics card (slow, tiny movement of an unprepared layer looked jerky).
- No endless animation that keeps the page busy: the hero wallpaper is still, the splash plays once, the typed code
  pauses off screen and the decorative loops (the equaliser, the phone wave, the floating badges) pause too while
  scrolled out of view; the demo clock blinks its colon from the one-second tick and writes only changed values.
- Small previews use `assets/wall/thumb`, never the 2560x1440 wallpapers.
- The hub is plain links in a window: no script, no blocking overlay, no focus trap, no scroll lock. Every project is
  one click away, and the same links stay in the header of every page.
- Reveal on scroll (hub and project pages, 09.12): the `.reveal` rule has the same specificity as the card rules
  (`.awin.feat` and the like) and used to replace them or be replaced by them, so cards either popped in with no
  animation or hovered with a slow 0.8 s lift. The reveal rule now lists the reveal and the hover transitions together,
  and `site.js` removes `.reveal` once a card has appeared, so a card goes back to its own transitions.
- No permanent `will-change` on the decorative loops (the running animation gets its own layer by itself; idle layers
  only cost memory on phones). The pulse ring of the status dot is a pseudo-element and pauses off screen with the rest
  (`.anim-paused` covers `::before` / `::after`); the hero sections carry `data-pause-offscreen`.
- The page does not fade in as a whole on load (the `body` transition is off on the hub and project pages); the page
  transition and the per-block reveal are enough.
- Touch: `:hover` shifts (`.recv-proj`, `.other-card`) are off on devices without hover, the language switch and the small
  text links get bigger tap areas.
- The polish block at the end of `css/style.css` is scoped to `.hub-page` / `.project-page`; the ArWi pages
  (`arwi.html`, `demo.html`, `articles.html`) keep their own look. Only the header (menu, language switch) and the page
  transition are shared on purpose.

## Local preview

Run `serve.cmd`: it starts the local server and opens http://127.0.0.1:8417 (needs Python 3; if the port is already
serving, it just opens the site).

## Publishing

GitHub Pages from the `main` branch, root folder.

Since 10.12.2026 the real site lives on the owner's server, `https://arapplications.ru` (`201.58.188.115`); GitHub
Pages serves redirect stubs instead from the `pages-stub` branch (see the plan
`C:\Ar\arapplications-plan-2026-12-10.md`). `main` stays the source of the site.

## Deploy

Run `deploy.cmd` to upload this folder to `201.58.188.115` as `root` (key `%USERPROFILE%\.ssh\vpn144_main_ed25519`).
It tars the folder over SSH, excluding `.git`, `.claude`, `serve.cmd`, `deploy.cmd`, `README.md` and `*.log`, unpacks
into `/var/www/arapplications.new` and only then swaps it with the live `/var/www/arapplications`; a failed upload
leaves the live site untouched. Caddy serves the folder and proxies `/api/*` to the reports receiver on
`127.0.0.1:8090`; `404.html` is the error page.

Preview the same files locally with `serve.cmd` before deploying.
