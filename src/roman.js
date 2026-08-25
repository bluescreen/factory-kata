const TABLE = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
  [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
  [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
];

export function toRoman(n) {
  if (!Number.isInteger(n) || n < 1 || n > 3999) throw new RangeError('1 bis 3999');
  let rest = n;
  let out = '';
  for (const [value, sign] of TABLE) {
    while (rest >= value) { out += sign; rest -= value; }
  }
  return out;
}

export function fromRoman(s) {
  if (typeof s !== 'string' || !s) throw new TypeError('römische Zahl erwartet');
  let rest = s;
  let n = 0;
  for (const [value, sign] of TABLE) {
    while (rest.startsWith(sign)) { n += value; rest = rest.slice(sign.length); }
  }
  if (rest.length) throw new RangeError('keine römische Zahl: ' + s);
  // Nur die kanonische Schreibweise gilt: IIII liest sich als 4, schreibt sich
  // aber als IV — also war es keine römische Zahl.
  if (toRoman(n) !== s) throw new RangeError('nicht kanonisch: ' + s);
  return n;
}
