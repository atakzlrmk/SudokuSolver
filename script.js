document.addEventListener('DOMContentLoaded', () => {
    const boardElement = document.getElementById('board');
    const solveBtn = document.getElementById('solve-btn');
    const clearBtn = document.getElementById('clear-btn');
    const statusElement = document.getElementById('status-message');

    // Initialize 9x9 grid
    for (let i = 0; i < 81; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');

        const row = Math.floor(i / 9);
        const col = i % 9;

        const input = document.createElement('input');
        input.type = 'number';
        input.min = 1;
        input.max = 9;
        input.dataset.index = i;

        // Prevent typing non-1-9 chars
        input.addEventListener('input', (e) => {
            if (e.target.value.length > 1) {
                e.target.value = e.target.value.slice(0, 1);
            }
            if (!/[1-9]/.test(e.target.value)) {
                e.target.value = '';
            }
        });

        cell.appendChild(input);
        boardElement.appendChild(cell);
    }

    const inputs = Array.from(document.querySelectorAll('.cell input'));

    solveBtn.addEventListener('click', () => {
        statusElement.textContent = 'Solving...';
        statusElement.className = 'status';

        // Read board
        const board = [];
        for (let i = 0; i < 9; i++) {
            const row = [];
            for (let j = 0; j < 9; j++) {
                const val = inputs[i * 9 + j].value;
                row.push(val === '' ? 0 : parseInt(val));
            }
            board.push(row);
        }

        if (solveSudoku(board)) {
            // Update UI
            for (let i = 0; i < 9; i++) {
                for (let j = 0; j < 9; j++) {
                    const index = i * 9 + j;
                    const val = board[i][j];
                    if (inputs[index].value === '') {
                        inputs[index].value = val;
                        inputs[index].classList.add('solved-input');
                    }
                }
            }
            statusElement.textContent = 'Solved!';
            statusElement.classList.add('success');
        } else {
            statusElement.textContent = 'No solution found for this puzzle.';
            statusElement.classList.add('error');
        }
    });

    clearBtn.addEventListener('click', () => {
        inputs.forEach(input => {
            input.value = '';
            input.classList.remove('solved-input');
        });
        statusElement.textContent = '';
        statusElement.className = 'status';
    });

    // Sudoku Solver Algorithm
    function solveSudoku(board) {
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (board[row][col] === 0) {
                    for (let num = 1; num <= 9; num++) {
                        if (isValid(board, row, col, num)) {
                            board[row][col] = num;

                            if (solveSudoku(board)) {
                                return true;
                            }

                            board[row][col] = 0;
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }

    function isValid(board, row, col, num) {
        // Check row
        for (let x = 0; x < 9; x++) {
            if (board[row][x] === num) return false;
        }

        // Check col
        for (let x = 0; x < 9; x++) {
            if (board[x][col] === num) return false;
        }

        // Check 3x3 box
        const startRow = row - row % 3;
        const startCol = col - col % 3;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[i + startRow][j + startCol] === num) return false;
            }
        }

        return true;
    }
});
