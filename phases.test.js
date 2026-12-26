const { test } = require("node:test");
const assert = require("node:assert/strict");
const phases = require("./phases");
const { sample } = require("./coverage");
test("All 216 configurations spend exactly 144 observations", () => {
  for (let s = 1; s <= 12; s++)
    for (const d of [1, 2, 3, 4, 6, 12])
      for (const m of ["grid", "diagonal", "repeat"]) {
        const a = phases(s, d, m);
        assert.equal(
          a.counts.reduce((x, y) => x + y),
          144,
        );
        assert.equal(a.history.length, d * d);
        assert.equal(a.unique, a.counts.filter(Boolean).length);
      }
});
test("Offset grid with gcd passes per axis visits every cell once", () => {
  for (let s = 1; s <= 12; s++) {
    const d = 12 / sample({ step: s }).cycle;
    assert.equal(phases(s, d, "grid").unique, 144);
    assert.equal(phases(s, d, "diagonal").unique, 144 / d);
    assert.equal(phases(s, d, "repeat").unique, 144 / (d * d));
  }
});
test("The budget rule rejects broken passes", () => {
  assert.throws(() => phases(3, 5, "grid"));
  assert.throws(() => phases(3, 1, "none"));
});
