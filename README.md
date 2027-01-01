# RAGEQUIT ARCADE 🕹️

A collection of fast, lightweight, single-file browser mini games built with **vanilla HTML, CSS, and JavaScript** (HTML5 Canvas & pure DOM), deployed on **Vercel** with **Neon Postgres** for optional player accounts and cross-device high-score sync. Zero installs, zero ads, works on both mobile and desktop.

**Play live:** https://ragequit-arcade.vercel.app/
- **Flappy Bird:** https://ragequit-arcade.vercel.app/flappy_bird/
- **Cricket Sapiens:** https://ragequit-arcade.vercel.app/cricket_sapiens/
- **MindStorm Math:** https://ragequit-arcade.vercel.app/mindstorm_math/
- **Zombiescape:** https://ragequit-arcade.vercel.app/zombiescape/
- **Sharkwake:** https://ragequit-arcade.vercel.app/sharkwake/

---

## 🎮 Games

### 1. Flappy Bird (`flappy_bird/index.html`)
A polished, shape-rendered Flappy Bird clone with **Day / Night Mode**, smooth physics, progressive ranks, **5 unlockable bird skins** (including dual royal 50-score skins), and procedural sound effects.

#### Controls
| Action | Desktop | Mobile |
|---|---|---|
| Flap / Start | `Click` or `Space` | Tap screen |
| Quick Restart (after crash cooldown) | `Click`, `Space`, or **Play Again** button | Tap screen or **Play Again** button |
| Preview / Equip Skin | Click skin pill | Tap skin pill |
| Toggle Day / Night Mode | `N` key or moon/sun button | Top-right moon/sun button |
| Toggle Sound | Corner speaker button | Corner speaker button |

#### Night Mode
Toggle between sunlit sky and a **midnight starry sky** (`N` key or the top-right moon/sun button, saved in `localStorage`):
- Twinkling `48`-star parallax sky, cratered full moon with radial halo, occasional shooting star, dimmed indigo clouds, warm-lit city skyline windows, and harmonized moonlit pipes & ground.
- Unlocks a radiant **Night Glow** aura, additive cosmic bloom, and glowing stardust trail on the **Galaxy** skin.

#### Unlockable Bird Skins
| Skin | Unlock Requirement | Highlights |
|---|---|---|
| **Yellow** | Unlocked by default | Classic sunny bird |
| **Red** | Score / Best **10** | Crimson plumage & warm particles |
| **Blue** | Score / Best **20** | Cobalt-sky plumage & ice particles |
| **Galaxy** ★ | Score / Best **50** | Iridescent nebula body, twinkling starfield, 3-plume comet tail, floating golden crown, gold beak — **glows radiantly in Night Mode** |
| **Phoenix** ★ | Score / Best **50** | Royal gold/orange/crimson plumage, sweeping 3-ribbon flame tail, flickering 3-plume fire crest — **blazes fire & rising embers while flapping in Daytime** |

> **Live Skin Preview:** Tap any locked skin on the Ready or Game Over screen to open a **2.15× animated preview card** showing the live flapping bird (including Galaxy's night glow & Phoenix's rising embers) and your unlock progress (`Best X / Y`). Crossing score **50** unlocks both **Galaxy** and **Phoenix** together (`GALAXY & PHOENIX UNLOCKED!`).

#### Run Ranks
Every run is ranked on the Game Over card, and your **best score rank** is displayed on both the Flappy Bird title screen and inside its cartridge on the RAGEQUIT ARCADE hub.

| Score | Rank | Badge |
|---|---|---|
| 0 – 4 | **Newbie** | Stone disc with feather |
| 5 – 9 | **Rookie** | Bronze disc with chevron |
| 10 – 24 | **Contender** | Silver disc with star |
| 25 – 49 | **Veteran** | Teal disc with double chevron |
| 50 – 99 | **Champion** | Radiant gold disc with crown |
| 100+ | **Legendary** | Glowing amethyst disc with sparkling crown |

---

### 2. Cricket Sapiens (`cricket_sapiens/index.html`)
A side-view cricket batting game where a human batter (**Boy** or **Girl**) faces strange animated creatures bowling a brand-new over every 6 balls. Built in a single self-contained HTML file with zero external assets or libraries.

#### Controls
| Action | Desktop | Mobile |
|---|---|---|
| Swing (one per ball) | `Click` or `Space` | Tap anywhere on screen |
| Toggle Debug Hitting Point | `D` or **D: Off/On** button | **D** button |
| Pause / Resume | `P`, `Esc`, or **Pause** button | **Pause** button |
| Switch Batter Avatar | **Boy / Girl** button | **Boy / Girl** button |
| Fullscreen Landscape View | — (PC wide view by default) | Auto on **Play Match** / **Landscape** button (Android lock + iOS rotate hint) |
| Toggle Sound | Speaker button | Speaker button |
| Restart Match | **Restart** button | **Restart** button |
| Return to Arcade Hub | **Home** button (Launch / HUD / Pause / Game Over) | **Home** button (Launch / HUD / Pause / Game Over) |

