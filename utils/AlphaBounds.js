/**
 * AlphaBounds.js
 *
 * Measures the actual solid (non-transparent) pixel region inside a loaded
 * texture and stores it, so collision bodies can be fitted to whatever
 * artwork is currently loaded -- automatically, with no hardcoded pixel
 * numbers tied to one specific PNG's dimensions.
 *
 * WHY THIS EXISTS: earlier versions of this game fitted the player/shotgun
 * hitboxes by hand-measuring one particular set of source images and
 * baking those exact pixel numbers into the code. The moment the artwork
 * was swapped for images of different size or padding, those baked-in
 * numbers no longer matched -- producing a hitbox far bigger (or smaller,
 * or offset) than the new art actually is. This class removes that whole
 * failure mode: it inspects the real pixels of the currently loaded
 * texture the moment the game boots, so the hitbox is always derived from
 * the actual image in use, not a number written down once and forgotten.
 */
class AlphaBounds {
  static bounds = {};

  /**
   * Scans texture `key` for its non-transparent pixel bounding box and
   * caches the result. Call once per texture, after the texture has
   * finished loading (e.g. from a scene's create()).
   * Returns { x, y, width, height, frameWidth, frameHeight } in raw,
   * unscaled texture pixels, or null if it couldn't be measured (in which
   * case callers should fall back to Phaser's default full-frame body).
   */
  static compute(scene, key, alphaThreshold = 10) {
    const texture = scene.textures.exists(key) ? scene.textures.get(key) : null;
    const source = texture ? texture.getSourceImage() : null;

    if (!source || !source.width || !source.height) {
      console.warn(`AlphaBounds: texture "${key}" not available, using full-frame body.`);
      return null;
    }

    const canvas = document.createElement('canvas');
    canvas.width = source.width;
    canvas.height = source.height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(source, 0, 0);

    let data;
    try {
      data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    } catch (err) {
      console.warn(`AlphaBounds: could not read pixels for "${key}", using full-frame body.`, err);
      return null;
    }

    let minX = canvas.width;
    let minY = canvas.height;
    let maxX = -1;
    let maxY = -1;

    for (let y = 0; y < canvas.height; y++) {
      const rowStart = y * canvas.width * 4;
      for (let x = 0; x < canvas.width; x++) {
        const alpha = data[rowStart + x * 4 + 3];
        if (alpha > alphaThreshold) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX < minX || maxY < minY) {
      console.warn(`AlphaBounds: texture "${key}" is fully transparent, using full-frame body.`);
      return null;
    }

    const result = {
      x: minX,
      y: minY,
      width: maxX - minX + 1,
      height: maxY - minY + 1,
      frameWidth: canvas.width,
      frameHeight: canvas.height
    };

    AlphaBounds.bounds[key] = result;
    return result;
  }

  /** Retrieve a previously computed bounding box, or null. */
  static get(key) {
    return AlphaBounds.bounds[key] || null;
  }
}
