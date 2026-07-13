# GhostMe Replica

An extremely premium, interactive recreation of the landing page and developer UI of the location-spoofing software **GhostMe** (`https://www.getghostme.com/`). Built entirely with HTML, Vanilla CSS, and modern interactive JavaScript.

## Features

- **Interactive Canvas background**: The home page features a dynamically calculated, canvas-drawn grid dot matrix that reacts to mouse movements with subtle glowing effects and coordinates shift.
- **Premium Dark Aesthetics**: Styled with carefully curated dark colors, HSL tailored gradient borders, border-beam animations on the popular billing card, and modern Poppins typography.
- **Responsive Layout**: Designed to adapt seamlessly from mobile viewports to desktop resolutions.
- **Interactive Simulation Dashboard**:
  - Drops coordinates pin via direct map clicks.
  - Controls telemetry speeds (Walking, Cycling, Driving).
  - Starts coordinates paths generation with a mock live terminal telemetry logger.
  - Supports multiple ready presets (San Francisco, London, Tokyo, Times Square).

## File Structure

- `index.html` - The replicated homepage.
- `dashboard.html` - The fully featured interactive simulation UI dashboard.
- `style.css` - Custom premium CSS variables, themes, animations, grid overlays.
- `script.js` - Canvas-grid movement tracker and point particles rendering system.

## Local Server

To serve this project locally, run one of the following commands:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx browser-sync start --server --files "*.html, *.css, *.js"
```
