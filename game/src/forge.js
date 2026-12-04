// The forge itself: the rack of fragments, the fusion rule, the score, the streak,
// the heat, the clock. No DOM here — this is pure game state, so the screenshots
// stage it by playing the same moves a person would.
import { COMPOUNDS, VALID_WORDS, compoundsOfTier, tierOf } from './words.js';

export const GAME_SECONDS = 90;
export const RACK_SIZE = 10;
export const HINT_COST = 15;
export const SCRAP_COST = 5;
export const RERACK_COST = 10;

/** Points for forging `word` at the current streak. */
export function pointsFor(word, streak) {
  const base = 10 + Math.max(0, word.length - 4) * 5;
  const streakBonus = Math.min(streak * 5, 30);
  return base + streakBonus;
}

/** Rank title for a final score. */
export function rankFor(score) {
  if (score >= 500) return { title: 'Legend of the Forge', line: 'The anvil sings your name.' };
  if (score >= 300) return { title: 'Master Smith', line: 'Every fragment bends to your will.' };
  if (score >= 150) return { title: 'Journeyman Smith', line: 'Solid work — the forge is warming up.' };
  if (score > 0) return { title: 'Apprentice', line: 'The sparks are flying. Keep fusing!' };
  return { title: 'Cold Anvil', line: 'No words forged yet — strike again!' };
}

