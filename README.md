Flappy KC

A fast-paced arcade game inspired by the classic Flappy Bird formula, rebuilt with a chaotic twist: instead of pipes, you navigate through moving shotgun obstacles.

Built as a browser-based game using JavaScript and Phaser 3.

🎮 Features

- 🪽 Simple one-button flap gameplay
- 🔫 Shotgun-based obstacles
- 🎚️ Three difficulty levels:
  - Easy
  - Normal
  - Hard
- 🏆 Separate high scores for each difficulty
- ⏸️ Pause system
- 🎵 Background music with mute/unmute control
- 💥 Collision-based death and game-over sequences
- 📱 Responsive game scaling
- 🖥️ Browser-based gameplay with no installation required
- 💾 Local high-score saving

🕹️ How to Play

Keep the character airborne and navigate through the gaps between the incoming shotgun obstacles.

Controls

Action| Control
Flap| Click / Tap
Flap| "Space"
Pause| "P"

Avoid touching the shotguns or leaving the playable area.

Your score increases every time you successfully pass an obstacle.

⚙️ Difficulty

Flappy KC includes three difficulty modes, each with its own gameplay settings and high-score record.

The difficulty system dynamically affects elements such as:

- Gravity
- Flap force
- Obstacle speed
- Obstacle spawn interval
- Gap size

🛠️ Built With

- JavaScript
- Phaser 3
- HTML5
- CSS3
- Web Audio
- Arcade Physics

The game is structured around separate scenes, game objects, managers, and utility modules to keep the codebase organized and maintainable.

📁 Project Structure

Flappy-KC/
├── assets/
├── managers/
│   ├── SaveManager.js
│   ├── ScoreManager.js
│   └── DifficultyManager.js
├── objects/
│   ├── Player.js
│   ├── ShotgunPair.js
│   ├── Bullet.js
│   ├── Explosion.js
│   └── Blood.js
├── scenes/
│   ├── BootScene.js
│   ├── MenuScene.js
│   ├── GameScene.js
│   ├── PauseScene.js
│   └── GameOverScene.js
├── utils/
│   └── AlphaBounds.js
├── index.html
├── main.js
├── style.css
└── sw.js

🚀 Running the Game

Clone the repository and serve the project using a local web server.

git clone https://github.com/kaononaikaibutsu-star/Flappy-KC.git
cd Flappy-KC

Then open the project through a local HTTP server.

Because the game loads external assets and JavaScript modules, using a local server is recommended instead of opening "index.html" directly.

🎯 Project Goal

Flappy KC was created as a small experimental arcade project focused on responsive gameplay, collision handling, difficulty balancing, score persistence, and scene-based game architecture.

The project also serves as a practical exploration of building browser games with Phaser 3.

👤 Author

Nibir

GitHub: https://github.com/kaononaikaibutsu-star

📄 License

See the repository for licensing information.
