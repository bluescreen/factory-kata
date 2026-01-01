// Das Gate. Läuft IN der Box, nach der Build-Phase.
//
// Die Testdatei IST die Spezifikation — die Aufgabenzeile sagt, was gebaut
// werden soll, diese Datei sagt, was das heißt. Die subtraktive Schreibweise
// steht bewusst als eigener Fall da: sie ist die Stelle, an der eine naive
// Tabelle durchfällt, und genau dafür gibt es Best-of-N.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toRoman, fromRoman } from '../src/roman.js';

test('schreibt die Grundzahlen', () => {
  assert.equal(toRoman(1), 'I');
  assert.equal(toRoman(5), 'V');
  assert.equal(toRoman(10), 'X');
  assert.equal(toRoman(50), 'L');
  assert.equal(toRoman(1000), 'M');
});

test('nutzt subtraktive Schreibweise', () => {
  assert.equal(toRoman(4), 'IV');
  assert.equal(toRoman(9), 'IX');
  assert.equal(toRoman(40), 'XL');
  assert.equal(toRoman(90), 'XC');
  assert.equal(toRoman(400), 'CD');
  assert.equal(toRoman(900), 'CM');
});

test('schreibt zusammengesetzte Zahlen', () => {
  assert.equal(toRoman(14), 'XIV');
  assert.equal(toRoman(1990), 'MCMXC');
  assert.equal(toRoman(2024), 'MMXXIV');
  assert.equal(toRoman(3999), 'MMMCMXCIX');
});

test('liest römische Zahlen zurück', () => {
  assert.equal(fromRoman('I'), 1);
  assert.equal(fromRoman('IV'), 4);
  assert.equal(fromRoman('MCMXC'), 1990);
  assert.equal(fromRoman('MMMCMXCIX'), 3999);
});

test('ist ein Round-Trip über den ganzen Bereich', () => {
  for (let n = 1; n <= 3999; n++) assert.equal(fromRoman(toRoman(n)), n);
});

test('lehnt Zahlen außerhalb 1 bis 3999 ab', () => {
  assert.throws(() => toRoman(0), RangeError);
  assert.throws(() => toRoman(4000), RangeError);
  assert.throws(() => toRoman(1.5), RangeError);
});

test('lehnt kaputte Ziffernfolgen ab', () => {
  assert.throws(() => fromRoman('IIII'));
  assert.throws(() => fromRoman('IC'));
  assert.throws(() => fromRoman('Hallo'));
});
