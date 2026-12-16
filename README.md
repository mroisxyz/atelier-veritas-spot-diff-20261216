# atelier-veritas-spot-diff-20261216

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/mroisxyz/atelier-veritas-spot-diff-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/mroisxyz/atelier-veritas-spot-diff-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Atelier Veritas** — An original offline desktop illustrated Spot the Difference game painted in pure deterministic HTML5 Canvas 2D with volumetric lighting, procedural woodgrain/plaster/caustics/watercolor paper materials, **9 escalating illustrated plates**, **90 subtle hand-crafted differences across 5 difficulty tiers** (`WARM-UP 6` → `MASTER 14`), a synchronized **2.4× Optical Brass Loupe**, animated **Compass Hint Ring**, **3× Focus Wager**, **3 difficulty modes**, **Daily Seeded Case**, **Endless 9-Plate Remix**, and a collapsible **Verification Ledger**.

## Key Features

| Feature | Details |
| :--- | :--- |
| **9 Escalating Plates · 90 Differences** | Curated difficulty curve from **Warm-Up (6)** → **Standard (7–8)** → **Hard (9–11)** → **Expert (12–13)** → **Master (14)**, rendered at 2× HiDPI |
| **Painterly Lighting & Materials** | Volumetric sunbeams, candlelight halos, underwater caustics, nebula starfield, procedural mahogany/oak/cedar/stone textures, and archival watercolor paper grain |
| **2.4× Synchronized Optical Loupe** | Crystal-clear dual magnification across both plates (`Z` or Right-Click hold) for inspecting delicate artisan craft details |
| **Behaving Compass Hint & Time Pressure** | Golden animated `HINT ZONE` reticle (`H`) with directional guidance + dramatic crimson low-time frame pulse under `30s` |
| **3× Veritas Focus Wager & Ledger** | Optional high-stakes focus wager (`F` at `×3` streak) for 3× score + `+8s` per find, plus collapsible timestamped **Verification Ledger** (`C`) across 6 difference categories |
| **3 Modes + Daily & Endless** | **Classic Timed** · **Master Ironman** (3-strike cap, `1.5×` score) · **Zen Archive** (untimed) · **Daily Seeded Case** (`mulberry32`) · **Endless 9-Plate Remix** |
| **Clean Offline Architecture** | Zero external requests, zero build step, procedural Web Audio foley, 100% deterministic, MIT license |

## 9-Plate Escalating Folio Index (90 Differences)

1. **Plate I — Sunlit Botanist's Conservatory** (`WARM-UP · 6 diffs` — `botanistGreenhouse.js`)
2. **Plate II — The Watchmaker's Atelier** (`STANDARD · 7 diffs` — `watchmakerAtelier.js`)
3. **Plate III — Twilight Harbor Lantern Café** (`STANDARD · 8 diffs` — `harborLanternCafe.js`)
4. **Plate IV — The Alpine Express Salon Car** (`HARD · 9 diffs` — `alpineExpressCar.js`)
5. **Plate V — The Candlelit Apothecary** (`HARD · 10 diffs` — `alchemistApothecary.js`)
6. **Plate VI — The Sunken Glass Conservatory** (`HARD · 11 diffs` — `sunkenConservatory.js`)
7. **Plate VII — Venetian Canal Bookshop** (`EXPERT · 12 diffs` — `venetianBookshop.js`)
8. **Plate VIII — Rainy Kyoto Woodblock Atelier** (`EXPERT · 13 diffs` — `kyotoPrintStudio.js`)
9. **Plate IX — Midnight Astrolabe Observatory** (`MASTER · 14 diffs` — `midnightObservatory.js`)

## Controls

- **Mouse:** Left-click either plate to mark differences · Right-click hold for **2.4× Optical Loupe**
- **Keyboard:** `WASD` / `Arrows` (+ `Shift` precision crawl) + `Space` / `Enter` to mark · `Z` Loupe · `H` Compass Hint · `F` 3× Focus Wager · `C` Verification Ledger · `Esc` Folio Atlas · `M` Mute · `P` Pause · `R` Retry · `1–9` or `[`/`]` Switch Plates

## Run it

```sh
node serve.ts
# Open http://127.0.0.1:8080 in a desktop browser
```

Package deterministic entry output locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=jhbwqchj&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
