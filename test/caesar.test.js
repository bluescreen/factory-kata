import { test } from 'node:test';
import assert from 'node:assert';
import { encode, decode } from '../src/caesar.js';

test('encode: basic shift', () => {
  assert.strictEqual(encode('abc', 1), 'bcd');
});

test('encode: wraps around at z', () => {
  assert.strictEqual(encode('xyz', 1), 'yza');
});

test('encode: preserves uppercase', () => {
  assert.strictEqual(encode('ABC', 1), 'BCD');
});

test('encode: preserves mixed case', () => {
  assert.strictEqual(encode('AbC', 1), 'BcD');
});

test('encode: passes through non-letters', () => {
  assert.strictEqual(encode('a b c!', 1), 'b c d!');
});

test('encode: handles digits and punctuation', () => {
  assert.strictEqual(encode('123!@#abc', 1), '123!@#bcd');
});

test('decode: inverts encode', () => {
  const text = 'Hello, World!';
  const shifted = encode(text, 3);
  assert.strictEqual(decode(shifted, 3), text);
});

test('shift of 0: no-op', () => {
  const text = 'Test String';
  assert.strictEqual(encode(text, 0), text);
});

test('shift of 26: no-op (full rotation)', () => {
  const text = 'Test String';
  assert.strictEqual(encode(text, 26), text);
});

test('shift of -26: no-op (negative full rotation)', () => {
  const text = 'Test String';
  assert.strictEqual(encode(text, -26), text);
});

test('large positive shift: equivalent to modulo', () => {
  assert.strictEqual(encode('abc', 27), encode('abc', 1));
  assert.strictEqual(encode('abc', 52), encode('abc', 0));
});

test('negative shift: equivalent to decode', () => {
  assert.strictEqual(encode('bcd', -1), 'abc');
  assert.strictEqual(encode('Hello', -3), decode('Hello', 3));
});

test('empty string', () => {
  assert.strictEqual(encode('', 5), '');
});

test('round-trip: encode then decode recovers original', () => {
  const texts = ['', 'a', 'ABC', 'Hello, World!', '123!@#abc', 'The quick brown fox'];
  const shifts = [0, 1, 13, 25, -5, 100, -27];
  
  for (const text of texts) {
    for (const shift of shifts) {
      assert.strictEqual(decode(encode(text, shift), shift), text, 
        `Failed for text="${text}" shift=${shift}`);
    }
  }
});

test('case preservation across all shifts', () => {
  for (let shift = -26; shift <= 52; shift++) {
    const encoded = encode('AaBbCc', shift);
    const positions = [0, 2, 4];
    for (const pos of positions) {
      assert.strictEqual(encoded[pos], encoded[pos].toUpperCase(), 
        `Position ${pos} lost uppercase at shift=${shift}`);
      assert.strictEqual(encoded[pos + 1], encoded[pos + 1].toLowerCase(), 
        `Position ${pos + 1} lost lowercase at shift=${shift}`);
    }
  }
});
