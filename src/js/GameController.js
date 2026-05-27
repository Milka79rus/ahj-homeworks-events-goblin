export default class GameController {
  constructor(gamePlay) {
    this.gamePlay = gamePlay;
    this.score = 0;
    this.misses = 0;
    this.intervalId = null;
    this.isGoblinClicked = false;

    this.GAME_SPEED_MS = 1000;
    this.MAX_MISSES = 5;

    // Находим элементы интерфейса для вывода счета
    this.scoreElement = document.getElementById('score-counter');
    this.missesElement = document.getElementById('misses-counter');


    this.onCellClick = this.onCellClick.bind(this);
    this.gameTick = this.gameTick.bind(this);
  }

  init() {
    this.gamePlay.addCellClickListener(this.onCellClick);
    this.startGame();
  }

  startGame() {
    this.score = 0;
    this.misses = 0;
    this.isGoblinClicked = false;

    this.updateCounters();
    this.gamePlay.redrawGoblin();

    this.intervalId = setInterval(this.gameTick, this.GAME_SPEED_MS);
  }

  gameTick() {
    // Проверяем: если гоблин уже где-то сидел и по нему НЕ кликнули 
    if (!this.isGoblinClicked && this.gamePlay.currentCellIndex !== -1) {
      this.misses += 1;
      this.updateCounters();

      if (this.misses >= this.MAX_MISSES) {
        this.endGame();
        return;
      }
    }

    // Сбрасываем флаг клика для следующего прыжка
    this.isGoblinClicked = false;

    // Заставляем прыгнуть в новую случайную точку
    this.gamePlay.redrawGoblin();
  }

  onCellClick(event) {
    const target = event.target;

    // Если кликнули ровно по гоблину
    if (target.classList.contains('goblin-character')) {
      this.score += 1;
      this.isGoblinClicked = true;
      this.updateCounters();
      this.gamePlay.clearGoblin();
    }
  }

  updateCounters() {
    if (this.scoreElement) this.scoreElement.textContent = this.score;
    if (this.missesElement) this.missesElement.textContent = this.misses;
  }

  endGame() {
    clearInterval(this.intervalId);
    this.gamePlay.clearGoblin();
    alert(`Игра окончена! Вы пропустили 5 гоблинов. Итоговый счёт: ${this.score}`);
    this.startGame(); // Перезапуск игры
  }
}