/**
 * PauseScene.js
 * Overlay scene displayed when the game is paused.
 * Properly terminates audio when returning to HOMEPAGE.
 */
class PauseScene extends Phaser.Scene {
  constructor() {
    super('PauseScene');
  }

  init(data) {
    this.parentDifficulty = data.difficulty || 'normal';
  }

  create() {
    const { width, height } = this.cameras.main;

    this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7);

    this.add.text(width / 2, 180, 'GAME PAUSED', {
      font: '900 32px Arial',
      fill: '#ffffff',
      stroke: '#000000',
      strokeThickness: 5
    }).setOrigin(0.5);

    new UIButton(this, width / 2, 280, 'easy', 'RESUME', () => {
      this.scene.stop('PauseScene');
      this.scene.resume('GameScene');
    });

    new UIButton(this, width / 2, 360, 'restart', 'RESTART', () => {
      this.scene.stop('PauseScene');
      this.scene.start('GameScene', { difficulty: this.parentDifficulty });
    });

    new UIButton(this, width / 2, 440, 'home', 'HOMEPAGE', () => {
      this.sound.stopAll(); // Instantly cut audio on exit
      this.scene.stop('PauseScene');
      this.scene.stop('GameScene');
      this.scene.start('MenuScene');
    });

    this.input.keyboard.once('keydown-P', () => {
      this.scene.stop('PauseScene');
      this.scene.resume('GameScene');
    });
  }
}
