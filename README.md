# atelier-veritas-spot-diff-20261216

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/mroisxyz/atelier-veritas-spot-diff-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/mroisxyz/atelier-veritas-spot-diff-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Atelier Veritas** — *Catch the counterfeit press before deadline.* An original offline desktop Ligne Claire (Hergé / Bande Dessinée) Spot the Difference game featuring **12 hand-composed folio plates**, **144 story-grounded print anomalies** across **6 editorial proof types**, a **Dual-Mode 2.25× Brass Proofing Loupe** (Archival Daylight & CMYK Ink-Proof Registration), a press-your-luck **3× Veritas Seal Wager**, **3 difficulty modes**, a **Daily Seeded Proof Case**, **Endless Folio Remix**, and a live **Verification Ledger Timeline**.

## Key Features

| Feature | Details |
| :--- | :--- |
| **Folio Content** | **12 Ligne Claire plates · 144 anomalies** (12 per plate), 2× HiDPI crisp ink outlines, 2-step cel shadows, halftone sky depth, and folio registration marks (`⊕`) |
| **6 Editorial Proof Types** | `Ink Omission` · `Color Misprint` · `Time Slip` · `Flipped Type` · `Swapped Prop` · `Stowaway` |
| **Dual-Mode 2.25× Loupe** | Synchronized magnification across both plates in **Archival Daylight** (`Z` / Right-Click) or **CMYK Ink-Proof Registration** (`F`) |
| **3× Veritas Seal Wager** | Unlocks at `×3` streak (`W`): 3 clean finds earn **3× score + `+8s` each** and stamp a **Gold Veritas Seal** (`+500` bonus); 1 miss cracks the seal (`-10s`) |
| **3 Difficulty Modes** | **Archivist Zen** (untimed) · **Deadline Press** (timed, `-5s` miss, urgent crimson pulse `<30s`) · **Master Proofreader / Ironman** (tight clock, 3-mistake rejection, `1.5×` score) |
| **Replay Editions** | **Daily Proof Case** (`mulberry32` calendar-date 10-anomaly edition) & **Endless Folio Remix** (seeded 12-plate circuit with tightening clock) |
| **Verification Ledger** | Collapsible live chronological find strip (`C`) + **Press Proof Results Timeline** with accuracy, streak, Gold Seals, and 6-category tally |
| **Audio & Offline Spec** | Procedural Web Audio foley (wax-stamp thump, brass bell seal chord, streak chimes, watch tick); 100% deterministic, zero external requests, zero build step |

## 12-Plate Folio Index (144 Anomalies)

1. **Plate I — Sunlit Botanist's Greenhouse** (`greenhouse.js`, 12 anomalies)
2. **Plate II — The Watchmaker's Atelier** (`watchmaker.js`, 12 anomalies)
3. **Plate III — Harbor Lantern Café** (`harborCafe.js`, 12 anomalies)
4. **Plate IV — Sunken Conservatory Aquarium** (`conservatory.js`, 12 anomalies)
5. **Plate V — Alchemist's Tea Train Car** (`teaTrain.js`, 12 anomalies)
6. **Plate VI — Midnight Observatory Dome** (`observatory.js`, 12 anomalies)
7. **Plate VII — Mediterranean Cliff Lighthouse** (`lighthouse.js`, 12 anomalies)
8. **Plate VIII — Alpine Glacier Funicular** (`funicular.js`, 12 anomalies)
9. **Plate IX — Art Nouveau Metro Entrance** (`metro.js`, 12 anomalies)
10. **Plate X — Venetian Vaporetto Dock** (`venice.js`, 12 anomalies)
11. **Plate XI — Kyoto Woodblock Printshop** (`kyoto.js`, 12 anomalies)
12. **Plate XII — Saharan Biplane Hangar** (`hangar.js`, 12 anomalies)

## Controls

- **Mouse:** Left-click either plate to stamp anomalies · Right-click hold for **2.25× Proofing Loupe**
- **Keyboard:** `Arrows` / `WASD` (+ `Shift` precision crawl) + `Space` / `Enter` to stamp · `Z` Loupe · `F` Ink-Proof Filter · `W` Activate 3× Veritas Seal · `H` Compass Hint · `C` Verification Ledger · `M` Mute · `P` Pause · `R` Restart · `1–9`, `0`, `-`, `=`, `[`/`]` Switch Plates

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
