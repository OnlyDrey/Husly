// every text used in the code must exist in each language file, and nothing should be left over
const fs = require("fs"),
  { parse } = require("@babel/parser"),
  T = require("@babel/traverse").default;
const used = new Set();
for (const f of ["src/card.js", "src/tables.js"]) {
  T(parse(fs.readFileSync(f, "utf8"), { sourceType: "module" }), {
    CallExpression(p) {
      if (p.node.callee.name === "msg") {
        const a = p.node.arguments[0];
        if (a.type !== "StringLiteral") console.log("dynamic key", f, a.loc.start.line);
        else used.add(a.value);
      }
    },
  });
}
const nb = Object.keys(
  eval(
    "(" +
      fs
        .readFileSync("src/i18n/nb.js", "utf8")
        .replace(/^[\s\S]*?export default/, "")
        .replace(/;\s*$/, "") +
      ")",
  ),
);
console.log(
  "missing",
  [...used].filter((k) => !nb.includes(k)),
  "unused",
  nb.filter((k) => !used.has(k)),
);
// a local variable must never hide an imported function
{
  const names = new Set();
  const a = parse(fs.readFileSync("src/card.js", "utf8"), { sourceType: "module" });
  T(a, {
    ImportSpecifier(p) {
      names.add(p.node.local.name);
    },
  });
  T(a, {
    Scope(p) {
      if (p.isProgram()) return;
      for (const n of Object.keys(p.scope.bindings)) if (names.has(n)) console.log("shadowed import", n, p.node.loc.start.line);
    },
  });
}

// {sub} is the minor unit of the currency and must stand alone, not inside a word
const glued = [
  ...require("fs")
    .readFileSync("src/i18n/nb.js", "utf8")
    .matchAll(/.*(\p{L}\{sub\}|\{sub\}\p{L}).*/gu),
].map((m) => m[0]);
if (glued.length) {
  console.log("{sub} inside a word", glued);
  process.exitCode = 1;
}
