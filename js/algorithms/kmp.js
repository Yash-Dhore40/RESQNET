// kmp.js - Knuth-Morris-Pratt Algorithm

function* runKMP(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  
  if (m === 0) return;

  const lps = new Array(m).fill(0);
  
  yield {
    step: `Phase 1: Computing Failure Function (LPS Array) for pattern: "${pattern}"`,
    lps: [...lps],
    text, pattern,
    phase: 1
  };

  // Phase 1: Pre-process Pattern to build LPS array
  let len = 0;
  let i = 1;
  while (i < m) {
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      
      yield {
        step: `Matched pattern prefix! lps[${i}] becomes ${len}`,
        lps: [...lps],
        text, pattern,
        patternI: i,
        patternLen: len,
        phase: 1
      };
      
      i++;
    } else {
      if (len !== 0) {
        len = lps[len - 1];
        yield {
          step: `Mismatch! Falling back prefix length to ${len} using lps[${len}]`,
          lps: [...lps],
          text, pattern,
          patternI: i,
          patternLen: len,
          phase: 1
        };
      } else {
        lps[i] = 0;
        yield {
           step: `Mismatch at start. lps[${i}] becomes 0`,
           lps: [...lps],
           text, pattern,
           patternI: i,
           patternLen: 0,
           phase: 1
        };
        i++;
      }
    }
  }

  yield {
    step: `Phase 1 Complete. LPS array built. Starting Phase 2: String matching in Text.`,
    lps: [...lps],
    text, pattern,
    phase: 2
  };

  // Phase 2: Search in Text
  i = 0; // index for text
  let j = 0; // index for pattern
  let matches = [];

  while ((n - i) >= (m - j)) {
    yield {
      step: `Comparing text[${i}] '${text[i] || ""}' with pattern[${j}] '${pattern[j] || ""}'`,
      textI: i,
      patternJ: j,
      lps: [...lps],
      text, pattern,
      phase: 2
    };

    if (pattern[j] === text[i]) {
      j++;
      i++;
    }

    if (j === m) {
      matches.push(i - j);
      yield {
        step: `MATCH FOUND! Pattern found starting at index ${i - j}.`,
        textI: i,
        patternJ: j,
        matches: [...matches],
        lps: [...lps],
        text, pattern,
        phase: 2
      };
      j = lps[j - 1]; // look for next match
    } else if (i < n && pattern[j] !== text[i]) {
      // Mismatch
      if (j !== 0) {
        let oldJ = j;
        j = lps[j - 1];
        yield {
          step: `Mismatch. Utilizing LPS array: shifting pattern index from ${oldJ} to ${j} to avoid re-checking.`,
          textI: i,
          patternJ: j,
          lps: [...lps],
          text, pattern,
          phase: 2
        };
      } else {
        i++;
      }
    }
  }

  yield {
    step: `KMP String Matching Complete. Total matches found: ${matches.length}.`,
    textI: i,
    patternJ: j,
    matches: [...matches],
    lps: [...lps],
    text, pattern,
    phase: 2,
    finished: true
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = runKMP;
} else {
  window.runKMP = runKMP;
}
