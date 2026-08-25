// Skyscrapers 6×6 solver
// Clues: 24 numbers clockwise from top-left.
// Top: clues[0..5] left→right
// Right: clues[6..11] top→bottom
// Bottom: clues[12..17] right→left  (reversed!)
// Left: clues[18..23] bottom→top  (reversed!)
// 0 means "no clue".

const N = 6;

// Precompute all 720 permutations of 1..6
function* permutations(arr) {
  if (arr.length <= 1) {
    yield arr;
    return;
  }
  for (let i = 0; i < arr.length; i++) {
    const rest = arr.slice(0, i).concat(arr.slice(i + 1));
    for (const perm of permutations(rest)) {
      yield [arr[i]].concat(perm);
    }
  }
}

// Count visible houses from one side
function visibleCount(row) {
  let max = 0, count = 0;
  for (const v of row) {
    if (v > max) {
      max = v;
      count++;
    }
  }
  return count;
}

// Build everything once
const ALL_PERMS = [];
const LEFT_COUNTS = [];
const RIGHT_COUNTS = [];
for (const perm of permutations([1, 2, 3, 4, 5, 6])) {
  ALL_PERMS.push(perm);
  LEFT_COUNTS.push(visibleCount(perm));
  RIGHT_COUNTS.push(visibleCount(perm.slice().reverse()));
}

function solvePuzzle(clues) {
  // For each row, get the candidates (permutation indices) that match left/right clues
  const rowCandidates = [];
  for (let r = 0; r < N; r++) {
    const leftClue = clues[23 - r];
    const rightClue = clues[6 + r];
    const cands = [];
    for (let pi = 0; pi < ALL_PERMS.length; pi++) {
      if (leftClue !== 0 && LEFT_COUNTS[pi] !== leftClue) continue;
      if (rightClue !== 0 && RIGHT_COUNTS[pi] !== rightClue) continue;
      cands.push(pi);
    }
    rowCandidates.push(cands);
  }

  // Column clues
  const topClues = [];
  const bottomClues = [];
  for (let c = 0; c < N; c++) {
    topClues.push(clues[c]);
    bottomClues.push(clues[17 - c]);
  }

  // Order rows by fewest candidates (heuristic: keep the original row index)
  const order = [];
  for (let r = 0; r < N; r++) order.push(r);
  order.sort((a, b) => rowCandidates[a].length - rowCandidates[b].length);

  // State for backtracking
  const solution = [null, null, null, null, null, null]; // rows placed (by original index)
  const colUsed = [0, 0, 0, 0, 0, 0]; // bitmask: bit v set if value v used in column c

  function getColValues(grid, c) {
    return grid.map(r => r[c]);
  }

  function checkColumnClues(grid) {
    for (let c = 0; c < N; c++) {
      if (topClues[c] !== 0) {
        const col = getColValues(grid, c);
        if (visibleCount(col) !== topClues[c]) return false;
      }
      if (bottomClues[c] !== 0) {
        const col = getColValues(grid, c).slice().reverse();
        if (visibleCount(col) !== bottomClues[c]) return false;
      }
    }
    return true;
  }

  let found = null;

  function dfs(idx) {
    if (found) return;

    if (idx === N) {
      const grid = solution.slice();
      if (checkColumnClues(grid)) {
        found = grid.map(row => [...row]);
      }
      return;
    }

    const r = order[idx];
    const cands = rowCandidates[r];

    for (let pi = 0; pi < cands.length; pi++) {
      const permIdx = cands[pi];
      const perm = ALL_PERMS[permIdx];

      // Check column uniqueness
      let ok = true;
      for (let c = 0; c < N; c++) {
        const val = perm[c];
        if (colUsed[c] & (1 << val)) {
          ok = false;
          break;
        }
      }
      if (!ok) continue;

      // Place row
      solution[r] = perm;
      for (let c = 0; c < N; c++) {
        colUsed[c] |= (1 << perm[c]);
      }

      dfs(idx + 1);

      if (found) return;

      // Remove row
      solution[r] = null;
      for (let c = 0; c < N; c++) {
        colUsed[c] &= ~(1 << perm[c]);
      }
    }
  }

  dfs(0);
  return found;
}

export { solvePuzzle };
