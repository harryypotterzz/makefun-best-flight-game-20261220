# Coral Dusk Run

[![make.fun](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/competitions/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/harryypotterzz/makefun-best-flight-game-20261220/rank.svg)](https://make.fun/competitions/best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/harryypotterzz/makefun-best-flight-game-20261220/reward.svg)](https://make.fun/competitions/best-flight-game-20261220-1200)

A complete little flight game in a single static page, built for the
[make.fun](https://make.fun) "best flight game" competition.

You pilot a coral-red seaplane home across a sunset archipelago. Thread the
eight glowing sky-rings strung between palm islands, a lighthouse and lagoon
shallows, then line up on the lamp-lit runway of Coral Atoll and put her down
before the light — and your fuel — runs out.

## Play

Open `game/index.html` in a desktop browser. No network, no build step.

- **← → / A D** bank, **↑ ↓ / W S** climb and descend (the mouse steers too)
- **SPACE** boost, **P** pause, **R** restart, **ENTER** start / fly again
- The HUD and the lit cockpit gauges show altitude, airspeed, heading, fuel,
  score, ring progress and distance to the next ring or the runway
- Land slow, centred and low on the strip to win; ditch in the lagoon, overshoot
  the atoll, arrive too hot or run the tank dry and the run is over
- Engine hum, ring chimes and touchdown sounds are synthesised with WebAudio

## Screenshots

Real renders of the game's own code (`game/index.html?shot=1..4` stages each
scene deterministically): the title approach, banking for ring 3 past the
lighthouse island, final approach to the lit runway, and touchdown.

## Entry layout

- `main.ts` — Node 22 entrypoint: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via the vendored library
- `vendor/makefun-game.ts` — the make.fun kit library, copied unchanged
- `game/index.html` — the whole game (canvas, original art and sound)
- `screenshots/` — 4 JPEG screenshots, first by name is the cover
- `LICENSE` — MIT

Run the entrypoint with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
