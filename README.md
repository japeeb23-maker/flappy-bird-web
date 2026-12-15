# Flappy Bird — Web Edition

A dependency-free Flappy Bird game built with HTML5 Canvas, CSS, and vanilla JavaScript.

## Play

To publish it, open **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. After the first build, play at:

[japeeb23-maker.github.io/flappy-bird-web](https://japeeb23-maker.github.io/flappy-bird-web/)

Or open `index.html` in a browser, or serve the folder locally:

```bash
npx serve .
```

## Controls

| Action | Input |
| --- | --- |
| Flap | Click, tap, `Space`, `↑`, or `W` |
| Pause / resume | `P` or `Esc` (auto-pauses when you switch away) |
| Toggle sound and music | 🔊 button in the footer |
| Choose a theme | Theme chips on the start and pause screens |

## Cross-platform support

Runs in modern browsers on Windows, macOS, Linux, Android, and iOS, on desktop, tablet, and phone, in both portrait and landscape.

- Responsive board scales to the available screen height/width with no page scrolling
- Touch (`pointerdown` with legacy touch/mouse fallback), mouse, and keyboard input
- High-DPI canvas rendering with resize/orientation handling
- Safe-area insets for notched phones
- WebAudio sound unlocked correctly on iOS/Safari
- Installable as a standalone web app via `manifest.webmanifest` (Android: "Install app", iOS: "Add to Home Screen")

## Features

- Sharper bird, beveled pipes, layered clouds, hills, and a night skyline
- Day/night cycle — dawn, day, dusk, and night shift as you play
- Four themes: Classic, Sunset, Midnight, and Candy (saved on this device)
- Power-ups in the pipe gaps: shield (one free hit), slow-mo, and a +3 bonus
- Parallax background, scrolling ground, animated bird and pipes
- Score tracking with a persistent personal best (`localStorage`)
- Live Supabase leaderboard — every scored run is saved, and the top 10 pilots update by best score
- Medals for score milestones and a "New Best" notice
- Particle effects, score pop-ups, milestone callouts, hit flash/shake, WebAudio sound effects, and looping background music
- On-screen pause control plus keyboard pause, with a dedicated pause menu
- Haptic feedback on supported mobile devices and reduced-motion support
- Gradually increasing difficulty
- Responsive, mobile-friendly layout with high-DPI canvas rendering

## Global leaderboard

Every scored run is saved to Supabase. The leaderboard shows the live top 10 pilots by their best score, and highlights you if you are on it.

Before the first online save, run [`supabase-setup.sql`](supabase-setup.sql) once in the Supabase SQL editor. It only adds the Flappy Bird score table. It does not change other tables in the project.

## Files

- `index.html` — page structure and overlays
- `style.css` — styling and responsive layout
- `game.js` — game loop, physics, rendering, audio, and leaderboard
- `config.js` — Supabase project URL and publishable key
- `supabase-setup.sql` — one-time leaderboard table, view, and access rules
- `manifest.webmanifest`, `icon.svg`, `icon-*.png` — installable web-app metadata and icons
