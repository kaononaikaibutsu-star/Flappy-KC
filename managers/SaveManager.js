/**
 * SaveManager.js
 * Handles reading and writing high scores to LocalStorage.
 *
 * UPDATED: the game now has 3 difficulty tabs (Easy / Normal / Hard), each
 * with its own high score. Scores are stored together as a single JSON
 * object under one key instead of one flat number, e.g.
 *   { "easy": 12, "normal": 7, "hard": 3 }
 *
 * A legacy save from the old single-score version (if present) is migrated
 * into the "normal" slot the first time this loads, so returning players
 * don't lose their existing high score.
 */
class SaveManager {
  static KEY_HIGH_SCORES = 'flappy_kc_highscores';
  static LEGACY_KEY_HIGH_SCORE = 'flappy_shotgun_highscore';
  static DIFFICULTIES = ['easy', 'normal', 'hard'];

  static getAllHighScores() {
    try {
      const raw = localStorage.getItem(SaveManager.KEY_HIGH_SCORES);
      let parsed = raw ? JSON.parse(raw) : null;

      if (!parsed) {
        // Attempt one-time migration from the old single-score save.
        const legacy = localStorage.getItem(SaveManager.LEGACY_KEY_HIGH_SCORE);
        const legacyScore = legacy ? parseInt(legacy, 10) : 0;
        parsed = { normal: legacyScore || 0 };
      }

      const result = {};
      SaveManager.DIFFICULTIES.forEach((key) => {
        const value = parsed[key];
        result[key] = Number.isFinite(value) ? value : 0;
      });
      return result;
    } catch (e) {
      console.warn('LocalStorage unavailable:', e);
      const fallback = {};
      SaveManager.DIFFICULTIES.forEach((key) => (fallback[key] = 0));
      return fallback;
    }
  }

  static getHighScore(difficulty = 'normal') {
    const scores = SaveManager.getAllHighScores();
    return scores[difficulty] !== undefined ? scores[difficulty] : 0;
  }

  static saveHighScore(score, difficulty = 'normal') {
    try {
      const scores = SaveManager.getAllHighScores();
      const current = scores[difficulty] || 0;
      if (score > current) {
        scores[difficulty] = score;
        localStorage.setItem(SaveManager.KEY_HIGH_SCORES, JSON.stringify(scores));
        return true;
      }
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
    return false;
  }
}
