/**
 * DifficultyManager.js
 * Handles gap sizes, scrolling speed, and jump physics for Easy, Normal, and Hard modes.
 */
class DifficultyManager {
  static SETTINGS = {
    easy: {
      gravity: 750,
      flapForce: -310,
      pipeSpeed: -150,
      spawnInterval: 1900,
      gapSize: 175
    },
    normal: {
      gravity: 900,
      flapForce: -330,
      pipeSpeed: -180,
      spawnInterval: 1600,
      gapSize: 150
    },
    hard: {
      gravity: 1100,
      flapForce: -360,
      pipeSpeed: -220,
      spawnInterval: 1300,
      gapSize: 130
    }
  };

  static getSettings(level = 'normal') {
    return DifficultyManager.SETTINGS[level] || DifficultyManager.SETTINGS.normal;
  }
}
