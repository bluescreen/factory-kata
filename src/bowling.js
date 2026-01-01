// Ausgangszustand. Die Build-Phase ersetzt diese Datei — jede Box anders.
export function score(rolls) {
  return rolls.reduce((a, b) => a + b, 0);
}
