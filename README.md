# Tile Coverage Lab

[Explore the live grid](https://albert7519.github.io/projects/tile-coverage/) · [Implementation](coverage.js) · [Tests](coverage.test.js)

How much of a pattern can you observe with 144 samples? Consider a repeated square tile of 12 × 12 cells. Sample a rectangular lattice with a fixed integer step on both axes.

| Sample grid | Step | Positions seen | Repeated observations |
|---|---:|---:|---:|
| 12 × 12 | 1 | 144 | 0 |
| 12 × 12 | 3 | 16 | 128 |
| 12 × 12 | 5 | 144 | 0 |
| 4 × 36 | 1 | 48 | 96 |

For period **p** and step **s**, the axis repeats when a positive multiple of s is divisible by p. Its cycle length is **L = p / gcd(p, s)**. Each axis visits consecutive elements of a cycle. The rectangular grid forms their Cartesian product, so coverage is **min(rows, L) × min(columns, L)**. The origin changes the positions that appear without changing the count.

## Nine passes with the same budget

Suppose the step is fixed at three. Split a single 12 × 12 scan into nine 4 × 4 passes. Starting all nine in the same place visits 16 cells. Moving the origin along the diagonal after each pass reaches **48**. Starting once at every offset in {0, 1, 2} × {0, 1, 2} reaches **144**, each exactly once.

Why does diagonal motion waste two thirds of the samples? Each pass stays in one residue class modulo three on each axis. The diagonal starts only reach classes where those two residues match. Increasing the number of diagonal passes repeats the same three classes.

More generally let d = gcd(12, step). A pass of side 12/d visits each pair with its chosen residues exactly once. Taking every pair of residues in a d × d origin grid fills the tile. The budget is d² × (12/d)² = 144. This assumes repositioning is free and the pattern remains aligned between scans. It says nothing about reconstruction from noisy measurements.

[Enumerate the passes](phases.js) · [Verify all 216 schedules and the divisor rule](phases.test.js)

## Reproduce

Open `index.html` locally. Move the step slider and compare the sample-order grid with the positions actually reached. Use Node.js 22 for tests and Python 3.12 to rebuild the self-contained page.

```sh
node --test
python bundle.py --check
```

After editing, run `python bundle.py`. The tests compare the closed form with enumeration across 1,088 combinations of period, step and shape. This is a standalone geometric sampling study. No external images, data, libraries or network connection are needed. Developed with AI assistance.

中文 · 固定采样数量，在周期图案上改变步长和采样形状，观察有效覆盖率如何变化。
