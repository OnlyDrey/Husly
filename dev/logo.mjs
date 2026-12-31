// Draws docs/images/icon.png and the two logos from docs/images/icon.svg
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const b = await chromium.launch({ executablePath: process.env.CHROME, args: ["--no-sandbox"] });
const p = await b.newPage({ viewport: { width: 1200, height: 512 } });
const icon = readFileSync("docs/images/icon.svg", "utf8"),
  font = readFileSync("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2").toString("base64");
await p.setContent(`<style>body{margin:0}svg{display:block;width:512px}</style>${icon}`);
await p.screenshot({ path: "docs/images/icon.png", clip: { x: 0, y: 0, width: 512, height: 512 }, omitBackground: true });
for (const [name, ink] of [
  ["light", "#10202f"],
  ["dark", "#e8eef5"],
]) {
  await p.setContent(
    `<style>@font-face{font-family:I;src:url(data:font/woff2;base64,${font});font-weight:100 900}body{margin:0;display:inline-flex;align-items:center;gap:44px;padding:8px 24px 8px 8px}svg{width:220px}b{font:680 190px/1 I;letter-spacing:-.045em;color:${ink}}</style>${icon}<b>Husly</b>`,
  );
  await p.evaluate(() => document.fonts.ready);
  const { width, height } = await p.evaluate(() => {
    const r = document.body.getBoundingClientRect();
    return { width: r.width, height: r.height };
  });
  await p.screenshot({ path: `docs/images/logo-${name}.png`, clip: { x: 0, y: 0, width, height }, omitBackground: true });
}
await b.close();
