# تَرْجَمات | TARJAMAT

**عِش اللعبة بلغتك.**

TARJAMAT is an Arabic-first project exploring real-time translation for video games. The first target is a Windows companion for games streamed from a PS5 to a PC, followed by local-network subtitle receivers for phones and compatible Smart TV browsers.

> **Project status:** foundation / UI prototype. Live capture, OCR, translation, and TV receiving are not implemented yet.

## What we are building

- **Windows companion:** capture a selected game/Remote Play window, recognize visible dialogue with OCR, and prepare Arabic subtitles.
- **Translation pipeline:** separate text recognition from translation so providers can be changed without rebuilding the app.
- **Local receiver:** send subtitles over the home network to a browser on a phone or a compatible TV.
- **Arabic-first experience:** right-to-left layout, readable subtitle typography, and adjustable display settings.

## Important compatibility note

A Smart TV browser can show a TARJAMAT receiver page, but a normal web page generally cannot draw over the TV's HDMI input or over another TV app. Receiving subtitles on a separate page is not the same as placing them over the PS5 picture. True picture-in-picture or HDMI overlays depend on the TV or an external display device and must be tested per model.

TARJAMAT does not modify, jailbreak, or bypass security on a PS5.

## Run the UI prototype

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

The current interface is a visual prototype. Its sample dialogue is illustrative only and is not captured from a game.

## Repository layout

```
apps/
  web/                 # Arabic-first dashboard and subtitle preview
docs/
  architecture.md      # planned technical components
  roadmap.md           # implementation milestones
  smart-tv-support.md  # Smart TV limitations and test approach
```

## Current milestones

1. Establish the product UI and technical boundaries.
2. Build the Windows capture/OCR proof of concept.
3. Add Arabic translation and subtitle styling.
4. Add a local-network receiver page and test compatible TVs.
5. Package a usable Windows release.

See [docs/roadmap.md](docs/roadmap.md) for the detailed plan.
