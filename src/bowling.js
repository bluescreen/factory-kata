function check(rolls) {
  if (!Array.isArray(rolls)) throw new RangeError('Liste von Würfen erwartet');
  for (const r of rolls) {
    if (!Number.isInteger(r) || r < 0 || r > 10) throw new RangeError('unmöglicher Wurf: ' + r);
  }
}

export function score(rolls) {
  check(rolls);
  let total = 0;
  let i = 0;
  for (let frame = 0; frame < 10; frame++) {
    if (rolls[i] == null) throw new RangeError('Spiel unvollständig');
    if (rolls[i] === 10) {
      if (rolls[i + 1] == null || rolls[i + 2] == null) throw new RangeError('Spiel unvollständig');
      total += 10 + rolls[i + 1] + rolls[i + 2];
      i += 1;
      continue;
    }
    if (rolls[i + 1] == null) throw new RangeError('Spiel unvollständig');
    const open = rolls[i] + rolls[i + 1];
    if (open > 10) throw new RangeError('mehr als zehn Pins im Frame');
    if (open === 10) {
      if (rolls[i + 2] == null) throw new RangeError('Spiel unvollständig');
      total += 10 + rolls[i + 2];
    } else {
      total += open;
    }
    i += 2;
  }
  return total;
}
