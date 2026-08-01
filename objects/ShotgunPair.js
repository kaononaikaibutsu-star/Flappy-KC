/**
 * ShotgunPair.js
 *
 * COLLISION MODEL:
 * No separate invisible rectangle floats near the shotguns. Each shotgun
 * sprite's own Arcade Physics body IS the collision shape, fitted directly
 * to whatever solid (non-transparent) pixels currently exist in
 * shotgun.png -- measured automatically at boot by AlphaBounds, not
 * hardcoded to one specific image's dimensions. Swap the artwork for a
 * different image of a different size/aspect and the hitbox re-measures
 * itself to match; nothing here needs to change by hand.
 *
 * body.setSize()/setOffset() are fed the measured bounds in *raw, unscaled
 * texture pixels*, once, in the constructor. Phaser multiplies a body's
 * stored size/offset by the sprite's current scaleX/scaleY automatically,
 * every frame -- so as the gun is stretched to different lengths on every
 * spawn() via setDisplaySize(), the body's on-screen size stretches right
 * along with it, with no need to ever touch body.setSize() again.
 *
 * The one wrinkle: Arcade Physics bodies do NOT auto-adjust for a sprite's
 * setFlipY()/setFlipX(). The top shotgun is flipped vertically so its
 * barrel points down, which mirrors the artwork's padding too -- whatever
 * padding sits below the solid pixels in the un-flipped image is now
 * visually at the top. So the top shotgun's offset is derived from the
 * measured bottom padding (frameHeight - (y + height)), and the bottom
 * shotgun's offset uses the measured top padding (y) directly. Get this
 * backwards and the hitbox drifts off the visible barrel on the flipped
 * gun -- get it right (as below) and both bodies sit exactly on the art
 * in both orientations, regardless of what the source image looks like.
 */
class ShotgunPair {
  constructor(scene, config = {}) {
    this.scene = scene;
    this.speed = config.speed || -180;
    this.gapSize = config.gapSize || 240;
    this.hasPassed = false;
    this.activated = false;
    this.active = true;

    const screenHeight = scene.scale.height;
    const bounds = AlphaBounds.get('shotgun');

    // --- TOP SHOTGUN ---
    this.topShotgun = scene.physics.add.sprite(0, 0, 'shotgun');
    this.topShotgun.setOrigin(0.5, 0); // Origin at top stock (Y = 0)
    this.topShotgun.setFlipY(true);    // Barrel pointing DOWN
    this.topShotgun.body.allowGravity = false;
    this.topShotgun.body.setImmovable(true);

    // --- BOTTOM SHOTGUN ---
    this.bottomShotgun = scene.physics.add.sprite(0, screenHeight, 'shotgun');
    this.bottomShotgun.setOrigin(0.5, 1); // Origin at bottom stock (Y = screenHeight)
    this.bottomShotgun.setFlipY(false);   // Barrel pointing UP
    this.bottomShotgun.body.allowGravity = false;
    this.bottomShotgun.body.setImmovable(true);

    if (bounds) {
      const bottomPad = bounds.frameHeight - (bounds.y + bounds.height);

      // Flipped vertically -> use the bottom padding as the top offset.
      this.topShotgun.body.setSize(bounds.width, bounds.height, false);
      this.topShotgun.body.setOffset(bounds.x, bottomPad);

      this.bottomShotgun.body.setSize(bounds.width, bounds.height, false);
      this.bottomShotgun.body.setOffset(bounds.x, bounds.y);
    }
    // If bounds couldn't be measured, each sprite keeps Phaser's default
    // full-frame body as a safe fallback.

    this.bloodEffect = new Blood(scene);
    this.explosionEffect = new Explosion(scene);

    this.spawn(-200, 300, this.gapSize, this.speed);
  }

  spawn(x, gapCenterY, gapSize, speed) {
    this.speed = speed !== undefined ? speed : this.speed;
    this.gapSize = gapSize !== undefined ? gapSize : this.gapSize;
    this.hasPassed = false;
    this.activated = false;
    this.active = true;

    const screenHeight = this.scene.scale.height;
    const halfGap = this.gapSize / 2;
    const shotgunWidth = 140; // Thick, visible width

    // Calculate barrel tips (these ARE the gap edges)
    const topBarrelTipY = gapCenterY - halfGap;
    const bottomBarrelTipY = gapCenterY + halfGap;

    // Bottom shotgun stretches from bottom of screen (screenHeight) UP to bottomBarrelTipY
    const bottomHeight = screenHeight - bottomBarrelTipY;

    // --- TOP SHOTGUN --- (its own body IS the collider, sized/offset once
    // in the constructor -- setDisplaySize below rescales body and visual
    // together automatically, so no per-spawn body math is needed here.)
    this.topShotgun.setPosition(x, 0);
    this.topShotgun.setDisplaySize(shotgunWidth, Math.max(topBarrelTipY, 1));
    this.topShotgun.setVelocityX(this.speed);
    this.topShotgun.setRotation(0);
    this.topShotgun.setAlpha(1);
    this.topShotgun.setActive(true).setVisible(true);

    // --- BOTTOM SHOTGUN ---
    this.bottomShotgun.setPosition(x, screenHeight);
    this.bottomShotgun.setDisplaySize(shotgunWidth, Math.max(bottomHeight, 1));
    this.bottomShotgun.setVelocityX(this.speed);
    this.bottomShotgun.setRotation(0);
    this.bottomShotgun.setAlpha(1);
    this.bottomShotgun.setActive(true).setVisible(true);
  }

