const n = 8;
let board = [], solution = [];

// Rule 1: No triples allowed (three consecutive 0s or 1s)
// Rule 2: Each row and column must contain an equal number of 0s and 1s
// Rule 3: Any two rows or columns must be unique (cannot be exactly the same)

function InvalidRows(n, board, row, col, bin) {
    let invalidRowsIdx = [];
    if (bin !== -1) {
        let isCurrRowInvalid = false, temp = board[row][col];

        board[row][col] = bin;

        // Rule 1
        if (col - 2 >= 0) {
            if (board[row][col - 2] === board[row][col - 1] && board[row][col - 1] === board[row][col]) {
                isCurrRowInvalid = true;
            }
        }
        if (col + 2 <= n - 1) {
            if (board[row][col + 2] === board[row][col + 1] && board[row][col + 1] === board[row][col]) {
                isCurrRowInvalid = true;
            }
        }
        if (col - 1 >= 0 && col + 1 <= n - 1) {
            if (board[row][col - 1] === board[row][col] && board[row][col] === board[row][col + 1]) {
                isCurrRowInvalid = true;
            }
        }

        // Rule 2
        let zerosRowCnt = 0, onesRowCnt = 0;
        for (let j = 0; j < n; j++) {
            if (board[row][j] === 0) {
                zerosRowCnt++;
            }
            else if (board[row][j] === 1) {
                onesRowCnt++;
            }
        }
        if (zerosRowCnt + onesRowCnt === n) {
            if (zerosRowCnt !== onesRowCnt) {
                isCurrRowInvalid = true;
            }
        }
        else {
            if (zerosRowCnt > Math.floor(n / 2) || onesRowCnt > Math.floor(n / 2)) {
                isCurrRowInvalid = true;
            }
        }

        // Rule 3
        for (let i = 0; i < n; i++) {
            if (i !== row) {
                let isRowUnique = false;
                for (let j = 0; j < n; j++) {
                    if (board[i][j] === -1 || board[row][j] === -1) {
                        isRowUnique = true;
                        break;
                    }
                    if (board[i][j] !== board[row][j]) {
                        isRowUnique = true;
                        break;
                    }
                }
                if (!isRowUnique) {
                    isCurrRowInvalid = true;
                    invalidRowsIdx.push(i);
                }
            }
        }

        if (isCurrRowInvalid) {
            invalidRowsIdx.push(row);
        }

        board[row][col] = temp;
    }
    return invalidRowsIdx;
}

function InvalidCols(n, board, row, col, bin) {
    let invalidColsIdx = [];
    if (bin !== -1) {
        let isCurrColInvalid = false, temp = board[row][col];

        board[row][col] = bin;

        // Rule 1
        if (row - 2 >= 0) {
            if (board[row - 2][col] === board[row - 1][col] && board[row - 1][col] === board[row][col]) {
                isCurrColInvalid = true;
            }
        }
        if (row + 2 <= n - 1) {
            if (board[row + 2][col] === board[row + 1][col] && board[row + 1][col] === board[row][col]) {
                isCurrColInvalid = true;
            }
        }
        if (row - 1 >= 0 && row + 1 <= n - 1) {
            if (board[row - 1][col] === board[row][col] && board[row][col] === board[row + 1][col]) {
                isCurrColInvalid = true;
            }
        }

        // Rule 2
        let zerosColCnt = 0, onesColCnt = 0;
        for (let i = 0; i < n; i++) {
            if (board[i][col] === 0) {
                zerosColCnt++;
            }
            else if (board[i][col] === 1) {
                onesColCnt++;
            }
        }
        if (zerosColCnt + onesColCnt === n) {
            if (zerosColCnt !== onesColCnt) {
                isCurrColInvalid = true;
            }
        }
        else {
            if (zerosColCnt > Math.floor(n / 2) || onesColCnt > Math.floor(n / 2)) {
                isCurrColInvalid = true;
            }
        }

        // Rule 3
        for (let j = 0; j < n; j++) {
            if (j !== col) {
                let isColUnique = false;
                for (let i = 0; i < n; i++) {
                    if (board[i][j] === -1 || board[i][col] === -1) {
                        isColUnique = true;
                        break;
                    }
                    if (board[i][j] !== board[i][col]) {
                        isColUnique = true;
                        break;
                    }
                }
                if (!isColUnique) {
                    isCurrColInvalid = true;
                    invalidColsIdx.push(j);
                }
            }
        }

        if (isCurrColInvalid) {
            invalidColsIdx.push(col);
        }

        board[row][col] = temp;
    }
    return invalidColsIdx;
}

let success;
function RandomizeBoardState(step) {
    if (step === n * n) {
        success = true;
    }
    else {
        let bin = Math.floor(Math.random() * 2);
        let row = Math.floor(step / n), col = step % n;
        success = false;
        if (!success) {
            if (InvalidRows(n, board, row, col, bin).length === 0 && InvalidCols(n, board, row, col, bin).length === 0) {
                board[row][col] = bin;
                if (!RandomizeBoardState(step + 1)) {
                    board[row][col] = -1;
                }
            }
        }
        if (!success) {
            if (InvalidRows(n, board, row, col, 1 - bin).length === 0 && InvalidCols(n, board, row, col, 1 - bin).length === 0) {
                board[row][col] = 1 - bin;
                if (!RandomizeBoardState(step + 1)) {
                    board[row][col] = -1;
                }
            }
        }
    }
    return success;
}

