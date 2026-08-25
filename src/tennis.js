const NAMES = ['Love', 'Fifteen', 'Thirty', 'Forty'];

function check(p) {
  if (!Number.isInteger(p) || p < 0) throw new RangeError('Punktzahl erwartet');
  return p;
}

export function score(p1, p2) {
  check(p1);
  check(p2);
  if (p1 >= 3 && p2 >= 3) {
    if (p1 === p2) return 'Deuce';
    if (Math.abs(p1 - p2) === 1) return 'Advantage Player ' + (p1 > p2 ? 1 : 2);
    return 'Win for Player ' + (p1 > p2 ? 1 : 2);
  }
  if (p1 >= 4 || p2 >= 4) return 'Win for Player ' + (p1 > p2 ? 1 : 2);
  if (p1 === p2) return NAMES[p1] + '-All';
  return NAMES[p1] + '-' + NAMES[p2];
}
