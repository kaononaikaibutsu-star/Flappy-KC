const CACHE_NAME = 'phaser-game-v1';

// Add ALL your game files here
const CACHE_NAME = 'flappy-kc-v1';

// Match the actual scripts and assets in your project
const CACHE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './manifest.json',
  './main.js',
  './managers/SaveManager.js',
  './managers/ScoreManager.js',
  './managers/DifficultyManager.js',
  './utils/AlphaBounds.js',
  './objects/UIButton.js',
  './objects/Player.js',
  './objects/ShotgunPair.js',
  './objects/Bullet.js',
  './objects/Explosion.js',
  './objects/Blood.js',
  './scenes/BootScene.js',
  './scenes/MenuScene.js',
  './scenes/GameScene.js',
  './scenes/PauseScene.js',
  './scenes/GameOverScene.js'
];

// Install Event: Caches all essential assets
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CACHE_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activate Event: Cleans up old caches if updated
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Serves assets directly from cache first
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});