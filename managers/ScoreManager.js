/**
 * ScoreManager.js
 * Manages active session score and syncs with SaveManager.
 *
 * UPDATED: now scoped to a single difficulty, since each difficulty tab
 * (Easy / Normal / Hard) keeps its own separate high score.
 */
class ScoreManager {
  constructor(difficulty = 'normal') {
    this.difficulty = difficulty;
    this.score = 0;
    this.highScore = SaveManager.getHighScore(this.difficulty);
  }

  reset() {
    this.score = 0;
    this.highScore = SaveManager.getHighScore(this.difficulty);
  }

  addPoint(amount = 1) {
    this.score += amount;
    if (this.score > this.highScore) {
      this.highScore = this.score;
    }
    return this.score;
  }

  getScore() {
    return this.score;
  }

  getHighScore() {
    return this.highScore;
  }

  saveIfHighScore() {
    return SaveManager.saveHighScore(this.score, this.difficulty);
  }
}
