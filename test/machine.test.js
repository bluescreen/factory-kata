// Das Gate. Läuft IN der Box, nach der Build-Phase.
//
// Diese Kata gibt es, weil die anderen fünf berühmt sind. Zu „roman" und
// „bowling" kennt jedes Modell die Lösung auswendig; was dann gemessen wird,
// ist Erinnerung, nicht Arbeit. Diese Maschine ist für diesen Workshop
// erfunden — ihre Regeln stehen nirgends sonst, und ohne sie zu lesen kommt
// niemand durch.
//
// Zwei Stellen entscheiden, und beide stehen nur hier:
//
//   1. AGAIN wiederholt den zuletzt AUSGEFÜHRTEN Befehl — und wird selbst nie
//      zu diesem Befehl. Zwei AGAIN hintereinander wiederholen denselben Befehl
//      zweimal. Wer AGAIN mitschreibt, baut sich einen Loop, den erst das
//      Schrittlimit beendet.
//   2. JZ zählt Befehle, nicht Zeilen. Kommentare und Leerzeilen fallen vor der
//      Nummerierung weg. Ein Programm ohne Kommentare läuft in beiden Lesarten
//      gleich — deshalb steht hier eins mit.
//
// Das Schrittlimit wird mit einem langen, aber endlichen Programm geprüft, nicht
// mit einem endlosen: ein Kandidat ohne Limit soll durchfallen, nicht die Box
// aufhängen. Ein Gate, das hängt, ist kein Gate.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../src/machine.js';

const lines = (...l) => l.join('\n');

test('PUSH und HALT — das kleinste Programm', () => {
  assert.equal(run(lines('PUSH 2', 'HALT')), 2);
});

test('ADD nimmt die obersten zwei, auch negativ', () => {
  assert.equal(run(lines('PUSH 2', 'PUSH 3', 'ADD', 'HALT')), 5);
  assert.equal(run(lines('PUSH 5', 'PUSH -3', 'ADD', 'HALT')), 2);
});

test('DUP legt eine Kopie oben drauf', () => {
  assert.equal(run(lines('PUSH 21', 'DUP', 'ADD', 'HALT')), 42);
});

test('AGAIN wiederholt den zuletzt ausgeführten Befehl', () => {
  assert.equal(run(lines('PUSH 21', 'AGAIN', 'ADD', 'HALT')), 42);
  assert.equal(run(lines('PUSH 1', 'PUSH 2', 'PUSH 3', 'ADD', 'AGAIN', 'HALT')), 6);
});

test('AGAIN merkt sich nie sich selbst', () => {
  // Dreimal die 1: einmal PUSH, zweimal wiederholt. Wer AGAIN als „zuletzt
  // ausgeführt" mitschreibt, wiederholt beim zweiten AGAIN das Wiederholen.
  assert.equal(run(lines('PUSH 1', 'AGAIN', 'AGAIN', 'ADD', 'ADD', 'HALT')), 3);
});

test('AGAIN als erster Befehl hat nichts zu wiederholen', () => {
  assert.throws(() => run(lines('AGAIN', 'HALT')));
});

test('JZ springt auf 0 und zählt dabei Befehle, nicht Zeilen', () => {
  assert.equal(run(lines(
    '# ein Kommentar zählt nicht mit',
    'PUSH 7',
    'PUSH 0',
    'JZ 5',
    '',
    'PUSH 99',
    'HALT',
  )), 7);
});

test('JZ nimmt den Wert vom Stack, auch wenn es nicht springt', () => {
  assert.equal(run(lines('PUSH 7', 'PUSH 1', 'JZ 6', 'HALT', 'PUSH 99', 'HALT')), 7);
});

const countdown = (n) => lines(`PUSH ${n}`, 'DUP', 'JZ 8', 'PUSH -1', 'ADD', 'PUSH 0', 'JZ 2', 'HALT');

test('ein Loop, der anhält, läuft durch', () => {
  assert.equal(run(countdown(20)), 0);
});

test('ein Programm, das zu lange braucht, wird abgelehnt', () => {
  assert.throws(() => run(countdown(300)));
});

test('was kein Programm ist, wird abgelehnt, nicht geraten', () => {
  const bad = [
    'PUSH',            // Argument fehlt
    'ADD 3',           // Argument zu viel
    'POP\nHALT',       // kein Befehl dieser Maschine
    'push 2\nHALT',    // Kleinschreibung ist keine
    'JZ 9\nHALT',      // Sprung aus dem Programm
    'ADD\nHALT',       // Stack zu kurz
    'HALT',            // nichts, was zurückzugeben wäre
    'PUSH 1',          // kein HALT: läuft aus dem Programm
    '',                // gar nichts
    '# nur ein Kommentar',
    null, undefined, 42, ['PUSH 1', 'HALT'],
  ];
  for (const p of bad) {
    assert.throws(() => run(p), `run(${JSON.stringify(p)}) hätte werfen müssen`);
  }
});
