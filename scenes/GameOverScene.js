/**
 * GameOverScene.js
 * Displays post-game stats (Current Score, High Score for THIS difficulty)
 * along with RESTART and HOME navigation buttons.
 */
class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOverScene');
  }

  init(data) {
    this.finalScore = data.score || 0;
    this.highScore = data.highScore || 0;
    this.parentDifficulty = data.difficulty || 'normal';
  }

  create() {
    const { width, height } = this.cameras.main;

    // Dark semi-transparent overlay
    this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.85);

    // Title
    this.add.text(width / 2, 120, 'GAME OVER', {
      font: '900 42px Arial',
      fill: '#ff2222',
      stroke: '#000000',
      strokeThickness: 6,
      shadow: { offsetX: 3, offsetY: 3, color: '#000', blur: 4, fill: true }
    }).setOrigin(0.5);

    // Current Score Display
    this.add.text(width / 2, 210, `SCORE: ${this.finalScore}`, {
      font: 'bold 28px Arial',
      fill: '#ffffff',
      stroke: '#000000',
      strokeThickness: 4
    }).setOrigin(0.5);

    // High Score Display (specific to the difficulty just played)
    this.add.text(width / 2, 260, `${this.parentDifficulty.toUpperCase()} HIGH SCORE: ${this.highScore}`, {
      font: 'bold 22px Arial',
      fill: '#ffcc00',
      stroke: '#000000',
      strokeThickness: 4
    }).setOrigin(0.5);

    // RESTART Button -> Direct back into GameScene
    new UIButton(this, width / 2, 350, 'restart', 'RESTART', () => {
      this.scene.start('GameScene', { difficulty: this.parentDifficulty });
    });

    // HOMEPAGE Button -> Returns to MenuScene
    new UIButton(this, width / 2, 430, 'home', 'HOMEPAGE', () => {
      this.scene.start('MenuScene');
    });
  }
}
