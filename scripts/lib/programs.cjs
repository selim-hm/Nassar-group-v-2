// Reads the `const programData = {...}` literal from each program page so the
// OG images and PDF brochures are generated from the same source as the site.
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "../..");
const PROGRAMS_DIR = path.join(ROOT, "src/app/programs");

function extractObject(source, marker) {
  const start = source.indexOf(marker);
  if (start < 0) return null;
  let i = source.indexOf("{", start);
  const open = i;
  let depth = 0;
  let quote = null;
  for (; i < source.length; i++) {
    const c = source[i];
    if (quote) {
      if (c === "\\") { i++; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") { quote = c; continue; }
    if (c === "{") depth++;
    else if (c === "}") { depth--; if (depth === 0) return source.slice(open, i + 1); }
  }
  throw new Error("Unbalanced object for " + marker);
}

function loadPrograms() {
  return fs
    .readdirSync(PROGRAMS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => {
      const file = path.join(PROGRAMS_DIR, d.name, "page.tsx");
      const src = fs.readFileSync(file, "utf8");
      const literal = extractObject(src, "const programData =");
      // eslint-disable-next-line no-new-func
      const data = new Function(`return (${literal});`)();
      return { dir: d.name, route: `/programs/${d.name}`, file, ...data };
    });
}

/** "a | b | c" and "x — y" strings from the data -> clean list items */
function splitFacts(text = "") {
  return String(text)
    .split(/\s*\|\s*|\s+—\s+|؛\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
}

module.exports = { ROOT, loadPrograms, splitFacts };
