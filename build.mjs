import { build } from "esbuild";
import { readFileSync } from "node:fs";

const { version } = JSON.parse(readFileSync("package.json", "utf8"));
await build({
  entryPoints: ["src/card.js"],
  bundle: true,
  format: "esm",
  minify: true,
  lineLimit: 500,
  legalComments: "eof",
  loader: { ".woff2": "dataurl" },
  charset: "utf8",
  banner: { js: `// Husly ${version} | MIT | https://github.com/OnlyDrey/husly` },
  outfile: "dist/husly.js",
  logLevel: "info",
});
