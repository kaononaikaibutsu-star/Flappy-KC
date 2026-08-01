/**
 * BootScene.js
 * Preloads existing assets (including shotgun.png & bullet.png),
 * generates fallback UI/particle graphics in memory, shows progress, and moves to MenuScene.
 */
class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  // BootScene.js -> preload()
preload() {
  this.createLoadingUI(); //

  // Add crossOrigin before loading images
  this.load.crossOrigin = 'anonymous'; 

  // Image assets
  this.load.image('background', 'assets/images/background.png'); //
  this.load.image('player', 'assets/images/player.png'); //
  this.load.image('shotgun', 'assets/images/shotgun.png'); //[cite: 15]
  this.load.image('bullet', 'assets/images/bullet.png'); //[cite: 15]

  // Audio assets
  this.load.audio('bgm', 'assets/audio/bgm.mp3'); //[cite: 15]
}

  create() {
    this.generateProceduralTextures();

    // Measure the real solid-pixel region of the player and shotgun art
    // NOW, from whatever images actually loaded -- this is what lets
    // Player.js / ShotgunPair.js fit their collision bodies to the exact
    // artwork in use, instead of relying on hardcoded numbers that break
    // the moment the art is swapped for a different image.
    AlphaBounds.compute(this, 'player');
    AlphaBounds.compute(this, 'shotgun');

    this.scene.start('MenuScene');
  }

  createLoadingUI() {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    const progressBar = this.add.graphics();
    const progressBox = this.add.graphics();
    progressBox.fillStyle(0x222222, 0.8);
    progressBox.fillRect(width / 2 - 160, height / 2 - 25, 320, 50);

    const loadingText = this.make.text({
      x: width / 2,
      y: height / 2 - 50,
      text: 'Loading Assets...',
      style: { font: '20px sans-serif', fill: '#ffffff' }
    }).setOrigin(0.5);

    this.load.on('progress', (value) => {
      progressBar.clear();
      progressBar.fillStyle(0xffffff, 1);
      progressBar.fillRect(width / 2 - 150, height / 2 - 15, 300 * value, 30);
    });

    this.load.on('complete', () => {
      progressBar.destroy();
      progressBox.destroy();
      loadingText.destroy();
    });
  }

  generateProceduralTextures() {
    const g = this.make.graphics({ x: 0, y: 0, add: false });

    // Blood particle generator
    if (!this.textures.exists('bloodParticle')) {
      g.clear();
      g.fillStyle(0xcc0000, 1);
      g.fillCircle(4, 4, 4);
      g.generateTexture('bloodParticle', 8, 8);
    }

    // Explosion muzzle flash particle generator
    if (!this.textures.exists('explosion')) {
      g.clear();
      g.fillStyle(0xff6600, 1);
      g.fillCircle(8, 8, 8);
      g.generateTexture('explosion', 16, 16);
    }

    // Dynamic UI Button texture generator
    const createButtonTexture = (key, label, color) => {
      if (!this.textures.exists(key)) {
        g.clear();
        g.fillStyle(color, 1);
        g.fillRoundedRect(0, 0, 180, 50, 10);
        g.lineStyle(3, 0xffffff, 0.8);
        g.strokeRoundedRect(0, 0, 180, 50, 10);
        g.generateTexture(key, 180, 50);
      }
    };

    createButtonTexture('easy', 'EASY', 0x2ecc71);
    createButtonTexture('normal', 'NORMAL', 0xf39c12);
    createButtonTexture('hard', 'HARD', 0xe74c3c);
    createButtonTexture('pause', 'PAUSE', 0x34495e);
    createButtonTexture('restart', 'RESTART', 0x2980b9);
    createButtonTexture('home', 'HOME', 0x8e44ad);

    g.destroy();
  }
}