#### Timing & Scoring
Each delivery's exact arrival time at the bat's hitting point is compared against `swing start + bat travel time` (`85 ms`), displaying **Early**, **Late**, or **Perfect** with the error in milliseconds and a visual timing gauge:

| Absolute Timing Difference | Outcome |
|---|---|
| `0 – 20 ms` | **6 runs** (lofts out of the stadium) |
| `21 – 40 ms` | **4 runs** (rockets past the boundary) |
| `41 – 60 ms` | **3 runs** |
| `61 – 85 ms` | **2 runs** |
| `86 – 115 ms` | **1 run** |
| Over `115 ms` | **Miss** — **Bowled!** if the path hits the stumps, otherwise a **Dot Ball** |

#### Creatures (New Bowler Every Over)
| Bowler | Creature | Signature Animation |
|---|---|---|
| **GLOOP** | One-Eyed Blob | Squishy jelly hops & tracking cyclops eye |
| **ZORBLAX** | Tentacled Alien | Hovering glide & undulating whipping tentacles |
| **GRITCH** | Three-Legged Goblin | Frantic tripod gallop & windmill arm |
| **KRAG** | Crystal Rock Golem | Heavy stomp, orbiting pebbles & boulder catapult |
| **SPOREX** | Bouncing Shroom-Bot | Accordion spring bounce & mechanical pincer whip |

#### Difficulty, Rules & Milestone Celebrations
- **3 wickets per game** with persistent high score, score, balls faced, per-ball **over tracker on both mobile and PC/desktop**, and end-of-innings breakdown (`6s`, `4s`, `Dots`, best timing).
- **6-tier escalating difficulty (`DIFFICULTY_TIERS`):** Keeps the exact `0–115 ms` timing windows while ramping base pace, deceptive slower-ball contrast, length extremes (**yorker / good / short bouncers**), bowling tempo, and release-height jitter:

| Runs | Base → Cap Speed | Pace Variation | Run-up / Wind-up | Length Mix (Y / G / S) | Release Jitter |
|---|---|---|---|---|---|
| `0 – 29` | `475 → 605 px/s` | Deterministic | `0.72s / 0.30s` | `0% / 100% / 0%` | `0 px` |
| `30 – 79` | `605 → 720` (cap `785`) | `-14%` to `+15%` | `0.68s / 0.28s` | `25% / 50% / 25%` | `0 px` |
| `80 – 159` | `720 → 790` (cap `860`) | `-22%` to `+19%` | `0.59s / 0.25s` | `30% / 40% / 30%` | `±6 px` |
| `160 – 319` | `790 → 850` (cap `925`) | `-28%` to `+22%` | `0.50s / 0.21s` | `35% / 30% / 35%` | `±12 px` |
| `320 – 639` | `850 → 915` (cap `985`) | `-32%` to `+24%` | `0.45s / 0.19s` | `38% / 24% / 38%` | `±16 px` |
| `640+` | `925 → 985` (cap **`1,050`**) | `-36%` to `+26%` | `0.39s / 0.16s` | `42% / 16% / 42%` | `±20 px` |

- **Milestone celebrations:**
  - **Every 50 runs (`50`, `150`, `250`, …):** `68` tumbling confetti ribbons, firework rings, golden sky glow, crowd jump, fanfare, and milestone banner.
  - **Centuries (`100`, `200`, `300`, …):** Grand celebration with **`220` confetti ribbons & golden stars** launched in **3 staggered cannon waves**, `5` firework rings, stronger glow & shake, and a longer brassy fanfare.

#### Run Ranks
Your **best rank** appears on the Cricket Sapiens launch screen (with progress bar to the next tier) and inside its cartridge on the RAGEQUIT ARCADE hub. Crossing a new tier mid-innings triggers a floating `RANK UP` popup and a `NEW RANK!` tag on Game Over.

| Runs | Rank |
|---|---|
| 0 – 24 | **Gully Rookie** |
| 25 – 74 | **Crease Crusher** |
| 75 – 149 | **Boundary Beast** |
| 150 – 299 | **Pitch Dominator** |
| 300 – 599 | **Stadium Titan** |
| 600+ | **Sapiens GOAT** |

---

