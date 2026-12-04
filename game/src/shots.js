// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward from a fresh forge — the autopilot fuses the first valid pair it finds —
// so every frame is what a real game looks like, and the same seed always gives
// the same frame. The play scene stops mid-game with a fresh success on screen;
// the end scene plays until the bell rings.
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/**
 * Set `forge` to the named scene (start, play or end; any other name is start)
 * and return the screen to draw over it.
 */
export function stageShot(name, forge) {
  forge.reset();
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE };
  }
  // The autopilot: fuse valid pairs until the scene is ready, ticking the clock
  // a little between forges so the play scene lands mid-game.
  const targetForges = name === 'end' ? 40 : 5;
  let forged = 0;
  let guard = 0;
  while (forged < targetForges && guard < 400) {
    guard += 1;
    const pair = forge.findValidPair();
    if (pair === null) {
      forge.rerack();
      continue;
    }
    const before = forge.state.forged;
    forge.select(pair.ids[0]);
    forge.select(pair.ids[1]);
    if (forge.state.forged > before) {
      forged += 1;
      forge.tick(4);
    } else {
      forge.rerack();
    }
    if (forge.state.over) break;
  }
  if (name === 'end') {
    // Run the clock out for the end screen.
    forge.tick(forge.state.timeLeft);
    return { screen: SCREEN_OVER };
  }
  // One more fuse for the play shot, leaving its success message and a picked
  // fragment visible — the frame a player actually sees mid-round.
  const pair = forge.findValidPair();
  if (pair !== null) {
    forge.select(pair.ids[0]);
    forge.select(pair.ids[1]);
    forge.tick(2);
    const next = forge.findValidPair();
    if (next !== null) forge.select(next.ids[0]);
  }
  return { screen: SCREEN_PLAY };
}
