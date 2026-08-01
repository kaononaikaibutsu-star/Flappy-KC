/**
 * GameScene.js
 * Core gameplay director. Ensures spawning coordinates read exact dynamic
 * screen dimensions, and checks collisions directly between the player's
 * own physics body and each shotgun sprite's own physics body -- both are
 * fitted tightly to their solid artwork (see Player.js / ShotgunPair.js),
 * so a hit only registers when the visible player art actually touches
 * the visible shotgun art. No separate invisible circle or rectangle is
 * involved anywhere in this check.
 */
class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  init(data) {
    this.difficultyKey = data.difficulty || 'normal';
    this.difficulty = DifficultyManager.getSettings(this.difficultyKey);
    this.isGameOver = false;
  }

  create() {
    const { width, height } = this.scale;

    if (this.textures.exists('background')) {
      this.bg = this.add.image(width / 2, height / 2, 'background');
      this.bg.setDisplaySize(width, height);
      if (this.bg.postFX) {
        this.bg.postFX.addBlur(1, 2, 2, 0.7);
      } else {
        this.bg.setAlpha(0.85);
      }
    }

    this.scoreManager = new ScoreManager(this.difficultyKey);

    this.scoreText = this.add.text(width / 2, 60, '0', {
      font: '900 48px Arial',
      fill: '#ffffff',
      stroke: '#000000',
      strokeThickness: 6,
      shadow: { offsetX: 2, offsetY: 2, color: '#000', blur: 3, fill: true }
    }).setOrigin(0.5).setDepth(10);

    new UIButton(this, width - 60, 40, 'pause', 'PAUSE', () => {
      this.pauseGame();
    }).setScale(0.6).setDepth(10);

    this.player = new Player(this, 100, height / 2);
    this.player.body.setGravityY(this.difficulty.gravity);
    this.player.setFlapForce(this.difficulty.flapForce);

    this.shotgunPairs = [];
    this.spawnTimer = this.time.addEvent({
      delay: this.difficulty.spawnInterval,
      callback: this.spawnShotgunPair,
      callbackScope: this,
      loop: true
    });

    this.input.on('pointerdown', this.handleFlap, this);
    this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.pKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.P);

    this.spawnShotgunPair();
  }

  update() {
    if (this.isGameOver) return;

    if (Phaser.Input.Keyboard.JustDown(this.pKey)) {
      this.pauseGame();
      return;
    }

    if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
      this.handleFlap();
    }

    this.player.update();

    const { height } = this.scale;

    // Screen Boundary Deaths
    if (this.player.y > height - 15 || this.player.y < -15) {
      this.handlePlayerDeath(null, false);
      return;
    }

    // Shotgun Overlap Check -- the player sprite's own body against each
    // shotgun sprite's own body, both fitted to their solid artwork.
    // Flying through the open gap (even close to the barrel tip) is safe.
    this.shotgunPairs.forEach((pair) => {
      if (!pair.active) return;

      pair.update();

      if (pair.checkPassed(this.player.x)) {
        const currentScore = this.scoreManager.addPoint(1);
        this.scoreText.setText(currentScore.toString());
      }

      const hitTop = this.physics.overlap(this.player, pair.topShotgun);
      const hitBottom = this.physics.overlap(this.player, pair.bottomShotgun);

      if (hitTop) {
        this.handlePlayerDeath(pair, true);  // Touched upper shotgun
      } else if (hitBottom) {
        this.handlePlayerDeath(pair, false); // Touched lower shotgun
      }
    });
  }

  handleFlap(pointer) {
    if (this.isGameOver) return;

    if (pointer && pointer.x > this.scale.width - 120 && pointer.y < 70) {
      return;
    }

    this.player.flap();
  }

  pauseGame() {
    if (this.isGameOver) return;
    this.scene.pause('GameScene');
    this.scene.launch('PauseScene', { difficulty: this.difficultyKey });
  }

  spawnShotgunPair() {
    if (this.isGameOver) return;

    const { width, height } = this.scale;
    const minGapY = 180;
    const maxGapY = height - 180;
    const randomGapY = Phaser.Math.Between(minGapY, maxGapY);

    let pair = this.shotgunPairs.find((p) => !p.active);
    if (!pair) {
      pair = new ShotgunPair(this, {
        speed: this.difficulty.pipeSpeed,
        gapSize: this.difficulty.gapSize
      });
      this.shotgunPairs.push(pair);
    }

    pair.spawn(width + 80, randomGapY, this.difficulty.gapSize, this.difficulty.pipeSpeed);
  }

  handlePlayerDeath(collidedPair = null, touchedTop = false) {
    if (this.isGameOver) return;
    this.isGameOver = true;

    this.scoreManager.saveIfHighScore();

    if (this.spawnTimer) this.spawnTimer.remove();
    this.player.die();

    this.shotgunPairs.forEach((pair) => pair.stop());

    const transitionToGameOver = () => {
      this.scene.start('GameOverScene', {
        score: this.scoreManager.getScore(),
        highScore: this.scoreManager.getHighScore(),
        difficulty: this.difficultyKey
      });
    };

    if (collidedPair) {
      collidedPair.executePlayer(this.player, touchedTop, () => {
        transitionToGameOver();
      });
    } else {
      this.cameras.main.flash(250, 255, 0, 0);
      this.time.delayedCall(1500, transitionToGameOver);
    }
  }
}
