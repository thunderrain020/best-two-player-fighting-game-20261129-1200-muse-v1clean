// Tiny event bus: combat events feed callouts, ledger, sound and training reads.
export function makeBus() { return { listeners: new Map() }; }
export function on(bus, type, fn) {
  if (!bus.listeners.has(type)) bus.listeners.set(type, []);
  bus.listeners.get(type).push(fn);
}
export function emit(bus, type, payload) {
  const list = bus.listeners.get(type);
  if (!list) return;
  for (const fn of list) fn(payload);
}
export function clearBus(bus) { bus.listeners.clear(); }
