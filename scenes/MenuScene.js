/**
 * MenuScene.js
 * Main menu page featuring Title, per-difficulty High Score displays,
 * Difficulty buttons, and a Background Music toggle button (MUSIC: ON / MUSIC: OFF).
 */
class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    const { width, height } = this.cameras.main;

    // Static Background
    if (this.textures.exists('background')) {
      const bg = this.add.image(width / 2, height / 2, 'background');
      bg.setDisplaySize(width, height);
    }

    // Title
    this.add.text(width / 2, 85, 'FLAPPY KC', {
      font: '900 36px Arial',
      fill: '#ff2222',
      stroke: '#000000',
      strokeThickness: 6,
      shadow: { offsetX: 3, offsetY: 3, color: '#000', blur: 4, fill: true }
    }).setOrigin(0.5);

    // Difficulty Selection Title
    this.add.text(width / 2, 160, 'SELECT DIFFICULTY', {
      font: '18px Arial',
      fill: '#ffffff',
      stroke: '#000000',
      strokeThickness: 3
    }).setOrigin(0.5);

    // Each difficulty keeps its own high score (see SaveManager).
    const highScores = SaveManager.getAllHighScores();

    const buttonY = { easy: 225, normal: 300, hard: 375 };

    new UIButton(this, width / 2, buttonY.easy, 'easy', 'EASY', () => this.startGame('easy'));
    this.addBestScoreLabel(width / 2 + 118, buttonY.easy, highScores.easy);

    new UIButton(this, width / 2, buttonY.normal, 'normal', 'NORMAL', () => this.startGame('normal'));
    this.addBestScoreLabel(width / 2 + 118, buttonY.normal, highScores.normal);

    new UIButton(this, width / 2, buttonY.hard, 'hard', 'HARD', () => this.startGame('hard'));
    this.addBestScoreLabel(width / 2 + 118, buttonY.hard, highScores.hard);

    // BGM Management Setup
    this.initAudio();

    // Sound Toggle Button on Homepage
    const initialText = this.isMuted ? 'MUSIC: OFF' : 'MUSIC: ON';
    this.musicButton = new UIButton(this, width / 2, 460, 'pause', initialText, () => {
      this.toggleMusic();
    });
  }

  addBestScoreLabel(x, y, score) {
    this.add.text(x, y, `BEST\n${score}`, {
      font: 'bold 13px Arial',
      fill: '#ffcc00',
      stroke: '#000000',
      strokeThickness: 3,
      align: 'center'
    }).setOrigin(0.5);
  }

  // MenuScene.js -> initAudio()
initAudio() {
  this.isMuted = this.game.registry.get('isMuted') || false; //

  if (this.cache.audio.exists('bgm')) { //[cite: 18]
    if (!this.sound.get('bgm')) { //[cite: 18]
      this.bgm = this.sound.add('bgm', { loop: true, volume: 0.4 }); //[cite: 18]
    } else {
      this.bgm = this.sound.get('bgm'); //[cite: 18]
    }

    if (!this.isMuted && !this.bgm.isPlaying) { //[cite: 18]
      // Start music on first pointer down if browser blocks initial autoplay
      if (this.sound.locked) {
        this.sound.once('unlocked', () => {
          if (!this.isMuted && !this.bgm.isPlaying) this.bgm.play();
        });
      } else {
        this.bgm.play(); //[cite: 18]
      }
    }
  }
}

  toggleMusic() {
    this.isMuted = !this.isMuted;
    this.game.registry.set('isMuted', this.isMuted);

    if (this.bgm) {
      if (this.isMuted) {
        this.bgm.pause();
        if (this.musicButton && this.musicButton.label) {
          this.musicButton.label.setText('MUSIC: OFF');
        }
      } else {
        if (this.bgm.isPaused) {
          this.bgm.resume();
        } else if (!this.bgm.isPlaying) {
          this.bgm.play();
        }
        if (this.musicButton && this.musicButton.label) {
          this.musicButton.label.setText('MUSIC: ON');
        }
      }
    }
  }

  startGame(difficulty) {
    this.scene.start('GameScene', { difficulty: difficulty });
  }
}
