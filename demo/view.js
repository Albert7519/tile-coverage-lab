function render() {
  const rows = +$("shape").value,
    cols = 144 / rows,
    step = +$("step").value,
    offset = +$("origin").value;
  const r = Coverage.sample({ rows, cols, step, offset });
  const block = (x, y, p, color) =>
    `<rect x="${x}" y="${y}" width="${p - 1.7}" height="${p - 1.7}" rx="1" fill="${color}"/>`;
  const mint = "#a3edbd",
    amber = "#efb980",
    empty = "#344138";
  let html =
    '<g fill="#cfdbd3" font-size="18"><text x="26" y="25">Sample order</text><text x="370" y="25">Observed positions</text></g>';
  const pitch = Math.min(18, 284 / cols);
  for (const t of r.visits)
    html += block(
      144 + (t.x - cols / 2) * pitch,
      160 + (t.y - rows / 2) * pitch,
      pitch,
      t.first ? mint : amber,
    );
  r.counts.forEach((n, i) => {
    html += block(
      370 + (i % 12) * 18,
      52 + Math.floor(i / 12) * 18,
      18,
      n ? mint : empty,
    );
  });
  $("pattern").innerHTML = html;
  $("pattern").setAttribute(
    "aria-label",
    r.unique + " distinct cells reached by 144 samples",
  );
  write("unique", r.unique);
  write("duplicates", 144 - r.unique);
  write("share", fmt(r.unique / 1.44, 1) + "%");
  write("stride", step);
  write("shift", offset);
  write(
    "conclusion",
    `Each axis repeats after ${r.cycle} step${r.cycle === 1 ? "" : "s"}. This grid covers ${Math.min(rows, r.cycle)} distinct rows and ${Math.min(cols, r.cycle)} distinct columns.`,
  );
}
for (const k of ["step", "origin", "shape"]) $(k).oninput = render;
$("reset").onclick = () => {
  $("step").value = 3;
  $("origin").value = 0;
  $("shape").value = 12;
  render();
};
render();
