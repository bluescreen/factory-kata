// Das Gate. Läuft IN der Box, nach der Build-Phase.
//
// Die Reihenfolge der 24 Hinweise ist die halbe Kata und steht in keiner
// Aufgabenzeile: oben links beginnend im Uhrzeigersinn — oben links→rechts,
// rechts oben→unten, unten RECHTS→LINKS, links UNTEN→OBEN. Wer die beiden
// Rückwärtskanten übersieht, löst ein anderes, ebenfalls lösbares Rätsel.
//
// Der letzte Test prüft die Antwort gegen die Hinweise selbst, nicht gegen ein
// erwartetes Gitter. Eine Lösung, die nur zufällig gleich aussieht, kommt hier
// nicht durch.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { solvePuzzle } from '../src/skyscrapers.js';

const N = 6;
const seen = (row) => { let max = 0, count = 0; for (const v of row) if (v > max) { max = v; count++; } return count; };
const column = (grid, c) => grid.map((r) => r[c]);

function violations(clues, grid) {
  const bad = [];
  for (let c = 0; c < N; c++) {
    if (clues[c] && seen(column(grid, c)) !== clues[c]) bad.push(`oben ${c}`);
    if (clues[17 - c] && seen(column(grid, c).slice().reverse()) !== clues[17 - c]) bad.push(`unten ${c}`);
  }
  for (let r = 0; r < N; r++) {
    if (clues[6 + r] && seen(grid[r].slice().reverse()) !== clues[6 + r]) bad.push(`rechts ${r}`);
    if (clues[23 - r] && seen(grid[r]) !== clues[23 - r]) bad.push(`links ${r}`);
  }
  return bad;
}

const PUZZLE = [3, 2, 2, 3, 2, 1, 1, 2, 3, 3, 2, 2, 5, 1, 2, 2, 4, 3, 3, 2, 1, 2, 2, 4];
const SOLUTION = [
  [2, 1, 4, 3, 5, 6],
  [1, 6, 3, 2, 4, 5],
  [4, 3, 6, 5, 1, 2],
  [6, 5, 2, 1, 3, 4],
  [5, 4, 1, 6, 2, 3],
  [3, 2, 5, 4, 6, 1],
];

// Fast nur Nullen: hier trägt kein einziger Hinweis eine Zeile allein, die
// Lösung entsteht erst aus dem Zusammenspiel der Spalten.
const SPARSE = [0, 0, 0, 2, 2, 0, 0, 0, 0, 6, 3, 0, 0, 4, 0, 0, 0, 0, 4, 4, 0, 3, 0, 0];
const SPARSE_SOLUTION = [
  [5, 6, 1, 4, 3, 2],
  [4, 1, 3, 2, 6, 5],
  [2, 3, 6, 1, 5, 4],
  [6, 5, 4, 3, 2, 1],
  [1, 2, 5, 6, 4, 3],
  [3, 4, 2, 5, 1, 6],
];

test('löst ein vollständig beschriftetes Rätsel', () => {
  assert.deepEqual(solvePuzzle(PUZZLE), SOLUTION);
});

test('löst ein Rätsel mit überwiegend fehlenden Hinweisen', () => {
  assert.deepEqual(solvePuzzle(SPARSE), SPARSE_SOLUTION);
});

test('jede Zeile und jede Spalte trägt 1 bis 6 genau einmal', () => {
  const grid = solvePuzzle(PUZZLE);
  assert.equal(grid.length, N);
  for (let i = 0; i < N; i++) {
    assert.deepEqual(grid[i].slice().sort(), [1, 2, 3, 4, 5, 6], `Zeile ${i}`);
    assert.deepEqual(column(grid, i).slice().sort(), [1, 2, 3, 4, 5, 6], `Spalte ${i}`);
  }
});

test('die Antwort erfüllt die Hinweise — von allen vier Seiten', () => {
  for (const clues of [PUZZLE, SPARSE]) {
    assert.deepEqual(violations(clues, solvePuzzle(clues)), []);
  }
});
