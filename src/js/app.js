import GamePlay from './GamePlay';
import GameController from './GameController';

const initApp = () => {
  const gamePlay = new GamePlay();
  const container = document.getElementById('game-container');

  if (container) {
    gamePlay.bindToDOM(container);
    const controller = new GameController(gamePlay);
    controller.init();
  }
};

document.addEventListener('DOMContentLoaded', initApp);