### 3. MindStorm Math (`mindstorm_math/index.html`)
A fast-paced arithmetic blitz built with pure DOM elements (no Canvas, libraries, or external assets). Answer one `+`, `−`, `×`, or `÷` problem at a time against a strict `10.0s` clock—one wrong answer or timeout ends your streak.

#### Controls
| Action | Desktop | Mobile |
|---|---|---|
| Enter digits | `0–9` keys or on-screen keypad | On-screen `4×3` keypad (no native keyboard) |
| Delete last digit | `Backspace` or `⌫` button | `⌫` button |
| Clear input | `Delete` key | — |
| Submit answer | `Enter` key or **Enter** button | **Enter** button (submit only on Enter) |
| Toggle Sound | Speaker button | Speaker button |
| Return to Arcade Hub | **Home** button (Launch / HUD / Game Over) | **Home** button (Launch / HUD / Game Over) |

#### Difficulty Progression (Levels Up Every 10 Questions)
All answers are guaranteed **whole, non-negative integers**; division is always exact (zero remainder, never divides by zero); and the same question (including commutative `+` / `×` pairs) never repeats back-to-back.

| Level | Streak | `+` and `−` Range | `×` and `÷` Tables |
|---|---|---|---|
| **Level 1** | `0 – 9` | `1 – 20` | Up to `5` (`1–5 × 1–10`) |
| **Level 2** | `10 – 19` | `1 – 50` | Up to `10` (`2–10 × 2–10`) |
| **Level 3** | `20 – 29` | `1 – 200` | Up to `12` (`2–12 × 2–12`) |
| **Level 4+** | `30+` | Grows gradually (`+100` max per level, rising min) | Expands gradually (`+2` / `+1` per level) |

#### Level Ranks
Your **best rank** is shown on the MindStorm Math launch screen (with emblem, progress bar, and streak needed for the next rank) and inside its cartridge on the RAGEQUIT ARCADE hub.

| Level | Streak | Rank |
|---|---|---|
| **Lv 1** | `0+` | **Spark Starter** |
| **Lv 2** | `10+` | **Bolt Chaser** |
| **Lv 3** | `20+` | **Pulse Runner** |
| **Lv 4** | `30+` | **Circuit Surge** |
| **Lv 5** | `40+` | **Thunder Mind** |
| **Lv 6** | `50+` | **Storm Breaker** |
| **Lv 7** | `60+` | **Apex Calculator** |
| **Lv 8** | `70+` | **Vortex Genius** |
| **Lv 9** | `80+` | **Quantum Overlord** |
| **Lv 10+** | `90+` | **Stormborn Legend** *(Max)* |

#### Feedback & End Screen
- **Brief green flash** (`240 ms`) with `+1` popup on each correct answer, plus a **Level Up!** banner (`950 ms`) every 10 questions showing the unlocked rank and new ranges—**neither eats into the next question's `10.0s` timer**.
- Empty `Enter` shakes the card gently instead of ending the game.
- **Game Over** displays whether you missed or timed out, final streak, best streak, level & rank achieved (`NEW BEST!` / `NEW RANK!` when earned), the missed question with its correct answer (and your submitted answer on a wrong guess), and **Play Again** (with a `380 ms` Enter guard).

---

### 4. Zombiescape (`zombiescape/index.html`)
A 9:16 pixel-art maze escape game with **10 escalating waves** of chasing zombies, a **5-second pre-wave countdown**, a risky blue diamond sword, hidden heart lifelines, and wave escape timers. On mobile, a **dedicated bottom joystick** pairs with a **zoomed scrolling camera** so fingers never block the character.

#### Controls
| Action | Desktop | Mobile |
|---|---|---|
| Move Survivor (4-way) | `Arrow keys` or `WASD` | Dedicated bottom **slide joystick** (hidden on PC, zero screen occlusion) |
| Pause / Resume | `P`, `Esc`, or **Pause** button | **Pause** button |
| Toggle Sound | Speaker button | Speaker button |
| Return to Arcade Hub | **Home** button (Launch / HUD / Pause / End) | **Home** button (Launch / HUD / Pause / End) |

#### Pre-Wave Countdown & Mobile Scrolling Camera
- **5-second countdown before every wave (PC & mobile):** Freezes movement, zombie spawning, wave escape timer, and heart spawns (`WAVE X — GO!` when it hits `0`, with tick chimes). Pause/Resume preserves remaining countdown time.
- **Mobile full-maze preview → zoomed follow camera:** During the `5s` countdown, mobile shows the **entire `15 × 27` maze** from **EXIT** (top) to **ENTRY** (bottom) so you can memorize routes & sword placement. When play begins, the camera smoothly zooms in (`~33–41 px` crisp tiles, `1.6×+` larger!) and automatically scrolls as you move while keeping the top HUD and status strip static.
- **PC mode:** Remains fitted cleanly in one full `15 × 27` screen with **no joystick displayed**.

