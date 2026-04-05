// nqueens.js - N-Queens Backtracking Generator

function* runNQueens(n = 8, preConstraints = []) {
  // We represent the board as a 1D array where board[row] = col
  let board = new Array(n).fill(-1);
  let solutions = [];
  
  yield {
    step: `Started N-Queens Scheduling for ${n} Surgeries.`,
    board: [...board],
    n,
    currentRow: 0
  };

  function isSafe(board, row, col) {
    for (let current_row = 0; current_row < row; current_row++) {
      let placed_col = board[current_row];
      // Check column constraint or diagonal constraint
      // For general constraint scheduling, diagonal might symbolize "adjacent time overlap" 
      // though typically N-Queens is strict diagonal. We'll stick to classic N-Queens rules.
      if (
        placed_col === col || 
        Math.abs(placed_col - col) === Math.abs(current_row - row)
      ) {
         return false;
      }
    }
    
    // Custom constraints provided: Object { row: 3, col: 4 } means surgery 3 cannot be at slot 4
    for (let c of preConstraints) {
      if (c.row === row && c.col === col) return false;
    }
    
    return true;
  }

  // We explicitly write the backtracking loop in a way that can yield nicely
  // Using an explicit stack rather than recursion makes it easier to yield 
  // without heavily relying on generator recursion (though yield* works too).
  // Let's use `yield*` with recursion for simplicity of algorithm implementation.

  function* solveQueens(r) {
    if (r === n) {
      // Base case: we placed all queens successfully
      solutions.push([...board]);
      yield {
        step: `All ${n} surgeries scheduled successfully! Solution found.`,
        board: [...board],
        n,
        currentRow: r,
        solutionFound: true
      };
      return true; // We only need 1 solution for the scheduler
    }

    let found = false;
    for (let c = 0; c < n; c++) {
      yield {
        step: `Checking if Surgery ${r} can be scheduled in Theatre ${c}...`,
        board: [...board],
        n,
        currentRow: r,
        checkCell: [r, c]
      };

      if (isSafe(board, r, c)) {
        board[r] = c;
        yield {
          step: `Safe! Scheduled Surgery ${r} in Theatre ${c}. Moving to next surgery.`,
          board: [...board],
          n,
          currentRow: r + 1,
          activeCell: [r, c]
        };

        let result = yield* solveQueens(r + 1);
        if (result) {
           found = true;
           break;
        }

        // Backtrack
        board[r] = -1;
        yield {
          step: `BACKTRACK! Conflict ahead. Undoing Surgery ${r} from Theatre ${c}.`,
          board: [...board],
          n,
          currentRow: r,
          backtrackCell: [r, c]
        };
      } else {
        yield {
          step: `Conflict detected at [${r}, ${c}]. Theatre/Doctor overlap!`,
          board: [...board],
          n,
          currentRow: r,
          conflictCell: [r, c]
        };
      }
    }
    return found;
  }

  yield* solveQueens(0);

  if (solutions.length === 0) {
    yield {
      step: `Exhausted all possibilities. No valid schedule possible with current constraints.`,
      board: [...board],
      n,
      failed: true
    };
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = runNQueens;
} else {
  window.runNQueens = runNQueens;
}
