// Builds the demo house and serves it on http://localhost:8098/demo.html. Rebuilds when a file changes.
import { context } from "esbuild";

const ctx = await context({
  entryPoints: ["dev/demo.js"],
  bundle: true,
  format: "esm",
  loader: { ".woff2": "dataurl" },
  charset: "utf8",
  outdir: "dev/out",
  logLevel: "info",
});
await ctx.watch();
await ctx.serve({ servedir: ".", port: Number(process.env.PORT ?? 8098) });
console.log("http://localhost:8098/demo.html");