#### Waves, Zombies & Escape Timers
Every wave spawns you at the bottom **ENTRY**, pours zombies from the top **EXIT** (`Wave w` spawns `w + 1` zombies), and gives you a countdown clock (`TIME: Xs`) to escape. Alerts fire once per wave at **`60s`** (amber), **`30s`** (orange), and **`10s`** (pulsing red with border pulse & shake); running out of time ends the run.

| Waves | Zombies per Wave | Escape Timer |
|---|---|---|
| **Waves 1 – 5** | `2` → `6` zombies | **`100s`** |
| **Waves 6 – 7** | `7` → `8` zombies | **`120s`** |
| **Waves 8 – 9** | `9` → `10` zombies | **`150s`** |
| **Wave 10** | `11` zombies | **`180s`** |

#### Sword Twist & Hidden Lifelines
- **Blue Pixel Sword (1 per wave):** Spawns at a random maze tile and auto-equips on contact. **Twist:** equipping it **doubles zombie speed (`2×`)** and turns their eyes glowing red! The sword automatically slashes **only the single closest zombie strictly in front of you**—zombies approaching from the sides or behind can still hit you.
- **Heart Lifelines (carried across waves):** Every run starts with **`1` life** (up to a maximum of **`5`**; extra pickups have no effect at 5). While zombies remain alive, a red pixel heart appears every **`10s`** and stays visible for **`5s`** with **no timer or countdown displayed** so you have to spot and grab it quickly. Once **all zombies in a wave are slain**, hearts stop spawning and any active heart is cleared (`ALL SLAIN! HEAD TO EXIT!`) so you head straight for the door.
- **Pause vs. Game Over:** The **Pause** menu includes **Resume**, **Restart Current Wave** (restores wave-start lives and score), **Restart From Wave 1**, and **Home**. Getting caught or timing out only offers **Play Again (Wave 1)** and **Home**—no mid-wave retry on Game Over.

#### Scoring Rules
- **Kill a zombie:** `+wave` points (`+1` in Wave 1, `+2` in Wave 2, …, `+10` in Wave 10).
- **Escape a wave:** `+10 × wave` points (`+10` in Wave 1, `+20` in Wave 2, …, `+100` in Wave 10).
- **Max theoretical score:** **`990`** (`440` from clearing all 65 zombies + `550` from all 10 escapes).

#### Wave Ranks & Secret Rank
Your best rank appears on the Zombiescape launch screen and inside its cartridge on the RAGEQUIT ARCADE hub.

| Waves Cleared | Rank |
|---|---|
| `0` | **Unranked Rookie** |
| `1 – 2` | **Alley Sprinter** |
| `3 – 4` | **Maze Outrunner** |
| `5 – 6` | **Blade Survivor** |
| `7 – 8` | **Undead Slayer** |
| `9` | **Deadzone Ghost** |
| `10` | **Zombiescape Legend** |
| **`10` with `0` lives lost** | **Immortal Phantom ★** *(Secret Rank)* |

---

### 5. Sharkwake (`sharkwake/index.html`)
A **16:9 Pacific Ocean survival game** where a shipwrecked stickman swims left → right toward the nearest tropical island, dodging stationary wooden wreckage, timing breath-limited dives, and hiding still behind debris as shadowy sharks patrol past underwater. Built in a single self-contained HTML file with zero external assets or libraries.

#### Controls
| Action | Desktop | Mobile |
|---|---|---|
| Swim Up (surfaceward) | `W` or `↑` *(no effect at surface)* | Bottom-left transparent **UP** button |
| Dive Deeper | `S` or `↓` *(no effect at depth `5` or during cooldown)* | Bottom-left transparent **DOWN** button |
| Stop & Hide | `A` or `←` | Bottom-right transparent **STOP** button |
| Boost (`1.5×` speed) | `D` or `→` | Bottom-right transparent **1.5×** button |
| Pause / Resume | `P`, `Esc`, or **Pause** button | **Pause** button (`Resume`, `Restart`, `Home`) |
| Toggle Sound | Speaker button | Speaker button |

> **Landscape on Mobile:** Portrait touch devices display a **Rotate Your Phone** prompt with a **Rotate to Landscape** button that requests fullscreen + `screen.orientation.lock("landscape")` on Android (safe prompt fallback on iOS Safari).

