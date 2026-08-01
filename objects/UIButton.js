/**
 * UIButton.js
 * Standardized button object supporting text labels or custom textures.
 */
class UIButton extends Phaser.GameObjects.Container {
  constructor(scene, x, y, textureKey, labelText, onClick) {
    super(scene, x, y);

    this.bg = scene.add.image(0, 0, textureKey).setInteractive({ useHandCursor: true });
    this.add(this.bg);

    if (labelText) {
      this.label = scene.add.text(0, 0, labelText, {
        font: 'bold 20px Arial',
        fill: '#ffffff',
        stroke: '#000000',
        strokeThickness: 3
      }).setOrigin(0.5);
      this.add(this.label);
    }

    this.bg.on('pointerover', () => this.setScale(1.05));
    this.bg.on('pointerout', () => this.setScale(1.0));
    this.bg.on('pointerdown', () => this.setScale(0.95));
    this.bg.on('pointerup', () => {
      this.setScale(1.0);
      if (onClick) onClick();
    });

    scene.add.existing(this);
  }
}
