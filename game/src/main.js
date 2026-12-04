// Boot and the one loop: clicks and keys drive the forge, the clock ticks once a
// second, and the renderer repaints what is there. The game moves between three
// screens: title, play and game over.
//
// ?seed=N fixes the dealt fragments. ?shot=start|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { GAME_SECONDS } from './forge.js';
import { createForge } from './forge.js';
import { createRandom } from './random.js';
import { createAudio } from './audio.js';
import { createRenderer, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

const BEST_KEY = 'compound-forge-best';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const root = document.getElementById('root');
const forge = createForge(createRandom(seed));
const audio = createAudio();
const renderer = createRenderer(root);

let screen = SCREEN_TITLE;
let best = readBest();
let lastTick = 0;
let lastWholeSecond = GAME_SECONDS;

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function draw() {
  renderer.draw(screen, forge, best, audio.isMuted());
}

function startGame() {
  forge.reset();
  screen = SCREEN_PLAY;
  lastTick = performance.now();
  lastWholeSecond = GAME_SECONDS;
  draw();
}

function endGame() {
  screen = SCREEN_OVER;
  if (forge.state.score > best) {
    best = forge.state.score;
    saveBest(best);
  }
  audio.gong();
  draw();
}

function onForgeResult(result) {
  // A first pick (or an un-pick) returns no result, but the screen still has to
  // repaint: the picked tile and the anvil must show the choice at once.
  if (result) {
    if (result.ok) {
      audio.forge(result.word.length);
      if (forge.state.heat > 1 && forge.state.forged % 3 === 0) audio.heatUp();
    } else {
      audio.fizzle();
    }
  }
  draw();
}

root.addEventListener('click', (event) => {
  const target = event.target.closest('button');
  if (target === null) return;
  if (target.id === 'start-btn' || target.id === 'again-btn') {
    audio.click();
    startGame();
    return;
  }
  if (target.id === 'restart-btn') {
    audio.click();
    startGame();
    return;
  }
  if (target.id === 'hint-btn') {
    audio.click();
    forge.hint();
    draw();
    return;
  }
  if (target.id === 'scrap-btn') {
    const picked = forge.state.selected[0];
    if (picked !== undefined && forge.scrap(picked)) audio.click();
    draw();
    return;
  }
  if (target.id === 'rerack-btn') {
    audio.click();
    forge.rerack();
    draw();
    return;
  }
  const id = Number.parseInt(target.dataset.id ?? '', 10);
  if (Number.isInteger(id)) {
    audio.click();
    onForgeResult(forge.select(id));
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'm' || event.key === 'M') {
    audio.toggleMute();
    draw();
    return;
  }
  if (event.key === 'r' || event.key === 'R') {
    if (screen !== SCREEN_TITLE) startGame();
    return;
  }
  if (screen === SCREEN_TITLE && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    startGame();
    return;
  }
  if (screen === SCREEN_OVER && event.key === 'Enter') {
    startGame();
    return;
  }
  if (screen !== SCREEN_PLAY) return;
  if (event.key === 'h' || event.key === 'H') {
    forge.hint();
    draw();
    return;
  }
  if (event.key === 's' || event.key === 'S') {
    const picked = forge.state.selected[0];
    if (picked !== undefined) forge.scrap(picked);
    draw();
    return;
  }
  const digit = Number.parseInt(event.key, 10);
  if (digit >= 1 && digit <= 9) {
    const tile = forge.state.rack[digit - 1];
    if (tile) {
      audio.click();
      onForgeResult(forge.select(tile.id));
    }
    return;
  }
  if (event.key === '0') {
    const tile = forge.state.rack[9];
    if (tile) {
      audio.click();
      onForgeResult(forge.select(tile.id));
    }
  }
});

/** The clock: ticks once a second while playing, and ends the game at zero. */
function frame(now) {
  if (screen === SCREEN_PLAY && !forge.state.over) {
    const elapsed = (now - lastTick) / 1000;
    if (elapsed >= 1) {
      const whole = Math.floor(elapsed);
      lastTick = now;
      const ended = forge.tick(whole);
      const remaining = Math.ceil(forge.state.timeLeft);
      if (remaining <= 10 && remaining < lastWholeSecond) audio.tick();
      lastWholeSecond = remaining;
      if (ended) endGame();
      else draw();
    }
  }
  requestAnimationFrame(frame);
}

function runShot(name) {
  document.body.classList.add('shot');
  const scene = stageShot(name, forge);
  screen = scene.screen;
  if (screen === SCREEN_OVER && forge.state.score > best) best = forge.state.score;
  let painted = 0;
  function paint() {
    draw();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

if (shot !== null) runShot(shot);
else {
  draw();
  requestAnimationFrame(frame);
}
