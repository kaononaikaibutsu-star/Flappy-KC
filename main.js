/**
 * main.js
 * Bootstraps the Phaser Game configuration and registers scenes.
 */

const config = {
  type: Phaser.AUTO,
  width: 480,
  height: 640,
  parent: 'game-container',
  pixelArt: true,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      // Set this to true temporarily if you ever need to visually debug
      // hitboxes again -- it draws green outlines over every physics body.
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

window.addEventListener('load', () => {
  new Phaser.Game(config);
});
