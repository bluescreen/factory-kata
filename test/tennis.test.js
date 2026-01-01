// Das Gate. Läuft IN der Box, nach der Build-Phase.
//
// Tennis zählt nicht linear, und ab 40:40 hört die Tabelle auf. Deuce,
// Advantage und Win sind drei Sonderfälle, die eine Aufgabenzeile nicht
// hergibt — hier stehen sie.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { score } from '../src/tennis.js';

test('zählt die ersten Punkte beider Spieler', () => {
  assert.equal(score(0, 0), 'Love-All');
  assert.equal(score(1, 0), 'Fifteen-Love');
  assert.equal(score(0, 2), 'Love-Thirty');
  assert.equal(score(3, 1), 'Forty-Fifteen');
});

test('sagt All bei Gleichstand unter 40', () => {
  assert.equal(score(1, 1), 'Fifteen-All');
  assert.equal(score(2, 2), 'Thirty-All');
});

test('sagt Deuce ab drei zu drei', () => {
  assert.equal(score(3, 3), 'Deuce');
  assert.equal(score(5, 5), 'Deuce');
});

test('sagt Advantage für den Führenden', () => {
  assert.equal(score(4, 3), 'Advantage Player 1');
  assert.equal(score(6, 7), 'Advantage Player 2');
});

test('sagt Win bei zwei Punkten Vorsprung', () => {
  assert.equal(score(4, 0), 'Win for Player 1');
  assert.equal(score(4, 2), 'Win for Player 1');
  assert.equal(score(5, 3), 'Win for Player 1');
  assert.equal(score(3, 5), 'Win for Player 2');
});

test('lehnt unmögliche Stände ab', () => {
  assert.throws(() => score(-1, 0), RangeError);
  assert.throws(() => score(0, 1.5), RangeError);
});
