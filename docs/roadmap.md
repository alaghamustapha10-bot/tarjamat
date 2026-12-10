# TARJAMAT roadmap

## Milestone 0 — foundation

- [x] Create the GitHub repository.
- [x] Create the Arabic-first web UI prototype.
- [x] Write down the Smart TV and HDMI overlay limitations.
- [ ] Run the prototype locally and review it on desktop/mobile.

## Milestone 1 — Windows capture proof of concept

- [ ] Choose the desktop shell and packaging approach.
- [ ] Select a game/Remote Play window or a screen region.
- [ ] Verify capture works on the user's actual Windows PC.
- [ ] Show the captured frame locally with an obvious capture indicator.
- [ ] Add pause and stop controls.

**Exit condition:** stable capture of the intended game window without modifying the PS5.

## Milestone 2 — OCR

- [ ] Compare OCR engines on common game subtitle fonts.
- [ ] Detect text regions and ignore repeated frames.
- [ ] Preserve punctuation, speaker labels, and reading order where possible.
- [ ] Expose confidence and a manual correction path.

**Exit condition:** recognizable source text appears in a debug panel with low enough latency.

## Milestone 3 — Arabic translation and overlay

- [ ] Add a provider-neutral translation interface.
- [ ] Add Arabic phrasing, configurable terminology, and retry handling.
- [ ] Build subtitle styling controls (font size, background, position).
- [ ] Display the translated subtitle in the Windows overlay.

**Exit condition:** a complete capture → OCR → translation → overlay loop works in a controlled test.

## Milestone 4 — local receiver and TV tests

- [ ] Broadcast subtitle events over the home network.
- [ ] Add a browser receiver page with a pairing code.
- [ ] Test phone, Android TV, Fire TV, Samsung Tizen, and LG webOS browsers where available.
- [ ] Document results by exact TV model and browser version.
- [ ] Investigate picture-in-picture and external receiver options separately.

**Exit condition:** a receiver can consistently display subtitle events on tested devices. This does not imply a browser can overlay the TV's HDMI input.

## Milestone 5 — release hardening

- [ ] Add connection recovery and diagnostics.
- [ ] Add clear privacy and data-flow settings.
- [ ] Package the Windows app and publish installation instructions.
- [ ] Add device compatibility notes based on real tests.
