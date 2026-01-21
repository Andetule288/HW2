document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('startScreen');
    const gameArea = document.getElementById('gameArea');
    const startBtn = document.getElementById('startBtn');
    
    // Game elements
    const board = document.getElementById('board');
    const timeDisplay = document.getElementById('time');
    const movesDisplay = document.getElementById('moves');
    const shuffleBtn = document.getElementById('shuffle');
    const resetBtn = document.getElementById('reset');
    const winMessage = document.getElementById('winMessage');
    const finalTime = document.getElementById('finalTime');
    const finalMoves = document.getElementById('finalMoves');
    const playAgainBtn = document.getElementById('playAgain');
    
    let tiles = [];
    let emptyIndex = 15;
    let moves = 0;
    let seconds = 0;
    let timerInterval = null;
    let gameActive = false;

    // Show game when "Start Game" is clicked
    startBtn.addEventListener('click', () => {
        startScreen.style.display = 'none';
        gameArea.style.display = 'block';
        initGame();
    });

    function initGame() {
        createBoard();
        shuffleTiles();
        resetStats();
        startTimer();
        gameActive = true;
    }
    
    function createBoard() {
        board.innerHTML = '';
        tiles = [];
        
        for (let i = 1; i <= 16; i++) {
            const tile = document.createElement('div');
            tile.className = 'tile';
            tile.dataset.index = i - 1;
            
            if (i === 16) {
                tile.classList.add('empty');
                emptyIndex = 15;
            } else {
                tile.textContent = i;
                tile.addEventListener('click', () => moveTile(tile));
            }
            
            board.appendChild(tile);
            tiles.push(tile);
        }
    }
    
    function shuffleTiles() {
        for (let i = 0; i < 1000; i++) {
            const neighbors = getNeighbors(emptyIndex);
            const randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
            swapTiles(randomNeighbor, emptyIndex);
        }
        moves = 0;
        updateMoves();
    }
    
    function getNeighbors(index) {
        const neighbors = [];
        const row = Math.floor(index / 4);
        const col = index % 4;
        
        if (row > 0) neighbors.push(index - 4);
        if (row < 3) neighbors.push(index + 4);
        if (col > 0) neighbors.push(index - 1);
        if (col < 3) neighbors.push(index + 1);
        
        return neighbors;
    }
    
    function moveTile(tile) {
        if (!gameActive) return;
        
        const tileIndex = parseInt(tile.dataset.index);
        const neighbors = getNeighbors(emptyIndex);
        
        if (neighbors.includes(tileIndex)) {
            swapTiles(tileIndex, emptyIndex);
            moves++;
            updateMoves();
            
            if (checkWin()) {
                endGame();
            }
        }
    }
    
    function swapTiles(index1, index2) {
        const temp = tiles[index1];
        tiles[index1] = tiles[index2];
        tiles[index2] = temp;
        
        tiles[index1].dataset.index = index1;
        tiles[index2].dataset.index = index2;
        
        board.innerHTML = '';
        tiles.forEach(t => board.appendChild(t));
        
        emptyIndex = tiles.findIndex(t => t.classList.contains('empty'));
    }
    
    function checkWin() {
        for (let i = 0; i < 15; i++) {
            if (parseInt(tiles[i].textContent) !== i + 1) {
                return false;
            }
        }
        return true;
    }
    
    function updateMoves() {
        movesDisplay.textContent = moves;
    }
    
    function startTimer() {
        clearInterval(timerInterval);
        seconds = 0;
        timeDisplay.textContent = '0s';
        timerInterval = setInterval(() => {
            seconds++;
            timeDisplay.textContent = `${seconds}s`;
        }, 1000);
    }
    
    function resetStats() {
        moves = 0;
        seconds = 0;
        updateMoves();
        timeDisplay.textContent = '0s';
    }
    
    function endGame() {
        gameActive = false;
        clearInterval(timerInterval);
        finalTime.textContent = seconds;
        finalMoves.textContent = moves;
        winMessage.style.opacity = '1';
        winMessage.style.pointerEvents = 'auto';
    }
    
    // Button listeners
    shuffleBtn.addEventListener('click', initGame);
    resetBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        createBoard();
        resetStats();
        gameActive = true;
        startTimer();
    });
    
    playAgainBtn.addEventListener('click', () => {
        winMessage.style.opacity = '0';
        winMessage.style.pointerEvents = 'none';
        startScreen.style.display = 'none';
        gameArea.style.display = 'block';
        initGame();
    });
});