const POINTS = ['Love', 'Fifteen', 'Thirty', 'Forty'];

export function score(p1, p2) {
  if (!Number.isInteger(p1) || !Number.isInteger(p2) || p1 < 0 || p2 < 0) {
    throw new RangeError('points must be non-negative whole numbers');
  }

  const gap = Math.abs(p1 - p2);
  const leader = p1 === p2 ? 0 : p1 > p2 ? 1 : 2;
  const low = Math.min(p1, p2);

  // Plain phase: nobody has reached four points and it is not yet deuce.
  if (low < 3 && Math.max(p1, p2) < 4) {
    if (leader === 0) return `${POINTS[p1]}-All`;
    return `${POINTS[p1]}-${POINTS[p2]}`;
  }

  // From three-all onwards the gap decides, not the point count.
  if (gap === 0) return 'Deuce';
  if (gap === 1) return `Advantage Player ${leader}`;
  return `Win for Player ${leader}`;
}
