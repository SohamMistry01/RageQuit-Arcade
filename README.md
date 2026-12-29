# RAGEQUIT ARCADE 🕹️

A collection of fast, lightweight, single-file browser mini games built with **HTML5 Canvas** and **vanilla JavaScript**. Zero installs, zero ads, works on both mobile and desktop, and hosted under one GitHub Pages hub.

**Play live:** https://sohammistry01.github.io/RageQuit-Arcade/
- **Flappy Bird:** https://sohammistry01.github.io/RageQuit-Arcade/flappy_bird/

---

## 🎮 Games

### 1. Flappy Bird (`flappy_bird/index.html`)
A polished, shape-rendered Flappy Bird clone with smooth physics, progressive ranks, unlockable bird skins, and procedural sound effects.

#### Controls
| Action | Desktop | Mobile |
|---|---|---|
| Flap / Start | `Click` or `Space` | Tap screen |
| Quick Restart (after crash cooldown) | `Click`, `Space`, or **Play Again** button | Tap screen or **Play Again** button |
| Preview / Equip Skin | Click skin pill | Tap skin pill |
| Toggle Sound | Corner speaker button | Corner speaker button |

#### Unlockable Bird Skins
| Skin | Unlock Requirement | Highlights |
|---|---|---|
| **Yellow** | Unlocked by default | Classic sunny bird |
| **Red** | Score / Best **10** | Crimson plumage & warm particles |
| **Blue** | Score / Best **20** | Cobalt-sky plumage & ice particles |
| **Galaxy** ★ | Score / Best **50** | Iridescent nebula body, twinkling starfield, 3-plume comet tail, floating golden crown, gold beak, trailing sparkles |

> **Live Skin Preview:** Tap any locked skin on the Ready or Game Over screen to open a **2.15× animated preview card** showing the live flapping bird and your unlock progress (`Best X / Y`).

#### Run Ranks
Every run is ranked on the Game Over card, and your **best score rank** is displayed on both the Flappy Bird title screen and the RAGEQUIT ARCADE hub.

| Score | Rank | Badge |
|---|---|---|
| 0 – 4 | **Newbie** | Stone disc with feather |
| 5 – 9 | **Rookie** | Bronze disc with chevron |
| 10 – 24 | **Contender** | Silver disc with star |
| 25 – 49 | **Veteran** | Teal disc with double chevron |
| 50 – 99 | **Champion** | Radiant gold disc with crown |
| 100+ | **Legendary** | Glowing amethyst disc with sparkling crown |

---

## 🌐 Landing Page Hub (`index.html`)
- Retro **RAGEQUIT ARCADE** aesthetic featuring a deep plum palette with acid lime, bubblegum pink, electric mint, and butterscotch gold accents.
- Fonts: **Press Start 2P**, **VT323**, and **Chakra Petch** (loaded via Google Fonts with safe monospace/system fallbacks).
- Perspective horizon grid, subtle CRT scanlines, scrolling marquee ticker, and floating geometric doodles (with `prefers-reduced-motion` support).
- Interactive **`+ INSERT COIN`** button with a synthesized Web Audio coin chime, floating popups, and rotating quips.
- Live **Cabinet Status Bar** pulling your saved Flappy Bird high score & rank directly from `localStorage` (defaults to `FRESH MEAT` before your first score).
- Includes a **Mystery Cabinet** teaser card ready to be replaced as new games are added.

---

## 📁 Project Structure

```text
Vibe-Coded Games/
├── index.html              # RAGEQUIT ARCADE landing page hub
├── favicon.png             # 512×512 PNG favicon shared across tabs
├── README.md               # Project & game documentation
└── flappy_bird/
    └── index.html          # Single-file Flappy Bird game (Canvas + vanilla JS)
```

---

## 🛠️ Technical Details

### Flappy Bird Architecture
- **Single self-contained HTML file** — zero external images, audio files, or font dependencies; every visual is drawn with Canvas vector shapes.
- **Fixed-timestep simulation loop** — accumulator pattern running at `60 Hz` (`FIXED_DT = 1 / 60`, clamped `MAX_FRAME_DT = 0.05`) with linear interpolation (`alpha`) for silky rendering on 60/120/144 Hz displays.
- **Top-level physics constants** — `GRAVITY`, `FLAP_VELOCITY`, `MAX_FALL_SPEED`, `PIPE_SPEED`, `PIPE_GAP`, `PIPE_SPAWN_INTERVAL`, `BIRD_HITBOX_RADIUS`, `WORLD_WIDTH` / `WORLD_HEIGHT`, and cooldown timers are grouped at the top of the `<script>` for easy tuning.
- **Collision detection** — circle-vs-AABB checks against upper/lower pipe shafts and rim caps, with extended upper pipe bounds so players cannot fly over pipes, paired with a slightly forgiving bird hitbox (`BIRD_HITBOX_RADIUS = 11`).
- **Responsive DPR-aware scaling** — logical `400 × 680` playfield scaled crisply to any mobile or desktop aspect ratio (`viewport-fit=cover`, `100dvh`, `touch-action: none`) with seamless edge-to-edge sky and ground rendering.
- **Procedural Web Audio** — synthesized flap, score, hit, lock, unlock, and UI select sounds unlocked cleanly on the first user gesture, wrapped in `try/catch`.
- **Unified input** — `pointerdown` handles mouse click and touch tap without duplicate events; `Space` handles keyboard play with `preventDefault()` to avoid page scrolling.

### Local Persistence (`localStorage`)
Progress is stored locally per browser/origin (no backend required):

| Key | Purpose |
|---|---|
| `flappy_bird_high_score_v1` | Saved best score (also drives skin unlocks & rank display) |
| `flappy_bird_skin_v1` | Last equipped unlocked bird skin (`yellow`, `red`, `blue`, `galaxy`) |

> **Note:** High scores and unlocked skins stay on the current browser and origin. Clearing site data, using Incognito mode, switching browsers/devices, or moving between URLs (`file://` vs `http://localhost` vs GitHub Pages) starts with a fresh `0`.

---

## 🚀 Running Locally
No build step required:
- Open `index.html` (or `flappy_bird/index.html`) directly in any modern browser.
- Or serve the folder with any static server (e.g., VS Code **Live Server** or `python -m http.server 8000`) to test mobile layouts and keep a consistent origin for `localStorage`.

---

## 🌍 GitHub Pages Deployment
GitHub Pages hosts **one site per repository**, with every game served from its own subfolder:

- **Arcade Hub:** https://sohammistry01.github.io/RageQuit-Arcade/
- **Flappy Bird:** https://sohammistry01.github.io/RageQuit-Arcade/flappy_bird/

### Steps
1. Push this folder to a **public** GitHub repository (GitHub Free requires public repos for Pages).
2. Open the repo's **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait ~1 minute for the live URL to appear.

### Adding a New Game
1. Create a new lowercase subfolder without spaces (e.g., `snake/index.html`).
2. Link `../favicon.png` inside its `<head>` if you want the shared tab logo.
3. Duplicate a `<a class="game-card">` block in the root `index.html` and set `href="./<game_folder>/index.html"`.
4. Use unique `localStorage` key prefixes (e.g., `snake_high_score_v1`) so games don't overwrite each other's saved progress.
5. Push to `main` — GitHub Pages updates automatically.
