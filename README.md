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

## Reproduce

Open `index.html` locally. Move the step slider and compare the sample-order grid with the positions actually reached. Use Node.js 22 for tests and Python 3.12 to rebuild the self-contained page.

```sh
node --test
python bundle.py --check
```

After editing, run `python bundle.py`. The tests compare the closed form with enumeration across 1,088 combinations of period, step and shape. This is a standalone geometric sampling study. No external images, data, libraries or network connection are needed. Developed with AI assistance.

中文 · 固定采样数量，在周期图案上改变步长和采样形状，观察有效覆盖率如何变化。