#### Gameplay Rules
- **Auto-swim & 5 Underwater Depths:** The stickman automatically swims right toward the island. Switch smoothly between **Surface (`0`)** and **5 underwater depth levels (`D1`–`D5`)**. Near the island (last `240 m` or `16%` of the voyage), the sandy seabed rises rapidly (**shoaling**), reducing max depth back to the surface.
- **Time-Limited Diving (`15s` max) & Exact Cooldown:** Each dive lasts up to **`15.0s`**. Returning to the surface (voluntarily, at `15s` out of breath, or via shoaling) starts a cooldown equal to the **exact duration spent in your last dive** (e.g., `10s` dive → `10s` cooldown).
- **Wreckage (`-20 HP` & Shelter):** Stationary brown wooden wreckage (floating rafts/hulls and submerged crates/beams/hulls) spawns frequently throughout the voyage. Active collision deals **`-20 HP`** (with `1.25s` grace). Stopping behind or right beside wreckage hides you (`HIDDEN` badge) so sharks pass harmlessly.
- **Shadow Sharks (`5.0s` underwater):** Dark navy/black shadow sharks swim right → left strictly underwater for **`5.0s`** after a `2.4s` warning (guaranteed reachable wreckage nearby). Exposed swimmers — even at the surface — are chased and eaten for Game Over; **once water depth starts decreasing near the island, shark encounters stop** and active sharks turn back cleanly.
- **Progression:** The **Next Level** button only appears on victory after clearing the current level.

#### 10-Level Difficulty Table
Shark encounter intervals drop by **`5s` every level** from Level 1 (`45s`) down to Level 9 (`5s`), floored at **`3s`** on Level 10 so players still get a brief breather after each `5s` shark passes:

| Level | Distance to Island | Shark Interval |
|---|---|---|
| **Lv 1** | `1 KM` | `45s` |
| **Lv 2** | `2 KM` | `40s` |
| **Lv 3** | `3 KM` | `35s` |
| **Lv 4** | `4 KM` | `30s` |
| **Lv 5** | `6 KM` | `25s` |
| **Lv 6** | `8 KM` | `20s` |
| **Lv 7** | `10 KM` | `15s` |
| **Lv 8** | `13 KM` | `10s` |
| **Lv 9** | `16 KM` | `5s` |
| **Lv 10** | `20 KM` | `3s` |

#### Ranks (By Levels Unlocked)
Your current rank and unlocked level are displayed inside Sharkwake and on its `CART #005` hub cartridge:

| Progress | Rank |
|---|---|
| `Lv 1` | **Castaway** |
| `Lv 2` | **Drifter** |
| `Lv 3` | **Wave Dodger** |
| `Lv 4` | **Reef Diver** |
| `Lv 5` | **Wreck Watcher** |
| `Lv 6` | **Tide Hunter** |
| `Lv 7` | **Shadow Evader** |
| `Lv 8` | **Deep Survivor** |
| `Lv 9` | **Abyss Stalker** |
| `Lv 10` (unlocked) | **Shark Tamer** |
| **`Lv 10` cleared** | **Pacific Legend ★** |

---

## 🌐 Landing Page Hub (`index.html`)
- Retro **RAGEQUIT ARCADE** aesthetic featuring a deep plum palette with acid lime, bubblegum pink, electric mint, and butterscotch gold accents.
- Fonts: **Press Start 2P**, **VT323**, and **Chakra Petch** (loaded via Google Fonts with safe monospace/system fallbacks).
- Perspective horizon grid, subtle CRT scanlines, scrolling marquee ticker, and floating geometric doodles (with `prefers-reduced-motion` support).
- Interactive **`+ INSERT COIN`** button with a synthesized Web Audio coin chime, floating popups, and rotating quips.
- Live **Cabinet Status Bar** showing `GAMES: 05`, `CREDITS: 00`, `+ INSERT COIN`, and a **`LOG IN` / `@username • OUT`** account button powered by a retro **Log In / Sign Up** modal (username, password, optional email) that syncs high scores across devices.
- **Sign-up reminder for guests:** Signed-out visitors see a dismissible **Sign Up** hint banner (*"Sign up now and save your progress & ranks across devices!"*, dismissed per session in `sessionStorage` key `rq_signup_hint_dismissed`) paired with a pulsing **`LOG IN`** button.
- **Clean game cartridges** (`CART #001` Flappy Bird, `CART #002` Cricket Sapiens, `CART #003` MindStorm Math, `CART #004` Zombiescape, `CART #005` Sharkwake), each displaying its own **individual color-coded Rank & Best strip** fetched from `localStorage` (`Newbie` / `Gully Rookie` / `Spark Starter` / `Unranked Rookie` / `Castaway` before your first win).
- Includes a **Mystery Cabinet** teaser card ready to be replaced as new games are added.

---

## 📁 Project Structure