function FillBoard() {
    let emptyCellsCnt = 0, cellChoices = [];
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            document.getElementById(i + "" + j).innerText = "";
            document.getElementById(i + "" + j).style.backgroundColor = "silver";
            document.getElementById(i + "" + j).style.color = "blue";
            document.getElementById(i + "" + j).classList = [];
            document.getElementById(i + "" + j).className = "cell";
            board[i][j] = -1;
            solution[i][j] = -1;
        }
    }
    RandomizeBoardState(0);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            solution[i][j] = board[i][j];
            document.getElementById(i + "" + j).innerText = board[i][j];
            document.getElementById(i + "" + j).classList.add("generated");
            cellChoices.push([i, j])
        }
    }
    emptyCellsCnt = Math.floor(n * n * (Math.random() + 1) / 3)
    for (let i = 1; i <= emptyCellsCnt; i++) {
        let index = Math.floor(Math.random() * cellChoices.length);
        document.getElementById(cellChoices[index][0] + "" + cellChoices[index][1]).innerText = "";
        document.getElementById(cellChoices[index][0] + "" + cellChoices[index][1]).classList.remove("generated");
        document.getElementById(cellChoices[index][0] + "" + cellChoices[index][1]).classList.add("to-be-filled");
        board[cellChoices[index][0]][cellChoices[index][1]] = -1;
        cellChoices.splice(index, 1);
    }
}

function Load() {
    for (let i = 0; i < n; i++) {
        board[i] = [];
        solution[i] = [];
        for (let j = 0; j < n; j++) {
            board[i][j] = 0;
            solution[i][j] = 0;
            document.getElementById(i + "" + j).disabled = true;
            document.getElementById(i + "" + j).style.backgroundColor = "silver";
            document.getElementById(i + "" + j).style.color = "blue";
            document.getElementById(i + "" + j).innerText = "";
            document.getElementById(i + "" + j).classList = [];
            document.getElementById(i + "" + j).className = "cell";
        }
    }
    FillBoard();
    document.getElementById("startBtn").disabled = false;
    document.getElementById("restartBtn").disabled = true;
    document.getElementById("randomBtn").disabled = false;
    document.getElementById("solveBtn").disabled = true;
}

function IsSolved(n, board, solution) {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (board[i][j] !== solution[i][j]) {
                return false;
            }
        }
    }
    return true;
}

function Start() {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            document.getElementById(i + "" + j).disabled = false;
        }
    }
    document.getElementById("startBtn").disabled = true;
    document.getElementById("randomBtn").disabled = true;
    document.getElementById("restartBtn").disabled = false;
    document.getElementById("solveBtn").disabled = false;
}

function Random() {
    FillBoard();
}

function Restart() {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            document.getElementById(i + "" + j).disabled = true;
            document.getElementById(i + "" + j).style.backgroundColor = "silver";
            document.getElementById(i + "" + j).style.color = "blue";
            if (document.getElementById(i + "" + j).classList.contains("to-be-filled")) {
                document.getElementById(i + "" + j).innerText = "";
                board[i][j] = -1;
            }
        }
    }
    document.getElementById("startBtn").disabled = false;
    document.getElementById("randomBtn").disabled = false
    document.getElementById("restartBtn").disabled = true;
    document.getElementById("solveBtn").disabled = true;
}

function Solve() {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (document.getElementById(i + "" + j).classList.contains("to-be-filled")) {
                document.getElementById(i + "" + j).style.color = "black";
                document.getElementById(i + "" + j).innerText = solution[i][j];
                board[i][j] = solution[i][j];
            }
            document.getElementById(i + "" + j).disabled = true;
            document.getElementById(i + "" + j).style.backgroundColor = "silver";
        }
    }
    document.getElementById("solveBtn").disabled = true;
}

function GameOver() {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            document.getElementById(i + "" + j).disabled = true;
        }
    }
    document.getElementById("randomBtn").disabled = false
    document.getElementById("solveBtn").disabled = true;
}

function FillBinary(row, col) {
    if (document.getElementById(row + "" + col).classList.contains("to-be-filled")) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                document.getElementById(i + "" + j).style.backgroundColor = "silver";
            }
        }
        document.getElementById(row + "" + col).style.color = "black";
        board[row][col]++;
        if (board[row][col] === 2) {
            document.getElementById(row + "" + col).innerText = "";
            board[row][col] = -1;
        }
        else {
            document.getElementById(row + "" + col).innerText = board[row][col];
        }
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                let invalidRowsIdx = InvalidRows(n, board, i, j, board[i][j]);
                let invalidColsIdx = InvalidCols(n, board, i, j, board[i][j]);
                for (let k = 0; k < invalidRowsIdx.length; k++) {
                    for (let c = 0; c < n; c++) {
                        document.getElementById(invalidRowsIdx[k] + "" + c).style.backgroundColor = "red";
                    }
                }
                for (let k = 0; k < invalidColsIdx.length; k++) {
                    for (let r = 0; r < n; r++) {
                        document.getElementById(r + "" + invalidColsIdx[k]).style.backgroundColor = "red";
                    }
                }
            }
        }
        if (IsSolved(n, board, solution)) {
            GameOver();
            alert("Solved!");
        }
    }
}

Load();
