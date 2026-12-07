// Main Entry Point
import { Game } from './core/Game.js';

function initGame() {
  if (window.__INFINITY_GAME__) return;
  try {
    const game = new Game();
    window.__INFINITY_GAME__ = game;
    console.log('INFINITY: Fall of the Eternals v2.0 initialized successfully.');
  } catch (err) {
    console.error('Failed to initialize Infinity game:', err);
  }
}

// Ensure execution whether DOM is already parsed or still loading
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGame);
} else {
  initGame();
}
