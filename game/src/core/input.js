// Keyboard input: two players, edge-triggered presses, held state, mouse click.
export const P1_KEYS = {
  left: 'KeyA', right: 'KeyD', up: 'KeyW', down: 'KeyS',
  jab: 'KeyF', heavy: 'KeyG', special: 'KeyH', antiAir: 'KeyT', super: 'KeyR', throw: 'KeyE',
};
export const P2_KEYS = {
  left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown',
  jab: 'KeyJ', heavy: 'KeyK', special: 'KeyL', antiAir: 'KeyU', super: 'KeyO', throw: 'KeyI',
};
export function makeInput() {
  return { held: new Set(), pressed: new Set(), mouse: { x: 0, y: 0, clicked: false }, anyKey: false };
}
export function bindInput(input, canvas) {
  window.addEventListener('keydown', (e) => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) e.preventDefault();
    if (!e.repeat) { input.pressed.add(e.code); input.anyKey = true; }
    input.held.add(e.code);
  });
  window.addEventListener('keyup', (e) => input.held.delete(e.code));
  canvas.addEventListener('mousedown', (e) => {
    const r = canvas.getBoundingClientRect();
    input.mouse.x = ((e.clientX - r.left) / r.width) * 1280;
    input.mouse.y = ((e.clientY - r.top) / r.height) * 720;
    input.mouse.clicked = true; input.anyKey = true;
  });
}
export function endFrameInput(input) { input.pressed.clear(); input.mouse.clicked = false; input.anyKey = false; }
export function held(input, code) { return input.held.has(code); }
export function pressed(input, code) { return input.pressed.has(code); }
