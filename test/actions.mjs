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
  // What is being edited is kept between pages, so each test starts without it unless it says otherwise
  await page.addInitScript(() => {
    if (location.protocol !== "about:" && !sessionStorage.keep) Object.keys(localStorage).forEach((k) => k.includes("-draft:") && localStorage.removeItem(k));
  });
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
  await go("energy/meter");
  const bill = (scheme, every) =>
    page.evaluate(
      ([scheme, every]) => {
        const c = document.querySelector("husly-dashboard"),
          t = Array.from({ length: 720 }, (_, i) => ({ d: new Date(2026, 10, 1, i), q: 2, p: every && i % every === 0 ? 2 : null }));
        c._pref = {
          ...c._pref,
          energy: {
            contracts: [
              { from: "2026-11-16", scheme, markup: 0, fixed: 40 },
              { from: "", scheme, markup: 0, fixed: 0 },
            ],
            grid_tariffs: [{ from: "2026-01-01", name: "Grid", energy: 0.1, tiers: [] }],
          },
        };
        c._months.set("2026-11", { t, hours: 720, at: Date.now(), W: c._usageStat, P: c._c.electricity_price });
        const r = c.rate("2026-11-10"),
          b = c.bill(undefined, undefined, "2026-11");
        return (
          b && [
            b.kwh,
            b.estimated,
            Math.abs(b.spot + b.adj - 1440 * (scheme === "norgespris" ? r.norgespris : 2 - 0.9 * (2 - r.threshold))) < 0.01,
            Math.abs(b.grid - 1440 * (0.1 + r.tax + (r.fee ?? 0.0125))) < 0.01,
            c._fixed("2026-11"),
          ]
        );
      },
      [scheme, every],
    );
  check("Norgespris with a price for every other hour", await bill("norgespris", 2), [1440, 360, true, true, 20]);
  check("Norgespris without any prices", await bill("norgespris", 0), [1440, 720, true, true, 20]);
  check("support with a price for every other hour", await bill("support", 2), [1440, 360, true, true, 20]);
  check("support can not be calculated without prices", await bill("support", 0), null);

  const room = (name) => page.locator(".room", { has: page.getByRole("button", { name: `Open ${name}`, exact: true }) }),
    level = (name) => room(name).evaluate((x) => [x.style.getPropertyValue("--v"), x.querySelector(".li").innerText.trim()]),
    set = (l) =>
      page.evaluate((l) => {
        const c = document.querySelector("husly-dashboard"),
          states = { ...c._hass.states };
        for (const [e, state, brightness] of l) states[e] = { ...states[e], state, attributes: { ...states[e].attributes, brightness } };
        c.hass = { ...c._hass, states };
      }, l),
    pull = async (name, by) => {
      await room(name).scrollIntoViewIfNeeded();
      const r = await room(name).boundingBox(),
        x = r.x + r.width * (by > 0 ? 0.05 : 0.95),
        y = r.y + r.height / 2;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x + r.width * by, y, { steps: 5 });
      await page.mouse.up();
      return (await calls()).map(([s, d, e]) => [s, d.brightness_pct, e]);
    };
  await go("home");
  check("a light that is off lowers the level of the room", await level("Bedroom"), ["10%", "10%"]);
  check("the light that is on is dimmed first", await pull("Bedroom", 0.2), [["light.turn_on", 60, ["light.bedroom_reading_light"]]]);
  await page.waitForTimeout(1000);
  check("the others are used when it is not enough", await pull("Bedroom", 0.6), [
    ["light.turn_on", 100, ["light.bedroom_reading_light"]],
    ["light.turn_on", 40, ["light.bedroom_ceiling"]],
  ]);
  await set([["light.garden_wall_lights", "off"]]);
  await page.waitForTimeout(100);
  check("a lamp that can only be on or off has no level", await level("Garden"), ["0%", "On"]);
  check("and the other light can still be dimmed", await pull("Garden", 0.3), [["light.turn_on", 30, ["light.garden_wall_lights"]]]);

  await go("lights");
  await button("Edit page").click();
  await button("Add section").click();
  await page.getByRole("textbox").first().fill("Garden");
  await page.evaluate(() => (sessionStorage.keep = 1));
  await page.reload();
  await page.waitForTimeout(400);
  check("an unfinished change is still there when the page is loaded again", await page.getByRole("textbox").first().inputValue(), "Garden");
  await page.setViewportSize({ width, height: 330 });
  await page.getByRole("textbox").last().focus();
  await page.setViewportSize({ width, height: 260 });
  await page.waitForTimeout(450);
  check(
    "the field is visible above the keyboard",
    await page
      .getByRole("textbox")
      .last()
      .evaluate((x) => x.getBoundingClientRect().top >= 0 && x.getBoundingClientRect().bottom <= innerHeight),
    true,
  );
  await page.setViewportSize({ width, height: 950 });
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  check("and so is Edit", await button("Done").isVisible(), true);
  await button("Done").click();
  await page.reload();
  await page.waitForTimeout(400);
  check("but not when it is finished", await button("Edit page").isVisible(), true);
  await page.evaluate(() => sessionStorage.clear());
  await page.setViewportSize({ width, height: 400 });
  await page.evaluate(() => window.scrollTo(0, 300));
  await page.waitForTimeout(100);
  check(
    "the title and the picture stay in place",
    await page.evaluate(() => [
      window.scrollY > 100,
      document.querySelector("husly-dashboard").shadowRoot.querySelector("main > header").getBoundingClientRect().top,
    ]),
    [true, 0],
  );
  await page.setViewportSize({ width, height: 950 });
  await page.goto("about:blank");
  await page.goto(`${base}?theme=dark&side#home`);
  await page.waitForTimeout(300);
  check(
    "a phone on its side has room for the camera",
    await page.evaluate(() => {
      const c = document.querySelector("husly-dashboard"),
        x = (s) => c.shadowRoot.querySelector(s).getBoundingClientRect();
      return [Math.min(x("nav button").left, x("h1").left) >= 59, x("main > header").right <= innerWidth - 59, c.style.getPropertyValue("--strip-r")];
    }),
    [true, true, "59px"],
  );

  for (const [side, want] of [
    ["left", [59, 14]],
    ["right", [14, 59]],
  ]) {
    await page.goto("about:blank");
    await page.goto(`${base}?theme=dark&side=${side}#home`);
    await page.waitForTimeout(300);
    check(
      `only the side with the camera has room for it: ${side}`,
      await page.evaluate(() => {
        const c = document.querySelector("husly-dashboard"),
          nav = c.shadowRoot.querySelector("nav"),
          px = (k) => parseFloat(c.style.getPropertyValue(k));
        return [nav.getBoundingClientRect().left + px("--sl"), innerWidth - c.getBoundingClientRect().right + px("--sr")];
      }),
      want,
    );
  }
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
    if (item === "Edit page") await button(item).click();
    else {
      await page.locator(".ava").click();
      await page.getByRole("menuitem", { name: item }).click();
    }
    await page.waitForTimeout(100);
  };
  const restart = async (query, h) => {
    await page.goto("about:blank");
    await page.goto(`${base}?${query}#${h}`);
    await page.waitForTimeout(300);
  };
  const corners = [],
    tops = [];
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
    tops.push(
      Math.round(await page.evaluate(() => document.querySelector("husly-dashboard").shadowRoot.querySelector("main > header h1").getBoundingClientRect().top)),
    );
    corners.push(`${Math.round(x)},${Math.round(y)}`);
  }
  check("profile picture has the same place on every page", new Set(corners).size, 1);
  check("titles start at the same height on every page", new Set(tops).size, 1);

  await go("lights");
  await page.locator(".crn .rnd").click();
  check("the pencil starts editing", await page.locator(".fin").count(), 1);
  await page.locator(".fin").click();

  await restart(`system=${encodeURIComponent('{"hidden":{"lock.patio_door":true}}')}`, "more/admin");
  const row = page.locator(".fold .row", { hasText: "Patio door" });
  check("hidden devices start closed", await row.isVisible(), false);
  await page.locator(".fold summary", { hasText: "Hidden" }).click();
  check("and show their room", /Living room/.test(await row.innerText()), true);
  await restart("", "home");

  await go("security/cameras");
  const cams = () => page.locator(".cam").allInnerTexts();
  check("all streams from a camera are shown", (await cams()).sort(), ["Doorbell Clear", "Doorbell Fluent"]);
  await menu("Edit page");
  await button("Hide Doorbell Fluent").click();
  await button("Done").click();
  if (width < 700) check("and one of them can be hidden", await cams(), ["Doorbell Clear"]);

  // What Husly leaves out or guesses can be seen and changed
  await go("room-Hall");
  await menu("Edit page");
  const fold = (t) => page.locator(".fold", { hasText: t }).locator("summary").first();
  await fold("Not shown").click();
  await page.locator(".sub", { hasText: "Doorbell" }).locator("summary").click();
  await button("Show Doorbell Motion").click();
  await button("Done").click();
  check(
    "a sensor that was left out can be shown",
    [(await stored()).shown, /Doorbell Motion/.test(await text())],
    [{ "binary_sensor.doorbell_motion": true }, true],
  );
  await go(width < 700 ? "security/doors" : "security/status");
  await menu("Edit page");
  await fold("Not shown").click();
  await button("Show Paper pickup").click();
  check("a door without a device can be shown", (await stored()).shown, { "binary_sensor.pickup_paper": true });
  check("and becomes a door", await page.evaluate(() => document.querySelector("husly-dashboard").doors().includes("binary_sensor.pickup_paper")), true);
  // Something with more states than locked and unlocked can be placed among the locks
  await go("security/status");
  await menu("Edit page");
  await button("Add device").first().click();
  await button("Add Pet door").click();
  await page.locator(".pick").getByRole("button", { name: "Close", exact: true }).click();
  const guard = () =>
    page.evaluate(() => {
      const c = document.querySelector("husly-dashboard");
      return [c._active("locks").includes("select.pet_door"), c._c.rooms.find((r) => r.name === "Hall").auto.security.includes("select.pet_door")];
    });
  check("a select among the locks is also in its room, and does not count at first", await guard(), [false, true]);
  await page.locator(".sorter .grow, .sorter button", { hasText: "Pet door" }).first().click();
  await page.locator(".tick").getByRole("button", { name: "Open" }).click();
  await page.locator(".appv").getByRole("button", { name: "Save" }).click();
  check("the states that count are chosen", [(await stored()).counts, (await guard())[0]], [{ "select.pet_door": ["Open"] }, true]);
  await button("Done").click();
  await page.getByRole("group", { name: "Pet door" }).getByRole("button", { name: "Closed" }).click();
  check("and the options are buttons", (await calls()).at(-1), ["select.select_option", { option: "Closed" }, "select.pet_door"]);
  // A plug that only measures another device is shown as part of it
  await go("room-Kitchen");
  await menu("Edit page");
  await page.locator(".sorter button", { hasText: "Dishwasher plug" }).first().click();
  await page.getByLabel("Measures the power of").selectOption({ label: "Dishwasher, Kitchen" });
  await page.locator(".appv").getByRole("button", { name: "Save" }).click();
  await button("Done").click();
  check("the plug is linked", Object.values((await stored()).belongs), [{ to: "sensor.dishwasher_status", control: false }]);
  check("and is no longer a device of its own", /Dishwasher plug/.test(await text()), false);
  if (width < 700) check("the power is shown on the dishwasher", /62 W/.test(await text()), true);
  check(
    "it has the name of the dishwasher under Usage, without a switch",
    await page.evaluate(() =>
      document
        .querySelector("husly-dashboard")
        ._energyDevices()
        .filter((x) => /^Dishwasher/.test(x.name))
        .map((x) => [x.name, x.switch ?? null]),
    ),
    [["Dishwasher", null]],
  );
  await menu("Edit page");
  await page.locator(".sorter button", { hasText: "Dishwasher" }).first().click();
  await page.getByLabel("Power is measured by").selectOption({ label: "Nothing" });
  await page.locator(".appv").getByRole("button", { name: "Save" }).click();
  await button("Done").click();
  check("and can be separated again", /Dishwasher plug/.test(await text()), true);

  // Numbers follow the display mode in Home Assistant until something else is chosen
  await restart(`system=${encodeURIComponent('{"sections":{"more/mode|n":{"name":"Costs","items":["input_number.oven_cost"]}}}')}`, "more/mode");
  await page.getByRole("textbox", { name: "Oven cost" }).fill("9,250.50");
  await page.keyboard.press("Enter");
  check("a number can be typed", (await calls()).at(-1), ["input_number.set_value", { value: 9250.5 }, "input_number.oven_cost"]);
  await menu("Edit page");
  await page.locator(".sorter button", { hasText: "Oven cost" }).first().click();
  await button("Plus and minus").click();
  await page.locator(".appv").getByRole("button", { name: "Save" }).click();
  await button("Done").click();
  await page.locator(".step button").last().click();
  check("or changed with plus and minus", (await calls()).at(-1), ["input_number.set_value", { value: 9148.86 }, "input_number.oven_cost"]);

  // Own sections are moved with the same arrows as the other groups
  await restart(`system=${encodeURIComponent('{"sections":{"security/status|a":{"name":"Pets","items":["lock.shed"]}}}')}`, "security/status");
  await menu("Edit page");
  await button("Move Pets up").click();
  await button("Move Pets up").click();
  check("an own section is sorted among the groups", (await stored()).lister["security-groups"], ["alarm", "security/status|a", "locks", "garage"]);
  await restart("", "home");
  await go("lights");
  await menu("Edit page");
  await fold("Turn off indoors").click();
  await page.getByRole("switch", { name: "Turn off indoors: Floor lamp, Living room" }).click();
  check(
    "a light can be left out of Turn off indoors",
    await page.evaluate(() => document.querySelector("husly-dashboard")._inside(["light.living_floor_lamp", "light.living_ceiling"])),
    ["light.living_ceiling"],
  );
  await go("climate/shades");
  await menu("Edit page");
  await fold("Outdoors").click();
  await page.getByRole("switch", { name: "Outdoors: Blind, Office" }).click();
  check("a blind can be moved outdoors", await page.evaluate(() => document.querySelector("husly-dashboard")._outdoor("cover.office_blind")), true);
  await go("more/admin");
  await fold("Sources").click();
  await button("Change Outdoor temperature").click();
  check("a weather service can be the source", await button("Choose Home").count(), 1);
  if (width < 700) {
    await page.getByRole("searchbox").fill("nothing like this");
    const box = await page.locator(".pick").boundingBox();
    check("the picker stays at the top when nothing is found", box.y < 30, true);
    await page.getByRole("searchbox").fill("");
  }
  await button("Choose Kitchen sensor").click();
  check("a source can be chosen", (await stored()).sources, { outdoor_temperature: "sensor.kitchen_temperature" });
  check("and is used", await page.evaluate(() => document.querySelector("husly-dashboard")._c.outdoor_temperature), "sensor.kitchen_temperature");

  await go("energy/usage");
  const usage = () => page.locator(".row.use b").allInnerTexts();
  check("everything that measures power and can be controlled is listed", (await usage()).sort(), [
    "Battery charger",
    "Computer",
    "Dishwasher plug",
    "Fairy lights",
    "Floor heating",
    "Panel heater",
    "Panel heater",
    "Tumble dryer",
    "Washing machine",
  ]);
  check("the whole house and the rest are shown", /4,120 W.*3,161 W.*959 W/s.test(await page.locator(".facts.three").innerText()), true);
  await button("Add device").click();
  await button(/^Add Car charger/).click();
  await page.locator(".pick").getByRole("button", { name: "Close", exact: true }).click();
  check(
    "a sensor without a switch can be added",
    [(await stored()).lister["usage-own"], (await usage()).includes("Car charger")],
    [["sensor.car_charger_power"], true],
  );
  check("kW is converted", /Garage, 1,200 W/.test(await text()), true);
  await menu("Edit page");
  await button("Remove Car charger").click();
  check("and removed", (await stored()).lister["usage-own"], []);
  await button("Hide Panel heater").click();
  await button("Done").click();
  check("a device can be hidden", (await usage()).filter((x) => x === "Panel heater").length, 1);
  await page.goto("about:blank");
  await page.goto(`${base}?bare=1#energy/usage`);
  await page.waitForTimeout(400);
  check("the whole house is found through the Energy settings", await page.locator(".facts.three").count(), 1);

  await go("home");
  const seen = await text();
  check(
    "alerts are counted by type",
    [/1 unlocked/, /2 doors or windows open/].map((r) => r.test(seen)),
    [true, true],
  );
  await button("1 unlocked").click();
  await page.locator(".avis").getByRole("button", { name: "Lock Shed" }).click();
  check("the alert opens what it is about, with controls", await calls(), [["lock.lock", {}, "lock.shed"]]);
  await page.locator(".avis").getByRole("button", { name: "Close", exact: true }).click();
  await button("2 doors or windows open").click();
  check("only the open doors are listed", await page.locator(".avis .row").count(), 2);
  await button("Choose devices").click();
  await page.locator(".avis").getByRole("switch", { name: "Show alert: Kitchen window, Kitchen" }).click();
  await page.locator(".avis").getByRole("button", { name: "Close", exact: true }).click();
  check("the alert only counts chosen devices", /1 door open/.test(await text()), true);
  await go("home");
  await button(/blinds and screens open/).click();
  await button("Close all").click();
  check(
    "all open blinds can be closed from the alert",
    (await calls()).map((c) => c[0]),
    ["cover.close_cover"],
  );
  await go("climate/shades");
  await menu("Edit page");
  await button("Move Outdoor shades down").click();
  check("groups of shades can be moved", (await stored()).lister["shade-groups"], ["blinds", "outdoor_covers"]);
  await button("Hide Awning").click();
  await button("Done").click();
  check("a screen can be hidden", (await text()).replace(/Awning is hidden/, "").includes("Awning"), false);
  await go("lights");
  const lit = () => page.evaluate(() => document.querySelector("husly-dashboard")._active("lights").length);
  const all = await lit();
  await menu("Edit page");
  await button("Hide Night light").click();
  check("a light hidden on Lights is not counted", await lit(), all - 1);
  await go("home");
  await menu("Edit page");
  await button("Hide Laundry").click();
  await page.getByRole("switch", { name: "Show alert: Open doors and windows" }).click();
  check("room and alert are stored", await stored(), { hiddenRooms: { Laundry: true }, alertsOff: { doors: true } });
  await button("Done").click();
  check("room and alert are gone", /Laundry|(door|window|windows|doors) open/.test((await text()).replace(/Laundry is hidden/, "")), false);

  await go("security/status");
  await menu("Edit page");
  await button("Hide Shed").click();
  await button("Done").click();
  await page.evaluate(() => (location.hash = "home"));
  await page.waitForTimeout(150);
  check("hiding a lock also removes its alert", /1 unlocked/.test(await text()), false);

  await go("security/status");
  await menu("Edit page");
  await button("Hide Patio door").click();
  await button("Done").click();
  check("a lock found automatically can be hidden", (await text()).replace(/Patio door is hidden/, "").includes("Patio door"), false);
  await menu(/Hidden/);
  await button("Show Patio door").click();
  await page.getByRole("switch", { name: "Show Patio door on Security" }).click();
  check("a lock can be shown on Security only", (await stored()).hidden, { "lock.patio_door": ["home", "room"] });
  await button("Done").click();
  await page.locator(".pick").getByRole("button", { name: "Close", exact: true }).click();
  const places = [];
  for (const h of ["home", "security/status", "room-Living room"]) {
    await page.evaluate((x) => (location.hash = encodeURI(x)), h);
    await page.waitForTimeout(200);
    places.push(await page.evaluate(() => document.querySelector("husly-dashboard")._c.locks.includes("lock.patio_door")), /Patio door/.test(await text()));
  }
  check("and is only there", places.slice(2, 4).concat(places[0], places[1], places[5]), [true, true, false, false, false]);
  await page.evaluate(() => (location.hash = "home"));
  await menu(/Hidden/);
  await button("Change Patio door").click();
  await button("Show everywhere").click();
  await button("Done").click();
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
  check("the rest of the type is still shown", /1 door open/.test(await text()), true);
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

  const energy = {
    contracts: [
      { from: "", scheme: "support", markup: 5, fixed: 39 },
      { from: "2026-06-01", scheme: "norgespris", fixed: 49 },
    ],
    grid_tariffs: [
      {
        from: "2026-01-01",
        name: "Grid",
        energy: 0.15,
        tiers: [
          [5, 150],
          [10, 250],
        ],
      },
    ],
  };
  await restart(`system=${encodeURIComponent(JSON.stringify({ energy }))}`, "energy/meter");
  check(
    "contracts, tariffs and rates follow the date",
    await page.evaluate(() => {
      const c = document.querySelector("husly-dashboard"),
        r = (x) => Math.round(x * 1e4) / 1e4;
      return ["2025-09-30", "2025-11-01", "2026-05-31", "2026-06-01", "2027-01-01"].map((d) => {
        const k = c.kwh(1.2375, d);
        return [c.scheme(d), r(k.adj), k.markup, r(k.gridCost)];
      });
    }),
    [
      ["support", -0.27, 0.05, 0],
      ["support", -0.27, 0.05, 0],
      ["support", -0.2475, 0.05, 0.2516],
      ["norgespris", -0.7375, 0, 0.2516],
      ["norgespris", -0.675, 0, 0.254],
    ],
  );
  check("there is no month after this one", await button("Next month").isDisabled(), true);
  await button("Previous month").click();
  await page.waitForTimeout(400);
  check("the bill for the previous month", [/The bill/.test(await text()), /Day by day/.test(await text())], [true, true]);
  const drag = async (name, a, b) => {
    const r = await page.getByRole("slider", { name }).boundingBox();
    await page.mouse.move(r.x + r.width * a, r.y + 40);
    await page.mouse.down();
    await page.mouse.move(r.x + r.width * b, r.y + 40, { steps: 5 });
    await page.mouse.up();
    await page.waitForTimeout(400);
  };
  await page.getByRole("slider", { name: "Usage per day" }).scrollIntoViewIfNeeded();
  await drag("Usage per day", 0.5, 0.01);
  check("drag to the first day", await page.getByRole("slider", { name: "Usage per day" }).getAttribute("aria-valuenow"), "1");
  await page.getByRole("slider", { name: "Usage per month" }).scrollIntoViewIfNeeded();
  await drag("Usage per month", 0.9, 0.55);
  check("drag to a month shows the cost", /Open/.test(await text()) && /\d kWh/.test(await text()), true);
  await page.getByRole("button", { name: /^Open \w+ \d{4}/ }).click();
  check("the month is opened", await page.evaluate(() => /^\d{4}-\d\d$/.test(document.querySelector("husly-dashboard")._month)), true);
  await button(/^Choose month/).click();
  await page.getByRole("button", { name: "2026", exact: true }).click();
  await page.getByRole("button", { name: "March", exact: true }).click();
  check("month and year from the dialog", await page.evaluate(() => document.querySelector("husly-dashboard")._month), "2026-03");
  await page.evaluate(() => document.querySelector("husly-dashboard")._openMonth(document.querySelector("husly-dashboard")._monthKey(1)));
  await page.waitForTimeout(200);
  await button("Next month").click();
  check("back to this month", await button("Next month").isDisabled(), true);
  const E = {
    grid_tariffs: [
      ["2026-05-01", 0.1426],
      ["2026-01-01", 0.3048],
      ["2024-08-01", 0.3048],
    ].map(([from, energy]) => ({ from, energy, name: "Grid tariff", tiers: [] })),
  };
  await restart(`system=${encodeURIComponent(JSON.stringify({ energy: E }))}`, "energy/contract");
  check(
    "grid tariffs show the price entered, the period and the taxes",
    (await page.locator(".contract").nth(1).locator(".row .grow").allInnerTexts()).map((x) => x.split(/\n+/).slice(0, 3)).slice(1),
    [
      ["30.48 øre/kWh", "01.01.2026 to 30.04.2026", "40.64 øre with taxes"],
      ["30.48 øre/kWh", "01.08.2024 to 31.12.2025", "43.97 to 52.89 øre with taxes"],
    ],
  );
  await button("Change grid tariff from 01.08.2024").click();
  check("the one being changed is not in the list", await page.locator(".contract").nth(1).getByText("01.08.2024").count(), 0);
  check("the taxes are shown in the form, read-only", await page.locator(".newtariff output").allInnerTexts(), ["12.24–21.16", "1.25", "43.97–52.89"]);
  await button("Cancel").click();
  await button("New rates").click();
  await page.getByLabel("Valid from").fill("2028-01-01");
  await page.getByRole("textbox", { name: "Electricity tax" }).fill("9,50");
  await button("Save").click();
  check("rates that are entered are stored", (await stored()).energy.rates, [
    { from: "2028-01-01", tax: 0.095, fee: 0.0125, threshold: 0.9875, norgespris: 0.5625 },
  ]);
  check(
    "and used from their date",
    await page.evaluate(() => ["2027-12-31", "2028-01-01"].map((d) => Math.round(document.querySelector("husly-dashboard").kwh(0, d).gridCost * 1e4) / 1e4)),
    [0.2466, 0.2501],
  );
  await button("Show earlier rates").click();
  check("earlier rates", await page.getByText("01.10.2025 to 31.12.2025").count(), 1);
  check(
    "schemes only apply when they existed",
    await page.evaluate(() => {
      const c = document.querySelector("husly-dashboard");
      c.contractAt = () => ({ scheme: "norgespris" });
      const r = ["2021-11-30", "2021-12-01", "2023-08-31", "2025-09-30", "2025-10-01"].map((d) => c.scheme(d));
      const monthly = [Math.round(c.kwh(2, "2022-02-01", undefined, 0, 1.875).adj * 100) / 100, Math.round(c.kwh(2, "2023-09-01").adj * 100) / 100];
      delete c.contractAt;
      return [r, monthly];
    }),
    [
      ["none", "support", "support", "support", "norgespris"],
      [-0.8, -1.01],
    ],
  );
  await go("energy/contract");
  await button("New contract").click();
  await button("Norgespris").click();
  await page.getByLabel("Valid from").fill("2026-10-01");
  await page.getByRole("textbox", { name: "Supplier" }).fill("Power Co");
  await page.getByRole("textbox", { name: /^Fixed fee/ }).fill("49,5");
  await button("Save").click();
  check("the old contract is kept", (await stored()).energy.contracts, [
    { from: "", scheme: "support" },
    { from: "2026-10-01", scheme: "norgespris", supplier: "Power Co", markup: null, fixed: 49.5 },
  ]);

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
  await go("more/admin");
  await page.locator("summary", { hasText: "Shortcuts in the menu" }).click();
  const group = (name) => page.locator("details.links > summary", { hasText: name }).click();
  check(
    "the groups of pages",
    (await page.locator("details.links > summary span").allInnerTexts()).join(),
    ["Dashboards", "Apps and integrations", "Other pages in the sidebar", "Devices and automations", "System", "Developer tools", "Connections"].join(),
  );
  await group("Apps and integrations");
  await page.getByRole("switch", { name: "HACS" }).click();
  check("a shortcut is stored", (await stored()).shortcuts, ["hacs"]);
  await group("Devices and automations");
  await page.getByRole("switch", { name: "Helpers" }).click();
  await button("Add your own shortcut").click();
  await page.getByRole("textbox", { name: "Name" }).fill("Router");
  await page.getByRole("textbox", { name: "Address" }).fill("javascript:alert(1)");
  check("only pages can be shortcuts", await page.getByRole("button", { name: "Save" }).isDisabled(), true);
  await page.getByRole("textbox", { name: "Address" }).fill("192.0.2.1:8080");
  await button("Save").click();
  const own = (await stored()).shortcuts.at(-1);
  check("an own shortcut gets a complete address", [own.name, own.url], ["Router", "http://192.0.2.1:8080/"]);
  await button("Move Helpers up").click();
  check(
    "shortcuts can be moved",
    (await stored()).shortcuts.map((x) => x.name ?? x),
    ["config/helpers", "hacs", "Router"],
  );
  await page.locator(".ava").click();
  check(
    "the menu",
    (await page.locator(".menu button").allInnerTexts()).map((x) => x.replace(/\s+/g, " ").trim()),
    ["A Alex Profile settings", "Notifications", "Sidebar", "Settings", "Updates 2", "Helpers", "HACS", "Router ↗", "Change shortcuts", "Edit YAML"],
  );
  await page.locator(".menu button", { hasText: "Helpers" }).click();
  check("a shortcut opens the page", new URL(page.url()).pathname, "/config/helpers");
  const links = encodeURIComponent('{"shortcuts":["hacs","config/logs","gone",{"id":"own-1","name":"Areas","icon":"","url":"/config/areas"}]}');
  await restart(`guest=1&system=${links}`, "home");
  await page.locator(".ava").click();
  check(
    "others only see pages they have access to",
    (await page.locator(".menu button").allInnerTexts()).map((x) => x.replace(/\s+/g, " ").trim()),
    ["A Alex Profile settings", "Notifications", "Sidebar", "HACS"],
  );
  await restart(`version=2025.12.1&system=${encodeURIComponent('{"shortcuts":["config/tools/state"]}')}`, "home");
  await page.locator(".ava").click();
  await page.locator(".menu button", { hasText: "States" }).click();
  check("older versions have the developer tools elsewhere", new URL(page.url()).pathname, "/developer-tools/state");
  await restart(`guest=1&config=${encodeURIComponent('{"edit":"admin"}')}`, "home");
  check("edit: admin removes Edit for others", await page.getByRole("button", { name: "Edit page" }).count(), 0);
  await page.close();
}
await browser.close();
console.log(bad ? `${bad} failed` : "all passed");
process.exit(bad ? 1 : 0);
