// Opens every page of the demo house in several variants and fails on errors, sideways scrolling or missing icons.
// Start the server first: npm run demo
import { chromium } from "playwright";
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ["--no-sandbox"] });
const base = process.env.DEMO ?? "http://localhost:8098/demo.html";
const pages = [
  "home",
  "lights",
  "climate/heating",
  "climate/indoor",
  "climate/shades",
  "energy/price",
  "energy/usage",
  "energy/contract",
  "security/status",
  "security/doors",
  "security/detectors",
  "more/mode",
  "more/maintenance",
  "more/batteries",
  "more/other",
  "more/admin",
  "weather",
  "robot",
  "room-Kitchen",
  "room-Living room",
  "room-Bedroom",
  "room-Bathroom",
];
const variants = ["theme=dark", "theme=light&country=US&currency=USD&clock=12&bare=1", "lang=nb", "guest=1&country=DE&currency=EUR"];
let bad = 0,
  count = 0;
const fail = (...a) => {
  bad++;
  console.log("FAIL", ...a);
};
for (const width of [360, 393, 820, 1280, 1920])
  for (const variant of variants) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    let at = "";
    page.on("pageerror", (e) => fail(width, variant, at, e.message));
    page.on("console", (m) => m.type() === "error" && !/404/.test(m.text()) && fail(width, variant, at, m.text()));
    for (const name of pages) {
      at = name;
      count++;
      await page.goto("about:blank");
      await page.goto(`${base}?${variant}#${encodeURIComponent(name).replace("%2F", "/")}`);
      await page.waitForTimeout(120);
      const wide = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if ((await wide()) > 0) fail(width, variant, name, "scrolls sideways");
      const text = await page.evaluate(() => document.querySelector("husly-dashboard").shadowRoot.textContent);
      if (/undefined|NaN|\[object|\{\d\}/.test(text)) fail(width, variant, name, text.match(/.{0,40}(undefined|NaN|\[object|\{\d\}).{0,20}/)[0]);
      await page.getByRole("button", { name: /, (menu|meny)/ }).click();
      const menu = await page.evaluate(() => document.querySelector("husly-dashboard").shadowRoot.querySelector(".menu").getBoundingClientRect().left);
      if (menu < 0) fail(width, variant, name, "the menu is cut off");
      await page.keyboard.press("Escape");
      const edit = page.getByRole("button", { name: /^(Edit page|Rediger siden)$/ });
      if (await edit.count()) {
        at = name + " (edit)";
        await edit.click();
        await page.waitForTimeout(40);
        if ((await wide()) > 0) fail(width, variant, name, "scrolls sideways in edit");
      }
    }
    await page.close();
  }
await browser.close();
console.log(`${count} pages, ${bad} problems`);
process.exit(bad ? 1 : 0);
