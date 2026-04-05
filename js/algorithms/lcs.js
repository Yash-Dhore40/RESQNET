// lcs.js - Longest Common Subsequence (DP)

function* runLCS(str1, str2) {
  const m = str1.length;
  const n = str2.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  yield {
    step: `Initialized DP table size (${m + 1}x${n + 1}) for strings: "${str1}" and "${str2}"`,
    dp: JSON.parse(JSON.stringify(dp)),
    activeCell: null,
    str1, str2
  };

  // Build the DP table
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      let match = str1[i - 1] === str2[j - 1];
      
      if (match) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
        yield {
          step: `Match found at '${str1[i-1]}'! Cell [${i}][${j}] = [${i-1}][${j-1}] + 1 => ${dp[i][j]}`,
          dp: JSON.parse(JSON.stringify(dp)),
          activeCell: [i, j],
          match: true,
          str1, str2
        };
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        yield {
          step: `No match. Cell [${i}][${j}] = max(${dp[i-1][j]}, ${dp[i][j-1]}) => ${dp[i][j]}`,
          dp: JSON.parse(JSON.stringify(dp)),
          activeCell: [i, j],
          match: false,
          str1, str2
        };
      }
    }
  }

  yield {
    step: `DP Table completed. Max LCS length is ${dp[m][n]}. Proceeding to trace back.`,
    dp: JSON.parse(JSON.stringify(dp)),
    activeCell: null,
    str1, str2
  };

  // Trace back to find the actual string
  let index = dp[m][n];
  let temp = new Array(index);
  
  let i = m, j = n;
  let lcsCells = [];
  
  while (i > 0 && j > 0) {
    if (str1[i - 1] === str2[j - 1]) {
      temp[index - 1] = str1[i - 1];
      lcsCells.push([i, j]);
      
      yield {
        step: `Backtracking: Matched character '${str1[i-1]}' at [${i}][${j}]. Adding to result.`,
        dp: JSON.parse(JSON.stringify(dp)),
        activeCell: [i, j],
        lcsCells: [...lcsCells],
        currentLCS: temp.join(""),
        str1, str2
      };
      
      i--;
      j--;
      index--;
    } else if (dp[i - 1][j] > dp[i][j - 1]) {
      yield {
         step: `Backtracking: Moving up from [${i}][${j}] to [${i-1}][${j}]`,
         dp: JSON.parse(JSON.stringify(dp)),
         activeCell: [i, j],
         lcsCells: [...lcsCells]
      };
      i--;
    } else {
      yield {
         step: `Backtracking: Moving left from [${i}][${j}] to [${i}][${j-1}]`,
         dp: JSON.parse(JSON.stringify(dp)),
         activeCell: [i, j],
         lcsCells: [...lcsCells]
      };
      j--;
    }
  }

  yield {
    step: `LCS Search Complete! The sequence is: "${temp.join("")}"`,
    dp: JSON.parse(JSON.stringify(dp)),
    activeCell: null,
    lcsCells: [...lcsCells],
    finalLCS: temp.join(""),
    str1, str2,
    finished: true
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = runLCS;
} else {
  window.runLCS = runLCS;
}
