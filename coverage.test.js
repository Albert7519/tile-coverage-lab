const test = require("node:test");
const assert = require("node:assert/strict");
const { sample } = require("./coverage");
test("step three sees sixteen positions in a twelve-by-twelve tile", () => {
  const r = sample();
  assert.equal(r.unique, 16);
  assert.equal(r.cycle, 4);
  assert.equal(r.counts[0], 9);
});
test("a coprime step covers a full square", () => {
  for (const step of [1, 5, 7, 11]) assert.equal(sample({ step }).unique, 144);
});
test("narrow strips revisit positions even at step one", () => {
  assert.equal(sample({ step: 1, rows: 4, cols: 36 }).unique, 48);
});
test("closed form matches direct counting", () => {
  for (let period = 2; period <= 18; period++)
    for (let step = 1; step <= 16; step++)
      for (const [rows, cols] of [
        [12, 12],
        [9, 16],
        [6, 24],
        [4, 36],
      ]) {
        const r = sample({ period, rows, cols, step, offset: -7 });
        assert.equal(r.counts.filter((x) => x > 0).length, r.unique);
        assert.equal(r.visits.filter((x) => x.first).length, r.unique);
        assert.equal(
          r.counts.reduce((a, b) => a + b),
          rows * cols,
        );
      }
});
test("moving the origin changes the cells but keeps coverage", () => {
  const a = sample(),
    b = sample({ offset: 1 });
  assert.notDeepEqual(a.counts, b.counts);
  assert.equal(a.unique, b.unique);
});
test("invalid sizes and steps fail", () => {
  for (const step of [0, -2, 0.5, 1000, NaN])
    assert.throws(() => sample({ step }), RangeError);
});
