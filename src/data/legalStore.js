// Tiny store so the footer links can open the legal modal without re-rendering the page.
let current = null;
const listeners = new Set();

export const openLegal = (type) => { current = type; listeners.forEach((l) => l()); };
export const closeLegal = () => { current = null; listeners.forEach((l) => l()); };
export const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
export const getSnapshot = () => current;
