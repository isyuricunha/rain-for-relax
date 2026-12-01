# 🌧️ Rain for Relax - Developer Documentation

## 🏗️ Project Structure

```
rain-for-relax/
├── assets/
│   ├── images/       # Icons and logos
│   │   ├── cloud.png      # Favicon source (dark line art)
│   │   ├── cloud-white.png # Inverted logo used by the header
│   │   ├── discord.png
│   │   ├── github.png
│   │   ├── linkedin.png
│   │   ├── logo.ico
│   │   ├── logo.png
│   │   ├── mail.png
│   │   └── telegram.png
│   ├── icon-192.png          # PWA icon
│   ├── icon-512.png          # PWA icon
│   ├── icon-maskable-512.png # PWA maskable icon
│   ├── apple-touch-icon.png  # iOS home screen icon
│   ├── chill-rain.mp4 # Background video (H.264, no audio track, faststart)
│   └── rain-chill.m4a # Audio file (AAC 80k)
├── docs/             # Documentation
│   ├── USER_GUIDE.md  # User documentation
│   └── DEVELOPER.md   # This file
├── .github/          # GitHub workflows
├── index.html        # Main HTML file
├── main.css          # Styles (YuTheme 2.8.1 Dark tokens)
├── app.js            # Player behavior
├── sw.js             # Service worker (offline cache)
├── manifest.webmanifest # PWA manifest
├── vercel.json       # Vercel config
└── license.md        # License information
```

## 🛠️ Technical Details

### Core Technologies
- **HTML5**: Semantic markup
- **CSS3**: Styling with modern features (Flexbox, CSS custom properties, backdrop-filter)
- **Vanilla JavaScript**: No frameworks or build tools
- **Service Worker**: Cache-first media, stale-while-revalidate shell
- **YuTheme 2.8.1 (Dark)**: Colors are mapped from the canonical contract in [isyuricunha/yutheme](https://github.com/isyuricunha/yutheme) (`styles/yutheme.css`). The `:root` block in `main.css` carries the contract's Dark tokens: canvas `#17191c`, panel `#0f1113`, border `#3c4248`, text `#e8e4dc`/`#adb5b8`, action teal `#46c2b3`.

### Key Features Implementation

#### 1. Audio Playback and the Start Gate
- The `Audio` element is created in `app.js` (`assets/rain-chill.m4a`, looped)
- On load, `audio.play()` is attempted; browsers with autoplay allowed skip straight to the player with a 1.5s volume fade-in
- Otherwise the start panel shows and the button's click gesture calls `play()`, satisfying browser autoplay policies with no page reload

#### 2. Volume Control and Fades
- Custom slider with cross-browser support; the filled portion tracks the value through a CSS gradient set in JS
- Mute toggle remembers the pre-mute level (`lastVolume`)
- All fades run through a single `requestAnimationFrame` loop (`fadeVolume`); any user input cancels the running fade
- The sleep timer fades the volume to zero across its final 10 seconds before pausing

#### 3. Keyboard Shortcuts
- Event listeners for keyboard input; interactive elements (button, a, input) keep their native keys so Space/Enter still activate the focused control
- `M` mute, `Space`/`Enter` mute, `↑`/`↓` volume, `T` timer menu

#### 4. Service Worker (Offline)
- `sw.js` pre-caches the app shell on install; large media is cached individually so one failed download cannot block installation
- Media requests are cache-first (they rarely change and must play offline); navigations are network-first with a cached fallback; everything else is stale-while-revalidate
- Bump `CACHE_NAME` whenever shipped assets change

#### 5. PWA
- `manifest.webmanifest` with `standalone` display and theme color `#17191c`
- Icons generated from `cloud-white.png` (any + maskable); `apple-touch-icon.png` for iOS

## 🚀 Local Development

### No Build Step Required
This project uses vanilla web technologies - just open `index.html` in a browser!

### Optional: Local Server
For testing with a local server (bypasses some browser restrictions):

```bash
# Python 3
python -m http.server 8000

# Or with PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`. The service worker requires a secure context; `localhost` and `127.0.0.1` qualify.

## 🧪 Testing

### Manual Testing
1. **Audio Playback**
   - Verify the start gate appears and the audio fades in after clicking
   - Test volume controls (slider and mute button)
   - Check if volume persists on page refresh
2. **Sleep Timer**
   - Start a timer and confirm the countdown and the final fade-out
   - Cancel restores the volume smoothly
3. **PWA**
   - Confirm the manifest loads and the service worker registers (DevTools → Application)
   - Go offline and reload: the app and media must come from the cache
4. **Responsive Design**
   - Test on various screen sizes (320px upward)
   - Verify touch controls on mobile devices
5. **Browser Compatibility**
   - Chrome (latest), Firefox (latest), Safari (desktop and iOS), Edge (latest)

## 🚀 Deployment

### GitHub Pages
1. Push to the `main` branch
2. GitHub Actions will automatically deploy to Pages

### Vercel
1. Import repository into Vercel
2. Automatic deployments on push to `main`

## 📝 Code Style

### HTML
- Semantic elements
- Descriptive ids and classes

### CSS
- Design tokens as CSS custom properties in `:root`
- Dark-first; `prefers-reduced-motion` disables entrances and pulses
- Focus-visible rings use the accent token

### JavaScript
- ES6+ syntax, no dependencies
- Clear function and variable names
- Static SVG strings only; no untrusted content is ever injected

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Pull Request Guidelines
- Keep changes focused and atomic
- Update documentation as needed
- Test your changes thoroughly

## 📜 License

This project is licensed under the GNU Affero General Public License v3.0 - see the [license.md](license.md) file for details.

## 🙏 Acknowledgments

- Rain sounds and video are royalty-free
- Icons from [Feather Icons](https://feathericons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)
- Visual identity from [YuTheme](https://github.com/isyuricunha/yutheme)
