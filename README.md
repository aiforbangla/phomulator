# 📷 Phomulator

**Photography Simulator & Learning Platform**

An interactive, browser-based photography simulator that teaches exposure, depth of field, composition, color theory, and studio lighting — no camera required.

Built as a single React JSX file. Runs in any React environment including Claude Artifacts, CodeSandbox, StackBlitz, or your own project.

---

## Features

### 🎯 Core Simulator
- **Real-time viewfinder** with spotlight vignette, corner brackets, and bottom HUD showing live exposure data
- **4 eye-level scenes** — Portrait Studio, Wilderness, Urban Street, Restaurant — each with layered depth (background → midground → subject → foreground) and moving subjects
- **54 lenses** across 6 brands (Canon, Nikon, Sony, Fujifilm, Sigma, Leica) from 8mm fisheye to 800mm super telephoto, including zoom lenses
- **Full aperture range** from f/0.95 (Nikon Noct) to f/32
- **Focus picking** — tap any scene element to lock focus with animated crosshair indicator
- **Focus peaking** — green outline on the locked-focus element only
- **Zebra stripes** — red diagonal pattern on individually overexposed elements only
- **Shooting mode** — pressing capture dims the area outside the viewfinder (50% transparent) simulating real camera behavior
- **Portrait/Landscape toggle** (9:16 / 16:9)
- **Rule of thirds grid** overlay

### 📊 12 Pages

