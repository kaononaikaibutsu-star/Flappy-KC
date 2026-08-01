/**
 * Player.js
 * Displayed at 1.75X size (140x140 px on screen). Falls, flaps, and tilts.
 *
 * COLLISION MODEL:
 * No separate invisible circle or rectangle floats around the player. The
 * player's own Arcade Physics body IS the collision shape, and it is
 * fitted directly to whatever solid (non-transparent) pixels currently
 * exist in player.png -- measured automatically at boot by AlphaBounds,
 * not hardcoded to one specific image's dimensions. Swap the artwork for
 * a different image of a different size and the hitbox re-measures itself
 * to match it; nothing here needs to change by hand.
 *
 * body.setSize()/setOffset() are fed the measured bounds in *raw, unscaled
 * texture pixels*. Phaser multiplies a body's stored size/offset by the
 * sprite's current scaleX/scaleY automatically, every frame -- so even
 * though setDisplaySize(140, 140) below can produce a non-square scale
 * (e.g. a wide, short source image), the body tracks the visible sprite
 * exactly. A rectangle body handles unequal X/Y scale correctly, which is
 * why a rectangle -- not a circle -- is used here.
 */
class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'player');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    // 1.75X Player Size (140x140) -- purely visual.
    this.setDisplaySize(140, 140);
    this.setOrigin(0.5, 0.5);
    this.setCollideWorldBounds(false);

    // --- COLLISION BODY: fitted to the sprite's actual solid artwork ---
    const bounds = AlphaBounds.get('player');
    if (bounds) {
      this.body.setSize(bounds.width, bounds.height, false);
      this.body.setOffset(bounds.x, bounds.y);
    }
    // If bounds couldn't be measured, Phaser's default full-frame body
    // (already set up by physics.add.existing above) is used as a
    // safe fallback.

    this.isDead = false;
    this.flapForce = -370;
  }

  flap() {
    if (this.isDead) return;
    this.setVelocityY(this.flapForce);
  }

  setFlapForce(force) {
    this.flapForce = force;
  }

  update() {
    if (this.isDead) return;

    if (this.body.velocity.y < 0) {
      this.setAngle(Phaser.Math.Clamp(this.angle - 6, -25, 0));
    } else if (this.body.velocity.y > 0) {
      this.setAngle(Phaser.Math.Clamp(this.angle + 4, -25, 70));
    }
  }

  die() {
    if (this.isDead) return;
    this.isDead = true;
    this.setVelocity(0, 0);
    this.body.setAllowGravity(false);
    this.setTint(0xff3333);
  }

  resetPlayer(x, y) {
    this.isDead = false;
    this.clearTint();
    this.setPosition(x, y);
    this.setVelocity(0, 0);
    this.setAngle(0);
    this.body.setAllowGravity(true);
  }
}
