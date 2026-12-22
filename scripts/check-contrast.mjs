// WCAG contrast audit for the Blueprint token pairs. Run: node scripts/check-contrast.mjs
import fs from "node:fs";

// Read the RGB triplets straight from the stylesheet so the audit can't drift from it.
const css = fs.readFileSync(new URL("../src/app/(blueprint)/v2/globals.css", import.meta.url), "utf8");
const block = (selector) =>
  Object.fromEntries(
    [...css.split(selector + " {")[1].split("}")[0].matchAll(/--c-(\w+):\s*(\d+) (\d+) (\d+)/g)].map((m) => [m[1], m.slice(2).map(Number)]),
  );
const tokens = { light: block(":root"), dark: block(".dark") };
const lum = (rgb) => {
  const [r, g, b] = rgb.map((c) => c / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
let failed = false;
for (const [theme, t] of Object.entries(tokens)) {
  for (const fg of ["ink", "pencil", "redline"]) {
    const r = ratio(t[fg], t.sheet);
    const ok = r >= 4.5;
    if (!ok) failed = true;
    console.log(`${theme.padEnd(5)} ${fg.padEnd(8)} on sheet: ${r.toFixed(2)}:1 ${ok ? "PASS" : "FAIL"}`);
  }
}
process.exit(failed ? 1 : 0);
