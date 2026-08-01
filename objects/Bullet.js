/**
 * Bullet.js
 * Scaled up pellets (14x14 px) to match the larger player and shotgun scale.
 */
class Bullet extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'bullet');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    // Resized to match 2X player scale naturally
    this.setDisplaySize(14, 14);
    this.body.allowGravity = false;
  }

  fire(x, y, angle, speed = 650) {
    this.setPosition(x, y);
    this.setActive(true);
    this.setVisible(true);

    this.setRotation(angle);
    this.scene.physics.velocityFromRotation(angle, speed, this.body.velocity);

    this.scene.time.delayedCall(1200, () => {
      if (this.active) {
        this.destroy();
      }
    });
  }
}
