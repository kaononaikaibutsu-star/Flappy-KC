/**
 * Blood.js
 * Encapsulates a blood particle emitter burst triggered on player damage/death.
 */
class Blood {
  constructor(scene) {
    this.scene = scene;
  }

  explode(x, y, count = 25) {
    if (!this.scene.textures.exists('bloodParticle')) return;

    const emitter = this.scene.add.particles(x, y, 'bloodParticle', {
      speed: { min: 60, max: 280 },
      angle: { min: 0, max: 360 },
      scale: { start: 1.2, end: 0 },
      lifespan: 550,
      gravityY: 450,
      quantity: count,
      emitting: false
    });

    emitter.explode(count, x, y);

    this.scene.time.delayedCall(650, () => {
      emitter.destroy();
    });
  }
}