| Page | Description |
|------|-------------|
| **Home** | Landing page with quick-launch buttons. Admin-editable title, subtitle, description, copyright |
| **Simulator** | Main viewfinder with 3-tab control panel |
| **Exposure** | Exposure triangle lab with animated moving subjects showing motion blur |
| **DoF** | Depth of field lab with transparent vertical sharp-zone overlay (orange) and out-of-focus zones (blue) |
| **Color** | White balance & saturation lab with 4 lighting conditions |
| **Compose** | Composition overlay lab (Rule of Thirds, Golden Ratio, Diagonals) |
| **Lighting** | 3-key lighting simulator with adjustable angle, intensity, color, and 3 POVs (Front, Bird's Eye, DoP) |
| **Brands** | Browse all 54 lenses by brand with "⚡ Use" button to load into simulator |
| **Gallery** | Saved captures with full metadata display, image download (PNG with metadata burned in), and metadata download (TXT) |
| **Learn** | Admin-uploadable learning content (photos/videos by URL) with category filtering |
| **Feedback** | Like/Love/OK reaction counters |
| **Admin** | Full configuration panel (see below) |

### 🎛️ Simulator Panel — 3 Tabs

**Set My Session**
- Camera body selector (Canon RF, Nikon Z, Sony E, Fuji X, Sigma L, Leica M)
- Lens list auto-filtered by brand compatibility, sorted for easy selection
- Expandable "Other brands (with adapter)" section
- Active setup summary (camera + lens + focal + aperture range + FoV)
- Canvas/Scene type selector at bottom (Portrait, Wilderness, Urban, Restaurant)

**Exposure**
- Aperture, Shutter Speed, ISO sliders with real-time feedback
- Exposure Value meter with ✓/⚠ indicator
- RGB histogram (3-channel overlay) with shadow/mid/highlight labels and clipping warnings
- White balance presets (AWB, Daylight, Cloudy, Shade, Tungsten, Flash)
- Live metadata display (camera, lens, all settings, EV, scene)
- Red capture button with "Saves with metadata" label

**View & Focus**
- Focus distance slider (0.2m – 300m)
- Focus lock indicator with element name and distance
- Scene objects list sorted by distance with in-focus highlighting and category tags (speed/slow/still/subject/fg/bg)
- Toggle switches: Grid, Focus Peaking, Zebra, Landscape/Portrait

### 🔧 Admin Panel (password: `M@2026`)

**Landing Page Config**
- App title, subtitle, description, copyright text

**Theme & Backgrounds**
- Accent color (live CSS variable override)
- Button border radius
- Per-scene background override (CSS gradient or image URL)

**Page Element Manager**
- Add/delete custom elements to any page (Simulator, Exposure, DoF, Color, Compose, Lighting)
- Per-element: emoji/icon, label, distance, X/Y position, size, category, optional image/SVG/video URL

---

## Physics Engine

All calculations are real:

- **Exposure Value**: `EV = log2(aperture² / shutter) - log2(ISO / 100)`
- **Depth of Field**: Circle of confusion model (CoC = 0.029mm for full-frame)
- **Blur**: Based on focal length, aperture, object distance vs focus distance
- **Motion blur**: `speed × shutter_time × constant`
- **Noise**: ISO-based grain overlay
- **White balance**: CSS hue-rotate + saturate filters mapped to Kelvin scale
- **Brightness**: EV-to-brightness with ambient light factor

---

## Tech Stack

- **React** (hooks only — useState, useEffect, useCallback, useMemo, useRef)
- **Single JSX file** — no build step, no dependencies beyond React
- **Inline CSS** via style objects and a single `<style>` tag for CSS variables and animations
- **Canvas API** for capture/export
- **SVG icons** — 25+ monochrome line icons built inline

---

## Quick Start

### Claude Artifacts
Upload `photography-studio.jsx` as a React artifact — it runs immediately.

### Local Development

```bash
npx create-react-app phomulator
cd phomulator
# Replace src/App.js content with photography-studio.jsx
npm start
```

### Vite

```bash
npm create vite@latest phomulator -- --template react
cd phomulator
# Copy photography-studio.jsx to src/App.jsx
npm install
npm run dev
```

### CodeSandbox / StackBlitz
Create a new React project and paste the file contents into `App.jsx`.

---

## File Structure

```
photography-studio.jsx    # Single file — entire app (~1200 lines)
README.md                 # This file
```

### Internal Structure

```
├── Data (BRANDS, LENSES, APS, SSS, ISOS, WBS)
├── Scene definitions (mkScenes — Portrait, Wild, Urban, Dining)
├── Physics engine (EV, DoF, blur, motion blur, brightness, noise, WB)
├── Icon component (25+ SVG icons)
├── CSS (variables, animations, range inputs, scrollbars)
├── UI atoms (Ct, Sl, Tg, B, EvM, Ht — control, slider, tag, button, EV meter, histogram)
├── Pages
│   ├── Landing
│   ├── SimP (Simulator — viewfinder + 3-tab panel)
│   ├── ExpP (Exposure Triangle Lab)
│   ├── DofP (Depth of Field Lab)
│   ├── ColP (Color & White Balance)
│   ├── CompP (Composition)
│   ├── LitP (3-Key Lighting)
│   ├── BrandsP (Brands & Lenses)
│   ├── GalP (Gallery)
│   ├── LearnP (Learning Resources)
│   ├── FbP (Feedback)
│   └── AdminP (Admin Configuration)
├── Auth modal
└── App (router, state, header, navigation)
```

---

## Lens Database

54 lenses across 6 brands:

| Brand | Lenses | Range |
|-------|--------|-------|
| Canon | 12 | 14mm f/2.8 → 600mm f/4, 24-70mm, 70-200mm |
| Nikon | 9 | 20mm f/1.8 → 800mm f/5.6, 58mm f/0.95 Noct, 70-200mm |
| Sony | 11 | 14mm f/1.8 → 600mm f/4, 24-70mm, 70-200mm, 100-400mm |
| Fujifilm | 3 | 16mm f/1.4, 56mm f/1.2, 90mm f/2 |
| Sigma | 7 | 8mm f/3.5 → 150-600mm f/5-6.3 |
| Leica | 5 | 12mm f/2.8 → 75mm f/1.25 Noctilux, 50mm f/1 |

---

## Scene Elements

Each scene has 8–16 elements with properties:

```javascript
{
  id: "eagle",        // Unique ID
  e: "🦅",            // Emoji / visual
  l: "Eagle (fast)",  // Label
  d: 40,              // Distance in meters
  x: 55, y: 16,       // Position (% from left/top)
  s: 38,              // Base size
  z: 1,               // Depth layer (0=far, 3=near)
  cat: "speed",       // Category: bg|still|slow|speed|subject|fg
  mv: "x",            // Movement axis (x|y|both|undefined)
  sp: 4,              // Movement speed
  rn: 35,             // Movement range
}
```

---

## Admin Guide

1. Click **Login** in the header → enter `M@2026`
2. Open **☰ menu** → **Admin Config**
3. Edit landing page content, theme colors, scene backgrounds
4. Use **Page Element Manager** to add custom elements to any page
5. Upload learning content via **Learn** page (URL-based: paste image/video URLs from hosted sources)

---

## Keyboard Shortcuts

| Action | Method |
|--------|--------|
| Focus on element | Click/tap in viewfinder |
| Capture | Red button in Exposure panel or viewfinder |
| Toggle panel | ☰ button below viewfinder |

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 15+
- Edge 90+
- Mobile Safari / Chrome (responsive)

---

## License

MIT

---

## Credits

Built with React. No external dependencies.
Designed as a photography education tool for students, hobbyists, and anyone curious about how cameras work.

---

> **Phomulator** — Practice photography without a camera. Master the craft with real physics.
