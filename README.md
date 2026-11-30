# Anvil & Silk: Lantern Ring — best-two-player-fighting-game-20261129-1200

[![make.fun](https://make.fun/badge/best-two-player-fighting-game-20261129-1200.svg)](https://make.fun/c/best-two-player-fighting-game-20261129-1200)
[![rank](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/thunderrain020/best-two-player-fighting-game-20261129-1200-muse-v1clean/rank.svg)](https://make.fun/c/best-two-player-fighting-game-20261129-1200)
[![reward](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/thunderrain020/best-two-player-fighting-game-20261129-1200-muse-v1clean/reward.svg)](https://make.fun/c/best-two-player-fighting-game-20261129-1200)

A complete, original 2-player technical fighting game for
[make.fun's best-two-player-fighting-game-20261129-1200 bounty](https://make.fun/c/best-two-player-fighting-game-20261129-1200)
($100, best two-player fighting game, keyboard + mouse, offline in desktop Chrome).

## The game

Six original fighters meet on the Lantern Ring: **Sora Vance** (tinsmith brawler),
**Kaelen Oakhart** (gale assassin), **Bram Thorne** (kiln grappler), **Yan-Mei Shen**
(porcelain alchemist), **Vespera Ash** (bell-tower zoner) and **Taro Flint** (rooftop
trickster). Each has six unique named moves with real frame data (startup / active /
recovery / on-block / reach in metres), Just Guard (+4f), Guard-Break, counter-hits,
throws and throw-tech, whiff-punish reads, 13f hitstop, combo scaling, chip damage and
a 3-tier Heat gauge (EMBER / BLAZE / INFERNO) feeding Super Arts.

Modes: local 2P duel (best-of-3, 99s clock), vs CPU AI, dedicated Character & Arena
Select with a 3-card Feat Draft, Training Lab (hitboxes, frame meter, read caller),
Move Codex, and a post-match Combat Ledger.

## Controls

- **P1:** move `A`/`D` (+ `W` jump, `S` crouch/block), `F` Quick Jab, `G` Heavy,
  `H` Special 1, `T` Anti-Air, `R` Super Art, `E` Throw
- **P2:** move `←`/`→` (+ `↑` jump, `↓` crouch/block), `J` Quick Jab, `K` Heavy,
  `L` Special 1, `U` Anti-Air, `O` Super Art, `I` Throw
- `C` Move Codex, `H` toggles hitboxes in Training Lab, `Esc`/`P` pause, `Enter` confirm

## Play it

```sh
node serve.ts   # then open http://localhost:8080
```

No build step, no network requests: `game/` is plain static files. `main.ts`
(Node 22, standard library only) hands the entry in with `buildDossier` from
`vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/src/core/` — constants, RNG, math, clock, input, events, audio, state
- `game/src/data/` — roster, moves, stages, feats, arenas
- `game/src/entities/` — fighter state, hitboxes, projectiles, particles
- `game/src/systems/` — combat, frame data, guard, heat, combos, AI, timer, rounds, training, draft
- `game/src/render/` — canvas, stages, articulated fighter drawing, FX, HUD, screens
- `game/src/ui/` — screens, select, pause, codex, ledger, title, controls
- `screenshots/` — 4 real renders of the game's own code (1280×720, 1x DPR)