  update() {
    if (!this.active) return;

    if (this.topShotgun.x < -140) {
      this.despawn();
    }
  }

  despawn() {
    this.active = false;
    this.topShotgun.setActive(false).setVisible(false);
    this.bottomShotgun.setActive(false).setVisible(false);
    this.topShotgun.setVelocityX(0);
    this.bottomShotgun.setVelocityX(0);
  }

  stop() {
    if (this.topShotgun.body) this.topShotgun.body.setVelocityX(0);
    if (this.bottomShotgun.body) this.bottomShotgun.body.setVelocityX(0);
  }

  checkPassed(playerX) {
    if (!this.hasPassed && this.topShotgun.x < playerX - 50) {
      this.hasPassed = true;

      this.scene.tweens.add({
        targets: [this.topShotgun, this.bottomShotgun],
        alpha: 0,
        duration: 200,
        onComplete: () => {
          this.despawn();
        }
      });
      return true;
    }
    return false;
  }

  executePlayer(player, touchedTop, onComplete) {
    if (this.activated) return;
    this.activated = true;

    this.stop();

    const playerX = player.x;
    const playerY = player.y;

    // Touched Top -> Bottom Shotgun shoots
    // Touched Bottom -> Top Shotgun shoots
    const shooter = touchedTop ? this.bottomShotgun : this.topShotgun;

    // Vector rotation aiming directly at the player
    const rawAngle = Phaser.Math.Angle.Between(shooter.x, shooter.y, playerX, playerY);

    const targetRotation = touchedTop
      ? rawAngle + Math.PI / 2  // Bottom shotgun aiming up toward player
      : rawAngle - Math.PI / 2; // Top shotgun aiming down toward player

    // Step 1: Aiming Lock-On
    this.scene.tweens.add({
      targets: shooter,
      rotation: targetRotation,
      duration: 600,
      ease: 'Power2',
      onComplete: () => {
        // The barrel tip is simply the edge of the shotgun sprite closest
        // to the gap:
        //  - bottom shotgun's tip is its TOP edge
        //  - top shotgun's tip is its BOTTOM edge
        const barrelTipY = touchedTop
          ? shooter.getTopCenter().y
          : shooter.getBottomCenter().y;

        // Step 2: Muzzle Blast & Death Trigger
        this.triggerMuzzleFireBurst(shooter.x, barrelTipY);
        this.explosionEffect.explode(shooter.x, barrelTipY, 40);

        player.setVisible(false);

        this.bloodEffect.explode(playerX, playerY, 110);
        this.createBloodSplatterPattern(playerX, playerY);

        // Fire Bullet Pellets
        const pelletCount = 7;
        const spread = 0.35;

        for (let i = 0; i < pelletCount; i++) {
          const offset = Phaser.Math.FloatBetween(-spread, spread);
          const pelletAngle = rawAngle + offset;

          const bullet = new Bullet(this.scene, shooter.x, barrelTipY);
          bullet.fire(shooter.x, barrelTipY, pelletAngle, Phaser.Math.Between(700, 900));
        }

        this.scene.cameras.main.shake(450, 0.04);
        this.scene.cameras.main.flash(250, 255, 0, 0);

        // Step 3: Transition to Game Over
        this.scene.time.delayedCall(2500, () => {
          if (onComplete) onComplete();
        });
      }
    });
  }

  triggerMuzzleFireBurst(x, y) {
    const fire = this.scene.add.circle(x, y, 36, 0xffaa00);
    const core = this.scene.add.circle(x, y, 20, 0xffffff);

    this.scene.tweens.add({
      targets: [fire, core],
      scale: 2.2,
      alpha: 0,
      duration: 220,
      onComplete: () => {
        fire.destroy();
        core.destroy();
      }
    });
  }

  createBloodSplatterPattern(x, y) {
    for (let i = 0; i < 18; i++) {
      const offsetX = Phaser.Math.Between(-45, 45);
      const offsetY = Phaser.Math.Between(-45, 45);
      const radius = Phaser.Math.Between(5, 14);

      const splatter = this.scene.add.circle(x + offsetX, y + offsetY, radius, 0x990000);
      splatter.setAlpha(0.9);

      this.scene.tweens.add({
        targets: splatter,
        scaleY: 1.5,
        alpha: 0.3,
        duration: 3000,
        ease: 'Power1'
      });
    }
  }
}
