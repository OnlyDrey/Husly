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
  const stored = (t = "system") => page.evaluate((k) => window.prefs[k], t);
  const menu = async (item) => {
    await page.locator(".ava").click();
    await page.getByRole("menuitem", { name: item }).click();
    await page.waitForTimeout(100);
  };
  const restart = async (query, h) => {
    await page.goto("about:blank");
    await page.goto(`${base}?${query}#${h}`);
    await page.waitForTimeout(300);
  };
  const corners = [];
  for (const h of [
    "home",
    "lights",
    "climate/heating",
    "energy/price",
    "security/status",
    "more/mode",
    "more/batteries",
    "weather",
    "robot",
    "room-Kitchen",
    "room-Bathroom",
  ]) {
    await go(h);
    const { x, y } = await page.locator(".ava").boundingBox();
    corners.push(`${Math.round(x)},${Math.round(y)}`);
  }
  check("profile picture has the same place on every page", new Set(corners).size, 1);

  await go("home");
  check("an unlocked lock gives an alert", /Shed unlocked/.test(await text()), true);
  await menu("Edit page");
  await button("Hide Laundry").click();
  await page.getByRole("switch", { name: "Show alert: Open doors and windows" }).click();
  check("room and alert are stored", await stored(), { hiddenRooms: { Laundry: true }, alertsOff: { doors: true } });
  await button("Done").click();
  check("room and alert are gone", /Laundry|window open|windows open/.test((await text()).replace(/Laundry is hidden/, "")), false);

  await go("security/status");
  await menu("Edit page");
  await button("Hide Shed").click();
  await button("Done").click();
  await page.evaluate(() => (location.hash = "home"));
  await page.waitForTimeout(150);
  check("hiding a lock also removes its alert", /Shed unlocked/.test(await text()), false);

  await go("security/status");
  await menu("Edit page");
  await button("Hide Patio door").click();
  await button("Done").click();
  check("a lock found automatically can be hidden", (await text()).replace(/Patio door is hidden/, "").includes("Patio door"), false);
  await menu(/Hidden/);
  await button("Show Patio door").click();
  check("and shown again", (await stored()).hidden, { "lock.patio_door": false });

  for (const h of [
    "home",
    "lights",
    "climate/heating",
    "energy/price",
    "security/status",
    "more/mode",
    "more/maintenance",
    "more/batteries",
    "more/other",
    "more/admin",
    "room-Kitchen",
  ]) {
    await go(h);
    await menu("Edit page");
    await button("Add section").click();
    await page.getByRole("textbox", { name: "Name" }).fill("Pets");
    await button("paw").click();
    await button("Next").click();
    await page.getByRole("searchbox").fill("shed");
    await button("Add Shed").click();
    await page.getByRole("searchbox").fill("floor lamp");
    await button("Add Floor lamp").click();
    await button("Close").click();
    await button("Done").click();
    const [[key, value]] = Object.entries((await stored()).sections);
    check(
      `own section on ${h}`,
      [key.split("|")[0], value, await page.locator(".own").count()],
      [h, { name: "Pets", items: ["lock.shed", "light.living_floor_lamp"], icon: "mdi:paw" }, 1],
    );
  }
  const before = await page.evaluate(() => JSON.stringify(window.prefs.system));
  await restart(`system=${encodeURIComponent(before)}`, "room-Kitchen");
  check("own sections are there after a restart", await page.locator(".own .light").count(), 1);

  await go("home");
  await menu("Edit page");
  const sw = (n) => page.getByRole("switch", { name: "Show alert: " + n, exact: true });
  await button(/^Open doors and windows/).click();
  await sw("Kitchen window, Kitchen").click();
  await button(/^Smoke, water and gas/).click();
  await sw("Leak, Laundry")
    .or(page.getByRole("switch", { name: /Leak sensor, Laundry/ }))
    .first()
    .click();
  check("turning off a smoke or leak alert asks first", (await stored()).alertsOff, { "binary_sensor.kitchen_window": true });
  await button("Cancel").click();
  await button("Done").click();
  check("the rest of the type is still shown, with the room", /Door sensor, Laundry open/.test(await text()), true);
  await go("security/status");
  check(
    "the door sensor in a lock is a door",
    await page.evaluate(() => document.querySelector("husly-dashboard").doors().includes("binary_sensor.front_door_door")),
    true,
  );
  await menu("Edit page");
  await button("Move Alarm down").click();
  await button("Move Alarm down").click();
  check("the alarm can be placed last", (await stored()).lister["security-groups"], ["locks", "garage", "alarm"]);

  await go("room-Kitchen");
  await menu("Edit page");
  await page.getByRole("switch", { name: "Show Trend" }).click();
  await button("Done").click();
  check("a section in a room can be hidden", /Trend/.test(await text()), false);

  await go("security/status");
  await menu("Edit page");
  await button(/^Change name or room, Front door/).click();
  await page.getByRole("textbox", { name: "Name" }).first().fill("Main door");
  await button("star outline").or(button("star-outline")).first().click();
  await button("Save").click();
  check("name and icon are stored", (await stored()).overrides, { "lock.front_door": { name: "Main door", icon: "mdi:star-outline" } });

  await restart(`guest=1&system=${encodeURIComponent('{"hidden":{"light.hall_ceiling":true},"rooms":["Kitchen"]}')}`, "home");
  await menu("Edit page");
  await button("Hide Garage").click();
  check(
    "other users only store their own changes",
    [await stored("user"), await stored()],
    [{ hiddenRooms: { Garage: true } }, { hidden: { "light.hall_ceiling": true }, rooms: ["Kitchen"] }],
  );
  await restart(`guest=1&config=${encodeURIComponent('{"edit":"admin"}')}`, "home");
  await page.locator(".ava").click();
  check("edit: admin removes Edit for others", await page.getByRole("menuitem", { name: "Edit page" }).count(), 0);
  await page.close();
}
await browser.close();
console.log(bad ? `${bad} failed` : "all passed");
process.exit(bad ? 1 : 0);
