/* A camera samples an infinite plane with a repeating square motif. */
const Coverage = (() => {
  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return a;
  }
  function sample({
    period = 12,
    rows = 12,
    cols = 12,
    step = 3,
    offset = 0,
  } = {}) {
    for (const x of [period, rows, cols, step]) {
      if (!Number.isInteger(x) || x < 1 || x > 256)
        throw new RangeError("Choose an integer from 1 to 256");
    }
    if (!Number.isSafeInteger(offset) || Math.abs(offset) > 10000)
      throw new RangeError("Invalid origin");
    const wrap = (x) => ((x % period) + period) % period;
    const counts = new Uint32Array(period * period),
      visits = [];
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const x = wrap(offset + i * step),
          y = wrap(offset + j * step);
        const index = y * period + x;
        visits.push({ x: i, y: j, index, first: counts[index] === 0 });
        counts[index]++;
      }
    const cycle = period / gcd(period, step);
    const unique = Math.min(rows, cycle) * Math.min(cols, cycle);
    return { cycle, unique, counts, visits };
  }
  return { sample };
})();
if (typeof module !== "undefined") module.exports = Coverage;