```text
Vibe-Coded Games/
├── index.html              # RAGEQUIT ARCADE landing page hub + account modal
├── favicon.png             # 512×512 PNG favicon shared across tabs
├── package.json            # ES module config & @neondatabase/serverless dependency
├── .gitignore              # Ignores node_modules, .env*, .vercel, logs, editor files
├── README.md               # Project & game documentation
├── api/                    # Vercel serverless functions (Neon Postgres backend)
│   ├── signup.js           # POST /api/signup
│   ├── login.js            # POST /api/login
│   ├── logout.js           # POST /api/logout
│   ├── me.js               # GET  /api/me
│   ├── scores.js           # POST /api/scores
│   └── _lib/               # Private shared helpers (not exposed as routes)
│       ├── db.js           # Neon client, game allowlist, GREATEST() upserts
│       ├── auth.js         # Salted scrypt hashing & signed HttpOnly cookies
│       └── http.js         # JSON helpers, body cap, credential validation
├── js/
│   └── arcade-auth.js      # Shared client sync module (hub + all games)
├── flappy_bird/
│   └── index.html          # Single-file Flappy Bird game (Canvas + vanilla JS)
├── cricket_sapiens/
│   └── index.html          # Single-file Cricket Sapiens game (Canvas + vanilla JS)
├── mindstorm_math/
│   └── index.html          # Single-file MindStorm Math game (DOM + CSS + vanilla JS)
├── zombiescape/
│   └── index.html          # Single-file Zombiescape pixel maze game (Canvas + vanilla JS)
└── sharkwake/
    └── index.html          # Single-file Sharkwake ocean survival game (Canvas + vanilla JS)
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

### Cricket Sapiens Architecture
- **100% self-contained single HTML file** — zero external images, fonts, audio files, or libraries; includes an inline SVG data-URI favicon and pure vector Canvas visuals.
- **`120 Hz` fixed-timestep physics & exact timing solver** — `advanceBowledBallStep()` (`FIXED_DT = 1 / 120`, clamped `MAX_FRAME_DT = 0.05`) handles gravity and exact sub-step single pitch bounces, and is shared directly with `solveDeliveryTrajectory()` so predicted arrival time matches live simulation with zero drift. Sub-frame input interpolation avoids tick quantization inside the `20 ms` window for a `6`.
- **Top-level tunable constants** — timing windows, speeds, gravity, restitution, pitch geometry, post-30 variation ranges, hit-flight profiles, and milestone steps (`MILESTONE_STEP = 50`, `CENTURY_STEP = 100`) live at the top of the `<script>` block.
- **Debug overlay (`D` key)** — shows the exact hitting-point crosshair, dashed predicted trajectory, bounce marker, stump hit/over zone, and live telemetry readout (speed, length, restitution, arrival ms, remaining ms, timing delta, variation state, and timestep).
- **Responsive desktop & mobile portrait layout** — DPR-aware `960 × 540` side view on desktop/landscape; tighter `860 px` active playfield framing on portrait phones with a 2-tier broadcast HUD scoreboard, crisp screen-space feedback/milestone banners, visual ball boost (`1.28×` on narrow screens), stylized floodlights, dashed 30-yard oval, and a canvas-rendered bottom dock showing per-ball over badges, a pulsing `TAP ANYWHERE TO SWING` cue, and timing legend. On touch devices, **Play Match**, **Play Again**, and the **Landscape** HUD button trigger fullscreen + `screen.orientation.lock("landscape")` on Android (with a dismissible **Rotate for PC view** hint fallback on iOS Safari) and compact single-row PC-style landscape CSS (`@media (orientation: landscape) and (max-height: 520px)`).
- **Procedural Web Audio** — synthesized swing whoosh, pitch bounce, timing-scaled bat knocks, timber stump rattle, new-over chime, and 50-run / century fanfares, all wrapped in `try/catch`.

### MindStorm Math Architecture
- **100% self-contained single HTML file** — normal DOM elements only (no `<canvas>`, no `<input>` / `<textarea>`, zero external libraries, fonts, images, or audio files), with an inline SVG data-URI favicon and SVG rank emblems.
- **Timestamp-based `10.0s` timer** — shrinking GPU-composited bar (`transform: scaleX(...)`) and numeric countdown driven by `performance.now()` deadlines rather than counting intervals, turning amber at `≤ 5s` and pulsing red in the final `3s`. Submissions are checked against the deadline timestamp, and feedback pauses never consume the next question's timer.
- **Zero-scroll responsive layout** — fits inside `100dvh` using flexbox/grid and `clamp()` sizing with `touch-action: manipulation` (no double-tap zoom), keypad buttons at least `48px` tall, fast `pointerdown` handling, and a **side-by-side** question + keypad layout on short landscape screens (`@media (orientation: landscape) and (max-height: 540px)`).
- **Procedural Web Audio** — synthesized tap, correct, level-up, and wrong/timeout cues, safely wrapped in `try/catch`.

### Zombiescape Architecture
- **100% self-contained single HTML file** — zero external images, fonts, audio files, or libraries; includes an inline SVG data-URI favicon and crisp pixel-art matrices rendered onto a `15 × 27` (`360 × 648`, ≈ `9:16`) logical Canvas with `image-rendering: pixelated`.
- **Loop-rich maze & BFS AI** — procedural recursive backtracker with braided loops guarantees every maze is solvable while giving multiple escape routes. Zombies pour from the top `EXIT` in staggered bursts and track the survivor via BFS distance fields with subtle flanking biases and separation so waves of up to 11 zombies don't collapse into a single sprite.
- **Fixed-timestep loop & feel** — `60 Hz` fixed timestep (`FIXED_DT = 1 / 60`, clamped `MAX_FRAME_DT = 0.05`) with corner-assist sliding around wall edges, brief hit-stop and screen shake on strikes, pixel particle bursts, floating score popups, and procedural 8-bit Web Audio (`swordEquip`, `slash`, `heartPickup`, `timeAlert`, `allSlain`, `waveClear`, `victory`).
- **Dual input & mobile camera** — `Arrow keys` / `WASD` on desktop (full `15 × 27` view, no joystick). On mobile, a **dedicated bottom slide-to-turn joystick dock** (`setPointerCapture`, deadzone + anti-flutter hysteresis, zero screen occlusion) pairs with a `5s` full-maze preview that eases smoothly into a zoomed-in player-follow camera (`~10.5` columns visible with slight upward lookahead and anti-seam floor base). Wave-start snapshots enable Pause-only wave retries.

### Sharkwake Architecture
- **100% self-contained single HTML file** — zero external images, fonts, audio files, or libraries; includes an inline SVG data-URI favicon and pure vector Canvas ocean visuals scaled cleanly to `960 × 540` (`16:9`, DPR-aware).
- **Fixed-timestep simulation (`60 Hz`)** — manages discrete depth transitions (`0..5`), exact dive/cooldown timing (`MAX_DIVE_SEC = 15`), rising sandy seabed shoaling (suppressing new/warning sharks and turning active sharks away), stationary wooden wreckage pooling & generous shelter detection, guaranteed pre-shark shelter placement (`ensureWreckageNearPlayerForShark`), and cross-browser `drawRoundedRect` rendering.
- **Procedural Web Audio** — synthesized dive, surface, cooldown block, wood impact, two-note shark warning, evaded chime, bite, and island victory fanfare, wrapped in `try/catch`.
- **Responsive controls & cloud sync** — keyboard (`W/A/S/D` or Arrows) on PC, transparent multi-touch corner buttons on landscape mobile (with rotate overlay + Android fullscreen lock), and Neon Postgres sync for `sharkwake_max_unlocked_v1` via `../js/arcade-auth.js`.

### Accounts & Cloud High-Score Sync (Vercel + Neon Postgres)
- **Optional accounts:** Players can play immediately as guests (`localStorage`-only), or sign up with a **username**, **password**, and **optional email** to sync high scores and ranks across devices.
- **Database schema (2 tables in Neon):**
  - `users` (`id`, `username` with case-insensitive unique index on `LOWER(username)`, `password_hash`, nullable `email`, `created_at`)
  - `high_scores` (`user_id` FK, `game_id`, `best_score`, `updated_at`, primary key `(user_id, game_id)`)
- **Security:** Passwords are hashed per user with random salt via Node's built-in `crypto.scrypt` and checked with `crypto.timingSafeEqual`. Sessions use HMAC-SHA256 signed `HttpOnly; SameSite=Lax; Secure` cookies (30-day TTL). All SQL queries use parameterized tagged templates (`@neondatabase/serverless`), and database credentials stay strictly server-side in Vercel environment variables.
- **Score merging:** Signing in or signing up automatically merges any higher local guest scores into the account via atomic `GREATEST()` upserts. Logging out clears the cached local high-score keys so accounts stay isolated on shared devices.
- **Graceful offline fallback:** `js/arcade-auth.js` quietly skips API calls when opened via `file://` or offline.

