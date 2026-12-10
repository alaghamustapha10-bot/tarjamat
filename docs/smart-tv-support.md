# Smart TV support approach

The product goal is to support televisions without relying on Google Play. The most portable first experiment is a receiver page hosted by the Windows companion and opened in a TV browser over the same home network.

## What the browser receiver can do

- Open a local TARJAMAT page using the TV browser.
- Pair with a Windows session on the same Wi-Fi/LAN.
- Receive subtitle text and display it in a large, readable layout.
- Reconnect when the local session server restarts, subject to browser behavior.

## What it cannot generally do

A normal web page runs inside the browser. It does not get permission to draw over the television's HDMI input, another app, or the system interface. Therefore, opening the receiver page does not automatically place subtitles over a PS5 image connected to another HDMI input.

Possible display arrangements must be evaluated separately:

1. **Separate receiver screen:** subtitles are visible on the TV browser page, but the game picture may not be visible at the same time.
2. **Picture-in-picture / multi-view:** usable only on TV models that expose a suitable built-in feature.
3. **External receiver or overlay hardware:** may combine the game picture and subtitle output, but adds hardware and setup requirements.
4. **Game streamed to a PC or compatible app:** the subtitle layer can be composed at the device that displays the stream.

## Device families to test

| Device family | Initial route | Important caveat |
| --- | --- | --- |
| Samsung Tizen | Built-in browser | Browser APIs and background behavior vary by model/year. |
| LG webOS | Built-in browser | Browser capabilities and local-network permissions vary. |
| Android TV | Browser or sideloaded app | Google Play is not a requirement for a web receiver, but a browser must be available. |
| Fire TV | Silk/browser or sideloaded app | Browser availability and interaction differ by device. |

This table is a test plan, not a claim that every model is supported.

## Test record template

For each real device, record:

- Manufacturer and exact model
- TV operating system/version
- Browser name/version
- Whether the local receiver page opens
- Whether WebSocket pairing works
- Whether subtitles remain visible during navigation/screen sleep
- Whether picture-in-picture or a second display mode exists

We will mark a model supported only after testing it.