export function createForge(random) {
  const state = {
    rack: [], // { id, text, fresh } — fresh tiles glow briefly when dealt
    selected: [], // ids of the (up to) two tiles picked for the next fusion
    score: 0,
    streak: 0,
    bestStreak: 0,
    forged: 0, // words forged this game
    words: [], // forged words, newest first
    timeLeft: GAME_SECONDS,
    over: false,
    heat: 1, // rises every 3 forges; hotter racks deal longer words
    feedback: '', // the line under the anvil: what just happened
    feedbackKind: '', // 'good' | 'bad' | 'info'
    hintPair: null, // ids the hint is lighting up
    usedCompounds: new Set(), // compounds already dealt this game, so the rack stays fresh
    pending: [], // fragments queued from a half-dealt pair
  };

  let nextId = 1;

  /** Compounds the current heat may deal: tier 1 always, tier 2 from heat 2, tier 3 from heat 3. */
  function dealPool() {
    const maxTier = Math.min(state.heat, 3);
    let pool = [];
    for (let tier = 1; tier <= maxTier; tier += 1) pool = pool.concat(compoundsOfTier(tier));
    return pool;
  }

  /** Deal one whole compound's fragments onto the rack (or into the pending queue). */
  function dealPair() {
    const pool = dealPool().filter((parts) => !state.usedCompounds.has(parts.join('+')));
    const parts = pool.length > 0 ? random.pick(pool) : random.pick(COMPOUNDS);
    state.usedCompounds.add(parts.join('+'));
    const tiles = parts.map((text) => ({ id: nextId++, text, fresh: true }));
    for (const tile of tiles) {
      if (state.rack.length < RACK_SIZE) state.rack.push(tile);
      else state.pending.push(tile);
    }
  }

  /** Fill the rack up to its size with fresh pairs. */
  function topUp() {
    let guard = 0;
    while (state.rack.length < RACK_SIZE && guard < 12) {
      guard += 1;
      if (state.pending.length > 0 && state.rack.length < RACK_SIZE) {
        state.rack.push(state.pending.shift());
        continue;
      }
      dealPair();
    }
  }

  /** Does the rack hold at least one pair that fuses into a real word? */
  function hasValidPair() {
    const tiles = state.rack;
    for (let i = 0; i < tiles.length; i += 1) {
      for (let j = i + 1; j < tiles.length; j += 1) {
        if (VALID_WORDS.has(tiles[i].text + tiles[j].text) || VALID_WORDS.has(tiles[j].text + tiles[i].text)) return true;
      }
    }
    return false;
  }

  /** The first valid pair on the rack, or null when there is none. */
  function findValidPair() {
    const tiles = state.rack;
    for (let i = 0; i < tiles.length; i += 1) {
      for (let j = i + 1; j < tiles.length; j += 1) {
        const forward = tiles[i].text + tiles[j].text;
        const backward = tiles[j].text + tiles[i].text;
        if (VALID_WORDS.has(forward)) return { word: forward, ids: [tiles[i].id, tiles[j].id] };
        if (VALID_WORDS.has(backward)) return { word: backward, ids: [tiles[j].id, tiles[i].id] };
      }
    }
    return null;
  }

  /** Make sure the rack always offers a move: deal a whole fresh pair onto the
   *  rack when it does not. A pair lands together — never one half now and the
   *  other in the pending queue — or the guarantee would be empty. */
  function ensurePlayable() {
    let guard = 0;
    while (!hasValidPair() && guard < 8) {
      guard += 1;
      // Make room for a whole pair by dropping tiles from the end of the rack.
      while (state.rack.length > RACK_SIZE - 2) state.rack.pop();
      const pool = dealPool().filter((parts) => !state.usedCompounds.has(parts.join('+')));
      const parts = pool.length > 0 ? random.pick(pool) : random.pick(COMPOUNDS);
      state.usedCompounds.add(parts.join('+'));
      for (const text of parts.slice(0, 2)) {
        state.rack.push({ id: nextId++, text, fresh: true });
      }
      for (const text of parts.slice(2)) {
        state.pending.push({ id: nextId++, text, fresh: true });
      }
      topUp();
    }
  }

  function clearFresh() {
    for (const tile of state.rack) tile.fresh = false;
  }

  function removeTiles(ids) {
    state.rack = state.rack.filter((tile) => !ids.includes(tile.id));
  }

  /** Click a tile: pick it, unpick it, or fuse it with the one already picked. */
  function select(id) {
    if (state.over) return;
    state.hintPair = null;
    const index = state.selected.indexOf(id);
    if (index !== -1) {
      state.selected.splice(index, 1);
      return;
    }
    if (state.selected.length === 0) {
      state.selected = [id];
      return;
    }
    const first = state.rack.find((tile) => tile.id === state.selected[0]);
    const second = state.rack.find((tile) => tile.id === id);
    state.selected = [];
    if (!first || !second) return;
    const forward = first.text + second.text;
    const backward = second.text + first.text;
    const word = VALID_WORDS.has(forward) ? forward : VALID_WORDS.has(backward) ? backward : null;
    if (word === null) {
      state.streak = 0;
      state.feedback = `${first.text} + ${second.text} fizzles — no such word. The streak cools.`;
      state.feedbackKind = 'bad';
      return { ok: false, word: null };
    }
    const gained = pointsFor(word, state.streak);
    state.score += gained;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.forged += 1;
    state.words.unshift(word);
    state.heat = 1 + Math.floor(state.forged / 3);
    state.feedback = `${first.text} + ${second.text} = ${word}!  +${gained} points${state.streak > 1 ? ` — streak ×${state.streak}` : ''}`;
    state.feedbackKind = 'good';
    removeTiles([first.id, second.id]);
    clearFresh();
    // The forged word lands back on the rack as a tile of its own: it can fuse
    // again — SUN + FLOWER makes SUNFLOWER, and SUNFLOWER + SEED makes
    // SUNFLOWERSEED. That is the twist the whole game turns on.
    state.rack.push({ id: nextId++, text: word, fresh: true, forged: true });
    topUp();
    ensurePlayable();
    return { ok: true, word, gained };
  }

  /** Light up a pair that works. Costs points; says so when the rack is dead. */
  function hint() {
    if (state.over) return null;
    const pair = findValidPair();
    if (pair === null) {
      state.feedback = 'No pair on this rack fuses — scrap a tile or re-rack!';
      state.feedbackKind = 'info';
      return null;
    }
    state.score = Math.max(0, state.score - HINT_COST);
    state.hintPair = pair.ids;
    state.feedback = `Hint (−${HINT_COST}): the glowing pair fuses into a real word.`;
    state.feedbackKind = 'info';
    return pair;
  }

  /** Melt one tile away and deal a fresh one in its place. */
  function scrap(id) {
    if (state.over) return false;
    const tile = state.rack.find((t) => t.id === id);
    if (!tile) return false;
    state.score = Math.max(0, state.score - SCRAP_COST);
    state.selected = state.selected.filter((picked) => picked !== id);
    state.hintPair = null;
    removeTiles([id]);
    state.feedback = `${tile.text} melted away (−${SCRAP_COST}). A fresh fragment drops in.`;
    state.feedbackKind = 'info';
    clearFresh();
    topUp();
    ensurePlayable();
    return true;
  }

  /** Throw the whole rack away and deal a fresh one. */
  function rerack() {
    if (state.over) return;
    state.score = Math.max(0, state.score - RERACK_COST);
    state.rack = [];
    state.pending = [];
    state.selected = [];
    state.hintPair = null;
    state.feedback = `Fresh rack dealt (−${RERACK_COST}). New words to find!`;
    state.feedbackKind = 'info';
    topUp();
    ensurePlayable();
  }

  /** Advance the clock; true when time just ran out. */
  function tick(seconds) {
    if (state.over) return false;
    state.timeLeft = Math.max(0, state.timeLeft - seconds);
    if (state.timeLeft <= 0) {
      state.over = true;
      state.selected = [];
      state.hintPair = null;
      return true;
    }
    return false;
  }

  function reset() {
    state.rack = [];
    state.selected = [];
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.forged = 0;
    state.words = [];
    state.timeLeft = GAME_SECONDS;
    state.over = false;
    state.heat = 1;
    state.feedback = 'Pick two fragments. If they make a real word, the forge pays out!';
    state.feedbackKind = 'info';
    state.hintPair = null;
    state.usedCompounds = new Set();
    state.pending = [];
    topUp();
    ensurePlayable();
  }

  reset();

  return {
    state,
    select,
    hint,
    scrap,
    rerack,
    tick,
    reset,
    findValidPair,
    hasValidPair,
    pointsFor,
  };
}