### Local Persistence (`localStorage`)
Progress is cached locally per browser/origin and synced to Neon Postgres whenever logged in:

| Key | Purpose |
|---|---|
| `flappy_bird_high_score_v1` | Flappy Bird saved best score (drives skin unlocks & cartridge rank) |
| `flappy_bird_skin_v1` | Flappy Bird last equipped unlocked bird skin (`yellow`, `red`, `blue`, `galaxy`, `phoenix`) |
| `flappy_bird_night_mode_v1` | Flappy Bird Day / Night Mode preference (`0` / `1`) |
| `cricket_sapiens_high_score_v1` | Cricket Sapiens saved best score (drives launch & cartridge rank) |
| `cricket_sapiens_avatar_v1` | Cricket Sapiens selected human batter avatar (`boy`, `girl`) |
| `cricket_sapiens_muted_v1` | Cricket Sapiens sound mute preference (`0` / `1`) |
| `mindstorm_math_best_streak_v1` | MindStorm Math saved best streak (drives launch & cartridge rank) |
| `mindstorm_math_muted_v1` | MindStorm Math sound mute preference (`0` / `1`) |
| `zombiescape_best_score_v1` | Zombiescape saved best score (synced to Neon Postgres when logged in) |
| `zombiescape_best_waves_v1` | Zombiescape highest waves cleared (drives launch & cartridge rank; local to browser) |
| `zombiescape_secret_unlocked_v1` | Zombiescape **Immortal Phantom ★** secret rank unlock flag (`0` / `1`; local to browser) |
| `zombiescape_muted_v1` | Zombiescape sound mute preference (`0` / `1`) |
| `sharkwake_max_unlocked_v1` | Sharkwake highest unlocked level / clear flag (`1..11`; synced to Neon Postgres when logged in) |
| `sharkwake_best_times_v1` | Sharkwake best completion time per level (`JSON` map; local to browser) |
| `sharkwake_sharks_evaded_v1` | Sharkwake cumulative sharks evaded counter (local to browser) |
| `sharkwake_muted_v1` | Sharkwake sound mute preference (`0` / `1`) |

