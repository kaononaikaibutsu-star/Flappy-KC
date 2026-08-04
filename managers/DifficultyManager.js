/**
 * DifficultyManager.js
 * Handles gap sizes, scrolling speed, and jump physics for Easy, Normal, and Hard modes.
 */
class DifficultyManager {
  static SETTINGS = {
    easy: {
      gravity: 650,
      flapForce: -300,
      pipeSpeed: -120,
      spawnInterval: 2200,
      gapSize: 210
    },
    normal: {
      gravity: 780,
      flapForce: -320,
      pipeSpeed: -150,
      spawnInterval: 1900,
      gapSize: 180
    },
    hard: {
      gravity: 950,
      flapForce: -345,
      pipeSpeed: -185,
      spawnInterval: 1600,
      gapSize: 155
    }
  };

  static getSettings(level = 'normal') {
    return DifficultyManager.SETTINGS[level] || DifficultyManager.SETTINGS.normal;
  }
}
