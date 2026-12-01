# 🌧️ Rain for Relax

A minimalist, single-page ambient app that plays soothing rain sounds over a beautiful looping video. Perfect for relaxation, focus, or sleep.

[![License](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Frain-for-relax.yuricunha.com)](https://rain-for-relax.yuricunha.com)

## 🌟 Features

- 🎥 Beautiful looping rain video background
- 🌊 High-quality rain audio that loops seamlessly
- 🎚️ Volume control with keyboard shortcuts
- ⏱️ Sleep timer with a soft volume fade-out (5/15/30/60 min)
- 📶 Installable PWA that works offline
- 🌙 Clean, distraction-free interface styled with YuTheme (dark, teal accent)
- 📱 Fully responsive design
- ⚡ Lightning fast (no frameworks, no build step)
- 🔒 Privacy-focused (runs entirely in your browser)

## 🚀 Quick Start

1. Visit [rain-for-relax.yuricunha.com](https://rain-for-relax.yuricunha.com)
2. Click "click here to begin" to start the audio
3. Use the volume controls to adjust the sound
4. Press `M` to mute/unmute, or use the volume slider
5. Press `T` to set a sleep timer, or install it as an app and enjoy it offline

## ⌨️ Keyboard Shortcuts

- `M` - Toggle mute
- `Space` or `Enter` - Toggle mute
- `↑` - Increase volume
- `↓` - Decrease volume
- `T` - Toggle the sleep timer menu

## 📁 Project Structure

```
rain-for-relax/
├── assets/
│   ├── images/          # Icons and logos (cloud-white.png powers the header)
│   ├── icon-192.png     # PWA icon
│   ├── icon-512.png     # PWA icon
│   ├── icon-maskable-512.png
│   ├── apple-touch-icon.png
│   ├── chill-rain.mp4   # Background video
│   └── rain-chill.m4a   # Audio file
├── docs/                # Documentation
│   ├── USER_GUIDE.md    # User documentation
│   └── DEVELOPER.md     # Developer documentation
├── .github/             # GitHub workflows
├── index.html           # Main HTML file
├── main.css             # Styles (YuTheme 2.8.1 Dark tokens)
├── app.js               # Player behavior (start gate, fades, timer, SW registration)
├── sw.js                # Service worker (offline cache)
├── manifest.webmanifest # PWA manifest
├── vercel.json          # Vercel config
└── license.md           # License information
```

## 📄 License

This project is licensed under the GNU Affero General Public License v3.0 - see the [license.md](license.md) file for details.

## 👤 Author

**Yuri Cunha**
- Website: [yuricunha.com](https://yuricunha.com)
- GitHub: [@isyuricunha](https://github.com/isyuricunha)
- Contact: me@yuricunha.com

## 🙏 Acknowledgments

- Rain sounds and video are royalty-free
- Icons from [Feather Icons](https://feathericons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)
