# atelier-veritas-spot-diff-20261216

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/mroisxyz/atelier-veritas-spot-diff-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/mroisxyz/atelier-veritas-spot-diff-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Atelier Veritas** — An original offline desktop Spot the Difference game painted in pure deterministic HTML5 Canvas 2D with 1-point perspective architectural dioramas, volumetric firelight & moonlight chiaroscuro, procedural woodgrain/stone/caustics/watercolor paper materials, **9 escalating illustrated plates**, **108 pixel-verified differences across 5 difficulty tiers** (`APPRENTICE 8` → `MASTER 17`), a synchronized **2.5× Optical Brass Loupe** with optional **Blink Comparator (`B`)**, animated **Compass Hint Ring**, **3× Focus Wager**, **3 difficulty modes**, **Daily Seeded Case**, **Endless 9-Plate Remix**, and a collapsible **Verification Ledger**.

## Key Features

| Feature | Details |
| :--- | :--- |
| **9 Perspective Dioramas · 108 Differences** | Escalating difficulty from **Apprentice (8)** → **Standard (9–10)** → **Hard (11–12)** → **Expert (14–15)** → **Master (17)** at 2× HiDPI |
| **Perspective & Chiaroscuro Engine** | True 1-point perspective rooms (`architecture.js`), crackling hearths, leaded stained glass, hanging chandeliers, draped velvet curtains, organic gouache canopies, rippled water reflections, and cold-press paper grain |
| **2.5× Optical Loupe & Blink Comparator** | Synchronized crystal magnification across both plates (`Z` / Right-Click) plus optional astronomer's **Blink Comparator** (`B`) inside the lens |
| **Behaving Compass Hint & Frame Urgency** | Golden animated `HINT ZONE` reticle (`H`) with clue text + dramatic crimson atmospheric frame pulse under `30s` |
| **3× Veritas Focus Wager & Ledger** | Optional risk-reward streak wager (`F` at `×3` streak) for 3× score + `+8s` per find + Gold Seal bonus, logged in a collapsible timestamped **Verification Ledger** (`C`) across 6 categories |
| **3 Modes + Daily & Endless** | **Classic Timed** · **Master Ironman** (3 strikes, `1.5×` score) · **Zen Archive** (untimed) · **Daily Seeded Case** (`mulberry32`) · **Endless 9-Plate Remix** |
| **Clean Offline Spec** | Zero external requests, zero build step, procedural Web Audio foley, 100% deterministic, MIT license |

## 9-Plate Escalating Folio Index (108 Differences)

1. **Plate I — Sunlit Conservatory Pavilion** (`APPRENTICE · 8 diffs` — `botanistGreenhouse.js`)
2. **Plate II — The Grand Horologist's Workshop** (`STANDARD · 9 diffs` — `watchmakerAtelier.js`)
3. **Plate III — Twilight Harbor Lantern Terrace** (`STANDARD · 10 diffs` — `harborLanternCafe.js`)
4. **Plate IV — Orient Express Observation Car** (`HARD · 11 diffs` — `alpineExpressCar.js`)
5. **Plate V — The Grand Alchemist's Hearth** (`HARD · 12 diffs` — `alchemistApothecary.js`)
6. **Plate VI — The Sunken Bathysphere Hall** (`HARD · 12 diffs` — `sunkenConservatory.js`)
7. **Plate VII — Venetian Twilight Canal Bookshop** (`EXPERT · 14 diffs` — `venetianBookshop.js`)
8. **Plate VIII — Rainy Kyoto Woodblock Studio** (`EXPERT · 15 diffs` — `kyotoPrintStudio.js`)
9. **Plate IX — Midnight Celestial Rotunda** (`MASTER · 17 diffs` — `midnightObservatory.js`)

## Controls

- **Mouse:** Left-click either plate to mark differences · Right-click hold for **2.5× Optical Loupe**
- **Keyboard:** `WASD` / `Arrows` (+ `Shift` precision crawl) + `Space` / `Enter` to mark · `Z` 2.5× Loupe · `B` Blink Comparator · `H` Compass Hint · `F` 3× Focus Wager · `C` Verification Ledger · `Esc` Folio Atlas · `M` Mute · `P` Pause · `R` Retry · `1–9` or `[`/`]` Switch Plates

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
