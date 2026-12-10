# Technical architecture

## First usable path

The first proof of concept targets Windows because it gives us a practical place to inspect the game image and iterate quickly.

1. The user opens the PS Remote Play stream (or another game window) on Windows.
2. A TARJAMAT desktop component captures a user-selected window or screen region, subject to OS and app capture restrictions.
3. An OCR module detects subtitle/dialogue text and its screen position.
4. A translation module converts the recognized text to Arabic.
5. A transparent, always-on-top subtitle window displays the result above the game on the PC.

The capture path must be tested with the actual Remote Play client before we promise compatibility. We will not bypass DRM, console security, or protected video paths.

## Planned components

- **Desktop shell:** Windows app responsible for window selection, capture permissions, tray controls, and an optional transparent subtitle overlay.
- **OCR adapter:** one interface for text recognition, independent of the chosen engine.
- **Translation adapter:** one interface for translation providers, with language direction and glossary/context support.
- **Local session server:** serves a browser receiver on the home network and sends subtitle events over WebSocket.
- **Receiver page:** lightweight responsive web page for phones and compatible Smart TV browsers.

## Subtitle event (planned)

The first internal event shape should be small and provider-neutral:

```ts
type SubtitleEvent = {
  id: string;
  sourceText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: "ar";
  startedAt: number;
  durationMs?: number;
  confidence?: number;
};
```

This is a proposed contract, not implemented functionality.

## Privacy and reliability

- Prefer local OCR and local-network delivery where feasible.
- Do not store screenshots or recognized dialogue by default.
- Keep translation API keys out of browser code and Git.
- Make remote/cloud translation opt-in and explain what text is sent.
- Provide a clear pause/stop control and a visible capture indicator.
- Treat OCR output as untrusted text; never execute it as code or commands.

## Open technical questions

- Does the chosen PS Remote Play client expose a capturable window on the target Windows setup?
- Which OCR engine provides acceptable Arabic/Latin accuracy and latency?
- Which translation path best balances quality, response time, and operating cost?
- Which TV browsers support the required web APIs and WebSocket behavior?
- What display arrangement is possible on each target TV (receiver page, picture-in-picture, or external overlay hardware)?
