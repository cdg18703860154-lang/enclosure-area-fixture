const steps = [[-1, 0], [1, 0], [0, -1], [0, 1]];

export function evaluateEnclosure(rows) {
  if (!Array.isArray(rows) || typeof rows[0] !== 'string' || rows[0].length === 0) {
    throw new TypeError('Expected a nonempty rectangular board');
  }

  const height = rows.length;
  const width = rows[0].length;
  if (rows.some(row => typeof row !== 'string' || row.length !== width)) {
    throw new TypeError('Expected a rectangular board');
  }

  const tiles = rows.join('');
  if (!/^[.H#~AT]+$/.test(tiles)) {
    throw new TypeError('Expected only meadow, horse, fence, water, apricot or thorn');
  }

  const horse = tiles.indexOf('H');
  if (horse === -1 || tiles.lastIndexOf('H') !== horse) {
    throw new TypeError('Expected exactly one horse');
  }

  const reachable = new Set([horse]);
  const pending = [horse];
  let enclosed = true;
  let apricots = 0;
  let thorns = 0;

  while (pending.length > 0) {
    const cell = pending.pop();
    const row = Math.floor(cell / width);
    const column = cell % width;
    if (row === 0 || row === height - 1 || column === 0 || column === width - 1) {
      enclosed = false;
    }

    if (tiles[cell] === 'A') apricots += 1;
    if (tiles[cell] === 'T') thorns += 1;

    for (const [rowStep, columnStep] of steps) {
      const nextRow = row + rowStep;
      const nextColumn = column + columnStep;
      if (nextRow < 0 || nextRow >= height || nextColumn < 0 || nextColumn >= width) {
        continue;
      }

      const next = nextRow * width + nextColumn;
      if (reachable.has(next) || tiles[next] === '#' || tiles[next] === '~') {
        continue;
      }

      reachable.add(next);
      pending.push(next);
    }
  }

  const area = reachable.size;
  const score = enclosed ? area + 4 * apricots - 2 * thorns : null;
  return { enclosed, area, apricots, thorns, score };
}
