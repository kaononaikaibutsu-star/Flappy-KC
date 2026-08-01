/**
 * Explosion.js
 * Encapsulates a burst emitter for muzzle flashes and explosions.
 */
class Explosion {
  constructor(scene) {
    this.scene = scene;
  }

  explode(x, y, count = 20) {
    if (!this.scene.textures.exists('explosion')) return;

    const emitter = this.scene.add.particles(x, y, 'explosion', {
      speed: { min: 120, max: 380 },
      angle: { min: 0, max: 360 },
      scale: { start: 1.4, end: 0 },
      blendMode: 'ADD',
      lifespan: 400,
      quantity: count,
      emitting: false
    });

    emitter.explode(count, x, y);

    this.scene.time.delayedCall(450, () => {
      emitter.destroy();
    });
  }
}
