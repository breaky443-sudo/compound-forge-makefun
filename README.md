[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/breaky443-sudo/compound-forge-makefun/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/breaky443-sudo/compound-forge-makefun/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Compound Forge

A word game about **smithing words out of word-parts**. You run a forge for 90
seconds: a rack of word fragments sits on the anvil, and you fuse two fragments
into a real compound word — `FIRE + WORK = FIREWORK`, `SUN + FLOWER = SUNFLOWER`.
Longer words pay more, three fuses in a row raise the heat (hotter racks deal
longer words), and a forged word can fuse again: `SUNFLOWER + SEED = SUNFLOWERSEED`.

Entry for the make.fun bounty
[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## How to play

- **Pick two fragments** from the rack — click them, or press `1`–`0`.
- If they fuse into a real compound word (either order counts), the forge pays
  out: 10 points plus 5 per letter past the fourth, plus a streak bonus.
- A wrong fuse **fizzles** and cools your streak to zero.
- **Hint** (−15 pts) lights up a pair that works. **Scrap** (−5 pts) melts one
  fragment away and deals a fresh one. **Re-rack** (−10 pts) deals a whole new
  rack. `M` mutes, `R` restarts.
- When the bell rings after 90 seconds, your rank is struck: Apprentice,
  Journeyman Smith, Master Smith, or Legend of the Forge.

## Play it

No install, no network, no build step — static files under `game/`:

```
node serve.ts        # serves game/ on http://localhost:8080
```

Open `game/index.html` in desktop Chrome and play with keyboard and mouse.
`?seed=N` fixes the dealt fragments; `?shot=start|play|end&seed=N` stages a
screenshot scene (see `shots.json`).

## Layout

- `game/index.html` — the page shell
- `game/style.css` — the forge look
- `game/src/main.js` — boot, screens, clock, input
- `game/src/forge.js` — the rack, the fusion rule, the score, the streak, the heat
- `game/src/words.js` — the dictionary: ~200 real compound words as fragments
- `game/src/render.js` — the DOM for the title, play and game-over screens
- `game/src/audio.js` — WebAudio anvil rings, no audio files
- `game/src/random.js` — seeded random, so a game replays from its seed
- `game/src/shots.js` — deterministic screenshot scenes
- `main.ts` — hands `game/` and `screenshots/` in and writes `dossier.json`
- `screenshots/` — 3 real renders of the game (cover first)

## License

MIT — see [LICENSE](LICENSE).
