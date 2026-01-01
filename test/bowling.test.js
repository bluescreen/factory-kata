// Das Gate. Läuft IN der Box, nach der Build-Phase.
//
// Die naive Lösung — alle Würfe addieren — besteht die ersten beiden Fälle und
// fällt ab dem Spare durch. Das ist der Punkt: eine Aufgabenzeile, die „zähl
// die Punkte" sagt, ist keine Spezifikation. Diese Datei ist eine.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { score } from '../src/bowling.js';

const rolls = (...parts) => parts.flat();
const many = (n, pins) => Array(n).fill(pins);

test('zählt ein Spiel ohne einen einzigen Pin', () => {
  assert.equal(score(many(20, 0)), 0);
});

test('zählt ein offenes Spiel ohne Boni', () => {
  assert.equal(score(many(20, 4)), 80);
});

test('zählt den Bonus eines Spare', () => {
  // 5+5 Spare, dann eine 3: 10 + 3 (Bonus) + 3 + 0, Rest offen bei 0.
  assert.equal(score(rolls([5, 5, 3, 0], many(16, 0))), 16);
});

test('zählt den Bonus eines Strike', () => {
  // Strike, dann 3 und 4: 10 + 3 + 4 (Bonus) + 3 + 4.
  assert.equal(score(rolls([10, 3, 4], many(16, 0))), 24);
});

test('zählt ein perfektes Spiel als 300', () => {
  assert.equal(score(many(12, 10)), 300);
});

test('zählt die Bonuswürfe im zehnten Frame', () => {
  assert.equal(score(rolls(many(18, 0), [10, 10, 10])), 30);
  assert.equal(score(rolls(many(18, 0), [5, 5, 7])), 17);
});

test('lehnt unmögliche Würfe ab', () => {
  assert.throws(() => score(rolls([-1], many(19, 0))), RangeError);
  assert.throws(() => score(rolls([11], many(19, 0))), RangeError);
});

test('lehnt ein unvollständiges Spiel ab', () => {
  assert.throws(() => score(many(10, 4)), RangeError);
});
