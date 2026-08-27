import { test } from 'node:test';
import assert from 'node:assert';
import { isPalindrome } from '../src/palindrome.js';

test('basic palindrome cases', () => {
  assert.strictEqual(isPalindrome('A man, a plan, a canal: Panama'), true);
  assert.strictEqual(isPalindrome('race a car'), false);
  assert.strictEqual(isPalindrome('0P'), false);
});

test('edge cases', () => {
  assert.strictEqual(isPalindrome(''), true);
  assert.strictEqual(isPalindrome('a'), true);
  assert.strictEqual(isPalindrome('ab'), false);
  assert.strictEqual(isPalindrome('aa'), true);
});

test('only punctuation and spaces', () => {
  assert.strictEqual(isPalindrome(' '), true);
  assert.strictEqual(isPalindrome('.,!?'), true);
  assert.strictEqual(isPalindrome('  .  '), true);
});

test('with numbers', () => {
  assert.strictEqual(isPalindrome('12321'), true);
  assert.strictEqual(isPalindrome('1a2b2a1'), true);
  assert.strictEqual(isPalindrome('1a2b3a1'), false);
});

test('mixed case and punctuation', () => {
  assert.strictEqual(isPalindrome("Madam, I'm Adam"), true);
  assert.strictEqual(isPalindrome('Was it a car or a cat I saw?'), true);
  assert.strictEqual(isPalindrome('Hello, World!'), false);
});
