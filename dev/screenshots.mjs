// Takes the pictures in docs/images from the demo house. Start the server first: npm run demo
import { chromium } from "playwright";
const b = await chromium.launch({ executablePath: process.env.CHROME, args: ["--no-sandbox"] });
const shot = async (file, width, height, query, hash, act) => {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: width < 600 ? 2 : 1.5, reducedMotion: "reduce" });
  await p.goto(`http://localhost:8098/demo.html?${query}#${hash}`);
  await p.waitForTimeout(900);
  if (act) {
    await act(p);
    await p.waitForTimeout(400);
  }
  await p.screenshot({ path: `docs/images/${file}.png` });
  await p.close();
};
const big = [1440, 900],
  phone = [393, 852];
await shot("home-dark", ...big, "theme=dark", "home");
await shot("home-light", ...big, "theme=light", "home");
await shot("heating", ...big, "theme=dark", "climate/heating");
await shot("shades", ...big, "theme=light", "climate/shades");
await shot("energy", ...big, "theme=dark", "energy/price");
await shot("security", ...big, "theme=dark", "security/status");
await shot("room", ...big, "theme=dark", "room-Kitchen");
await shot("appliance", ...big, "theme=dark", "room-Kitchen", (p) =>
  p
    .getByRole("button", { name: /^Dishwasher/ })
    .first()
    .click(),
);
await shot("edit", ...big, "theme=dark", "room-Kitchen", async (p) => {
  await p.locator(".ava").click();
  await p.getByRole("menuitem", { name: "Edit page" }).click();
});
for (const [f, h] of [
  ["phone-home", "home"],
  ["phone-climate", "climate/indoor"],
  ["phone-energy", "energy/price"],
  ["phone-room", "room-Kitchen"],
])
  await shot(f, ...phone, "theme=dark", h);
await b.close();
