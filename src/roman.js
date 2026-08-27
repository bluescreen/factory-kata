const PAIRS = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

export function toRoman(n) {
  if (!Number.isInteger(n) || n < 1 || n > 3999) {
    throw new Error(`Invalid input: ${n} must be an integer between 1 and 3999`);
  }

  let result = '';
  let remaining = n;

  for (const [value, symbol] of PAIRS) {
    while (remaining >= value) {
      result += symbol;
      remaining -= value;
    }
  }

  return result;
}

export function fromRoman(s) {
  if (typeof s !== 'string' || s.length === 0) {
    throw new Error(`Invalid input: must be a non-empty string`);
  }

  if (!/^[IVXLCDM]+$/.test(s)) {
    throw new Error(`Invalid input: contains invalid characters or lowercase letters`);
  }

  const valueMap = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let result = 0;

  for (let i = 0; i < s.length; i++) {
    const current = valueMap[s[i]];
    const next = i + 1 < s.length ? valueMap[s[i + 1]] : 0;

    if (current < next) {
      result -= current;
    } else {
      result += current;
    }
  }

  if (result < 1 || result > 3999) {
    throw new Error(`Invalid roman numeral: ${s} is outside valid range 1-3999`);
  }

  const encoded = toRoman(result);
  if (encoded !== s) {
    throw new Error(`Invalid roman numeral: ${s} (canonical form is ${encoded})`);
  }

  return result;
}