> **Note:** Guest progress stays on the current browser and origin. Log in via the **RAGEQUIT ARCADE** hub to carry high scores across phones, tablets, and desktops (`zombiescape` best score and `sharkwake` unlocked level progress sync to Neon; secondary flags such as wave-count ranks, secrets, and best times stay local per browser in `localStorage`).

---

## 🚀 Running Locally
No build step required:
- Open `index.html` (or any game's `index.html`) directly in a browser for guest/`localStorage` play.
- Or serve the folder with any static server (e.g., VS Code **Live Server** or `python -m http.server 8000`) to test mobile layouts.
- To test the `/api/*` auth and score-sync routes locally, run `vercel dev` with `DATABASE_URL` and `SESSION_SECRET` configured.

---

## ▲ Vercel Deployment
The arcade is deployed on **Vercel** with **Neon Serverless Postgres** (both free tier):

- **Arcade Hub:** https://ragequit-arcade.vercel.app/
- **Flappy Bird:** https://ragequit-arcade.vercel.app/flappy_bird/
- **Cricket Sapiens:** https://ragequit-arcade.vercel.app/cricket_sapiens/
- **MindStorm Math:** https://ragequit-arcade.vercel.app/mindstorm_math/
- **Zombiescape:** https://ragequit-arcade.vercel.app/zombiescape/
- **Sharkwake:** https://ragequit-arcade.vercel.app/sharkwake/

### Environment Variables
| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon Postgres connection string (auto-injected via Vercel Storage integration) |
| `SESSION_SECRET` | Random secret string (≥ 16 chars) used to sign session cookies |

### Steps
1. Import this repository into Vercel with **Framework Preset: Other**, **Root Directory: `./`**, and default empty build/output settings.
2. In Vercel **Storage**, create/connect a free **Neon** database and run the `users` and `high_scores` schema SQL in the **Query** tab.
3. Add `SESSION_SECRET` under **Settings → Environment Variables** (`Production`, `Preview`, `Development`).
4. Push to `main` — Vercel automatically installs `@neondatabase/serverless`, deploys the `/api/*` functions, and updates the live site.

### Adding a New Game
1. Create a new lowercase subfolder without spaces (e.g., `snake/index.html`) and include `<script src="../js/arcade-auth.js"></script>`.
2. Add a unique `localStorage` key (e.g., `snake_high_score_v1`) and register the game ID in `ALLOWED_GAMES` (`api/_lib/db.js`) and `GAME_STORAGE_KEYS` (`js/arcade-auth.js`).
3. Call `window.RageQuitArcade?.syncSession()` on load and `window.RageQuitArcade?.submitScore("snake", highScore)` on new best scores.
4. Duplicate a `<a class="game-card">` block in the root `index.html`, set `href="./<game_folder>/index.html"`, and update the `GAMES` counter.
5. Push to `main` — Vercel deploys automatically (no database schema migration needed).
