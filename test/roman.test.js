import { test } from 'node:test';
import assert from 'node:assert';
import { toRoman, fromRoman } from '../src/roman.js';

test('toRoman: valid cases', () => {
  assert.strictEqual(toRoman(1), 'I');
  assert.strictEqual(toRoman(4), 'IV');
  assert.strictEqual(toRoman(9), 'IX');
  assert.strictEqual(toRoman(27), 'XXVII');
  assert.strictEqual(toRoman(49), 'XLIX');
  assert.strictEqual(toRoman(58), 'LVIII');
  assert.strictEqual(toRoman(1994), 'MCMXCIV');
  assert.strictEqual(toRoman(3999), 'MMMCMXCIX');
});

test('toRoman: invalid input', () => {
  assert.throws(() => toRoman(0), /must be an integer between 1 and 3999/);
  assert.throws(() => toRoman(-1), /must be an integer between 1 and 3999/);
  assert.throws(() => toRoman(4000), /must be an integer between 1 and 3999/);
  assert.throws(() => toRoman(3.5), /must be an integer between 1 and 3999/);
  assert.throws(() => toRoman(NaN), /must be an integer between 1 and 3999/);
  assert.throws(() => toRoman('5'), /must be an integer between 1 and 3999/);
});

test('fromRoman: valid cases', () => {
  assert.strictEqual(fromRoman('I'), 1);
  assert.strictEqual(fromRoman('IV'), 4);
  assert.strictEqual(fromRoman('IX'), 9);
  assert.strictEqual(fromRoman('XXVII'), 27);
  assert.strictEqual(fromRoman('XLIX'), 49);
  assert.strictEqual(fromRoman('LVIII'), 58);
  assert.strictEqual(fromRoman('MCMXCIV'), 1994);
  assert.strictEqual(fromRoman('MMMCMXCIX'), 3999);
});

test('fromRoman: invalid input', () => {
  assert.throws(() => fromRoman(''), /must be a non-empty string/);
  assert.throws(() => fromRoman('abc'), /contains invalid characters/);
  assert.throws(() => fromRoman('i'), /contains invalid characters/);
  assert.throws(() => fromRoman('IIII'), /canonical form/);
  assert.throws(() => fromRoman('VV'), /canonical form/);
  assert.throws(() => fromRoman('IC'), /canonical form/);
  assert.throws(() => fromRoman('IL'), /canonical form/);
  assert.throws(() => fromRoman('VX'), /canonical form/);
  assert.throws(() => fromRoman('LL'), /canonical form/);
  assert.throws(() => fromRoman('DD'), /canonical form/);
  assert.throws(() => fromRoman('MMMM'), /outside valid range/);
});

test('round-trip: toRoman then fromRoman', () => {
  const values = [1, 4, 9, 27, 49, 58, 100, 500, 1000, 1994, 3999];
  for (const n of values) {
    assert.strictEqual(fromRoman(toRoman(n)), n);
  }
});

test('round-trip: fromRoman then toRoman', () => {
  const numerals = ['I', 'IV', 'IX', 'XXVII', 'XLIX', 'LVIII', 'C', 'D', 'M', 'MCMXCIV', 'MMMCMXCIX'];
  for (const s of numerals) {
    assert.strictEqual(toRoman(fromRoman(s)), s);
  }
});

test('comprehensive range 1..3999', () => {
  for (let n = 1; n <= 3999; n++) {
    const roman = toRoman(n);
    const decoded = fromRoman(roman);
    assert.strictEqual(decoded, n, `Failed round-trip for ${n}`);
  }
});
