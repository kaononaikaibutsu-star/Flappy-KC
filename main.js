/**
 * main.js
 * Bootstraps the Phaser Game configuration and registers scenes.
 */

const config = {
  type: Phaser.AUTO,
  width: 480,
  height: 640,
  parent: 'game-container',
  
  // ADD THIS SCALE CONFIGURATION
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },

  pixelArt: true,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [
    BootScene,
    MenuScene,
    GameScene,
    PauseScene,
    GameOverScene
  ]
};
  scene: [
    BootScene,
    MenuScene,
    GameScene,
    PauseScene,
    GameOverScene
  ]
};

window.addEventListener('load', () => {
  new Phaser.Game(config);
});
