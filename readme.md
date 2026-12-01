# Rain for Relax

Rain sounds over a looping rainy-window video, in a single page. No build, no framework, no account. Press play, and the interface gets out of the way.

*Just appreciate. Relax. Be well.*

[![License](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fwww.rain-for-relax.yuricunha.com)](https://www.rain-for-relax.yuricunha.com)

![Rain for Relax on desktop and mobile](docs/screenshots/hero.jpg)

## Features

- Looping rain video background (H.264, 4.5 MB) and rain audio (AAC, 11.3 MB), sized for a light first load
- Sleep timer (5, 15, 30 or 60 minutes) that fades the volume out over its last 10 seconds
- Installable PWA: after the first visit the app and its media come from the local cache, so it works offline
- Smooth volume fades on start, on cancel and on timer completion
- Dark interface following the YuTheme design system, with keyboard support and reduced-motion handling
- Responsive layout for phones and desktops

## Getting started

1. Open [www.rain-for-relax.yuricunha.com](https://www.rain-for-relax.yuricunha.com).
2. Click "And, click here to begin." Browsers require one interaction before audio can play; browsers that allow autoplay start on their own.
3. Adjust the volume, or just leave it be.

There is nothing to install and nothing to sign up for.

### Offline and as an installed app

After the first visit, the whole app, including the audio and video, is served from the local cache, so it opens and plays without a connection. For a window without browser bars, install it as an app:

- iOS: Share, then Add to Home Screen
- Android and Chrome: menu, then Install app
- Desktop Chrome and Edge: the install icon in the address bar

## Controls

| Input | Action |
| --- | --- |
| Volume slider | Set the level; the choice is remembered in your browser |
| Speaker button | Mute and unmute |
| Clock button | Open the sleep timer menu |
| `M`, `Space` or `Enter` | Toggle mute |
| `↑` / `↓` | Increase or decrease volume |
| `T` | Toggle the sleep timer menu |

The timer shows a countdown in the player and ends with a soft fade to silence.

## Run locally

The project is plain HTML, CSS and JavaScript with no build step.

```bash
python -m http.server 8000
```

Then open http://localhost:8000. A local server is recommended because browsers treat localhost as a secure context, which the service worker requires.

## Project structure

```
rain-for-relax/
├── index.html            # Single page: video background, start gate, player
├── main.css              # YuTheme 2.8.1 Dark tokens and styles
├── app.js                # Player behavior, fades, timer, service worker setup
├── sw.js                 # Service worker (shell pre-cache, cache-first media)
├── manifest.webmanifest  # PWA manifest
├── assets/               # Media, icons and images
└── docs/                 # User guide and developer documentation
```

## Deployment

Any static host works. This repository deploys to GitHub Pages and Vercel on every push to `main`; the video ships with faststart and no audio track, so playback starts as soon as the first bytes arrive.

## What it does not do

It plays one rain sound and one scene. There is no sound mixing, no playlists, no multiple scenes and no accounts.

## Documentation

- [docs/USER_GUIDE.md](docs/USER_GUIDE.md): usage, shortcuts and troubleshooting
- [docs/DEVELOPER.md](docs/DEVELOPER.md): structure, service worker strategy and deployment

## License

This project is licensed under the GNU Affero General Public License v3.0. See [license.md](license.md).

## Author

**Yuri Cunha**

- Website: [yuricunha.com](https://yuricunha.com)
- GitHub: [@isyuricunha](https://github.com/isyuricunha)
- Contact: me@yuricunha.com

## Acknowledgments

- Rain sounds and video are royalty-free
- Icons from [Feather Icons](https://feathericons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)
- Visual identity from [YuTheme](https://github.com/isyuricunha/yutheme)
