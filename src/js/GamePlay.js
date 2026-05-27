import goblinImg from '../img/goblin.png';

export default class GamePlay {
    constructor(boardSize = 4) {
        this.boardSize = boardSize;
        this.container = null;
        this.cells = [];
        this.goblin = null;
        this.currentCellIndex = -1;
    }

    // Привязываемся к тегу в HTML и генерируем сетку
    bindToDOM(container) {
        if (!(container instanceof HTMLElement)) {
            throw new Error('Контейнер должен быть HTMLElement');
        }
        this.container = container;
        this.drawUi();
    }

    drawUi() {
        this.container.innerHTML = '';

        const grid = document.createElement('div');
        grid.classList.add('game-grid');

        const totalCells = this.boardSize * this.boardSize;
        for (let i = 0; i < totalCells; i++) {
            const cell = document.createElement('div');
            cell.classList.add('game-cell');
            cell.dataset.id = i;
            grid.append(cell);
            this.cells.push(cell);
        }

        this.container.append(grid);

        // Сразу подготавливаем элемент гоблина для DOM
        this.goblin = document.createElement('img');
        this.goblin.src = goblinImg;
        this.goblin.classList.add('goblin-character');
        this.goblin.alt = 'Гоблин';
    }

    // Перемещаем гоблина в случайную ячейку 
    redrawGoblin() {
        let nextCellIndex = this.currentCellIndex;

        while (nextCellIndex === this.currentCellIndex) {
            nextCellIndex = Math.floor(Math.random() * this.cells.length);
        }

        this.cells[nextCellIndex].append(this.goblin);
        this.currentCellIndex = nextCellIndex;
    }

    // Метод скрытия гоблина при попадании
    clearGoblin() {
        if (this.goblin && this.goblin.parentNode) {
            this.goblin.remove();
        }
        this.currentCellIndex = -1;
    }

    // Именованный метод регистрации клика 
    addCellClickListener(callback) {
        this.container.addEventListener('click', callback);
    }
}