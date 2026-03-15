document.addEventListener('DOMContentLoaded', () => {
    const boardElement = document.getElementById('board');
    const sizeSelect = document.getElementById('grid-size');
    const resetBtn = document.getElementById('reset-btn');
    const queenCountEl = document.getElementById('queen-count');
    const totalQueensEl = document.getElementById('total-queens');
    const winOverlay = document.getElementById('win-overlay');
    const playAgainBtn = document.getElementById('play-again-btn');
    const winNEl = document.getElementById('win-n');

    let N = parseInt(sizeSelect.value);
    let queens = [];
    
    function initBoard() {
        N = parseInt(sizeSelect.value);
        queens = [];
        updateStatus();
        winOverlay.classList.add('hidden');
        
        boardElement.style.gridTemplateColumns = `repeat(${N}, 1fr)`;
        boardElement.innerHTML = '';

        for (let r = 0; r < N; r++) {
            for (let c = 0; c < N; c++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                
                if ((r + c) % 2 === 0) {
                    cell.classList.add('light');
                } else {
                    cell.classList.add('dark');
                }
                
                cell.dataset.r = r;
                cell.dataset.c = c;
                
                cell.addEventListener('click', () => handleCellClick(r, c));
                
                boardElement.appendChild(cell);
            }
        }
        
        renderBoard();
    }

    function isUnsafeBecauseOfOthers(r, c) {
        for (let q of queens) {
            if (q.r === r && q.c === c) continue;
            if (q.r === r || q.c === c || Math.abs(q.r - r) === Math.abs(q.c - c)) {
                return true;
            }
        }
        return false;
    }

    function handleCellClick(r, c) {
        const queenIndex = queens.findIndex(q => q.r === r && q.c === c);
        
        if (queenIndex !== -1) {
            // Remove queen
            queens.splice(queenIndex, 1);
        } else {
            // Can't add if already reached N queens
            if (queens.length >= N) return;
            
            // Cannot place queen on unsafe square
            if (isUnsafeBecauseOfOthers(r, c)) {
                const cell = getCell(r, c);
                cell.style.animation = 'none';
                cell.offsetHeight; 
                cell.style.animation = 'shake 0.4s ease-in-out';
                return;
            }
            
            queens.push({r, c});
        }
        
        updateStatus();
        renderBoard();
        checkWin();
    }
    
    function getCell(r, c) {
        return boardElement.children[r * N + c];
    }
    
    function renderBoard() {
        for (let r = 0; r < N; r++) {
            for (let c = 0; c < N; c++) {
                const cell = getCell(r, c);
                
                cell.classList.remove('queen', 'unsafe');
                cell.innerHTML = '';
                
                const hasQueen = queens.some(q => q.r === r && q.c === c);
                
                if (hasQueen) {
                    cell.classList.add('queen');
                    cell.innerHTML = '♕';
                } else {
                    if (queens.length > 0 && isUnsafeBecauseOfOthers(r, c)) {
                        cell.classList.add('unsafe');
                    }
                }
            }
        }
    }
    
    function updateStatus() {
        queenCountEl.textContent = queens.length;
        totalQueensEl.textContent = N;
    }
    
    function checkWin() {
        if (queens.length === N) {
            winNEl.textContent = N;
            setTimeout(() => {
                winOverlay.classList.remove('hidden');
            }, 500);
        }
    }

    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes shake {
            0% { transform: translateX(0); }
            20% { transform: translateX(-6px); }
            40% { transform: translateX(6px); }
            60% { transform: translateX(-4px); }
            80% { transform: translateX(4px); }
            100% { transform: translateX(0); }
        }
    `;
    document.head.appendChild(style);

    sizeSelect.addEventListener('change', initBoard);
    resetBtn.addEventListener('click', initBoard);
    playAgainBtn.addEventListener('click', initBoard);

    initBoard();
});
