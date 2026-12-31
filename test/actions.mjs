// Taps through the demo house and checks which services are called. Start the server first: npm run demo
import { chromium } from "playwright";
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ["--no-sandbox"] });
const base = process.env.DEMO ?? "http://localhost:8098/demo.html";
let bad = 0;
const check = (name, got, want) => {
  const g = JSON.stringify(got),
    w = JSON.stringify(want),
    ok = g === w;
  bad += !ok;
  console.log(ok ? "ok  " : "FAIL", name, ok ? "" : `\n  got  ${g}\n  want ${w}`);
};
for (const width of [393, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: 950 }, reducedMotion: "reduce" });
  page.on("pageerror", (e) => check("error " + e.message, 1, 0));
  const go = async (h) => {
    await page.goto("about:blank");
    await page.goto(`${base}?theme=dark#${h}`);
    await page.waitForTimeout(300);
  };
  const button = (name) => page.getByRole("button", { name }).first();
  const calls = () => page.evaluate(() => window.calls.splice(0).map(([d, s, x, t]) => [`${d}.${s}`, x, t?.entity_id]));
  const text = () => page.evaluate(() => document.querySelector("husly-dashboard").shadowRoot.textContent);
  console.log(width);
  await go("security/status");
  await button(/Unlock/).click();
  check("unlock asks first", await calls(), []);
  await page.getByRole("button", { name: "Unlock", exact: true }).last().click();
  check("unlock after confirming", await calls(), [["lock.unlock", {}, "lock.front_door"]]);
  await button("Away").click();
  check("arming asks first", await calls(), []);
  await page.getByRole("button", { name: "Turn on", exact: true }).last().click();
  check("arm away", await calls(), [["alarm_control_panel.alarm_arm_away", {}, "alarm_control_panel.home"]]);
  await go("climate/shades");
  await button(/^Close all/).click();
  await page.waitForTimeout(900);
  check("close all", await calls(), [["cover.close_cover", {}, ["cover.bedroom_blind", "cover.nursery_blind", "cover.office_blind"]]]);
  await button(/^Open all/).click();
  await page.waitForTimeout(900);
  check("open all, partly", await calls(), [
    ["cover.set_cover_position", { position: 75 }, ["cover.bedroom_blind", "cover.nursery_blind", "cover.office_blind"]],
  ]);
  await go("climate/heating");
  await button("Cool").click();
  check("heat pump to cool", await calls(), [["climate.set_hvac_mode", { hvac_mode: "cool" }, "climate.living"]]);
  await go("lights");
  await button(/Turn off indoors/).click();
  check("turn off indoors asks first", await calls(), []);
  await page.getByRole("button", { name: "Turn off", exact: true }).last().click();
  await page.waitForTimeout(100);
  check("outdoor lights are left on", JSON.stringify(await calls()).includes("light.garden"), false);
  await go("more/mode");
  await button("Guests").click();
  check("house mode", await calls(), [["input_select.select_option", { option: "Guests" }, "input_select.house_mode"]]);
  await button("Movie night").click();
  check("scene", await calls(), [["scene.turn_on", {}, "scene.movie_night"]]);
  await go("more/maintenance");
  await button("Done").click();
  await page.waitForTimeout(100);
  check("maintenance done", (await calls())[0]?.[0], "input_datetime.set_datetime");
  await go("room-Kitchen");
  await (width < 700 ? page.locator(".row .grow", { hasText: "Dishwasher" }).first() : button(/^Dishwasher/)).click();
  await page.waitForTimeout(300);
  check("appliance dialog", /Eco 50/i.test(await text()), true);
  await go("home");
  await button(/Alex|Profile|menu/i).click();
  await page.waitForTimeout(150);
  check("profile menu", /Edit Home/.test(await text()), true);
  await go("home");
  await button("Edit").click();
  await page.waitForTimeout(100);
  check("edit home", /Done/.test(await text()), true);
  await page.close();
}
await browser.close();
console.log(bad ? `${bad} failed` : "all passed");
process.exit(bad ? 1 : 0);
