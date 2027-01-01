import { html } from "lit";
import { msg, locale } from "./i18n/index.js";

export let TABS;

export const DEAD = ["unavailable", "unknown"];

export let WEATHER;
// Norwegian rates in NOK per kWh including 25% VAT. Add new years at the top. Sources: regjeringen.no
// tax is the electricity tax plus the Enova fee of 1 øre. support is the share that is covered above the threshold, 0.9 when it is left out.
// Support started in December 2021 and was based on the average price of the month until September 2023. Norgespris started in October 2025.
export const RATES = [
  { from: "2027-01-01", norgespris: 0.5625, threshold: 0.9875, tax: 0.0915 + 0.0125 },
  { from: "2026-01-01", norgespris: 0.5, threshold: 0.9625, tax: 0.0891 + 0.0125 },
  { from: "2025-10-01", norgespris: 0.5, threshold: 0.9375, tax: 0.1566 + 0.0125 },
  { from: "2025-04-01", threshold: 0.9375, tax: 0.2116 + 0.0125 },
  { from: "2025-01-01", threshold: 0.9375, tax: 0.1224 + 0.0125 },
  { from: "2024-04-01", threshold: 0.9125, tax: 0.2055 + 0.0125 },
  { from: "2024-01-01", threshold: 0.9125, tax: 0.1189 + 0.0125 },
  { from: "2023-09-01", threshold: 0.875, tax: 0.198 + 0.0125 },
  { from: "2023-06-01", threshold: 0.875, monthly: true, tax: 0.198 + 0.0125 },
  { from: "2023-04-01", threshold: 0.875, monthly: true, support: 0.8, tax: 0.198 + 0.0125 },
  { from: "2023-01-01", threshold: 0.875, monthly: true, tax: 0.1145 + 0.0125 },
  { from: "2022-09-01", threshold: 0.875, monthly: true, tax: 0.1926 + 0.0125 },
  { from: "2022-04-01", threshold: 0.875, monthly: true, support: 0.8, tax: 0.1926 + 0.0125 },
  { from: "2022-01-01", threshold: 0.875, monthly: true, support: 0.8, tax: 0.1114 + 0.0125 },
  { from: "2021-12-01", threshold: 0.875, monthly: true, support: 0.55, tax: 0.2086 + 0.0125 },
  { from: "2021-01-01", tax: 0.2086 + 0.0125 },
];

export const SUPPORT_CAP = 5000;

export let SCHEME;

export const OPTION_ICON = [
  [/^auto/i, "mdi:home-automation"],
  [/syk|sick/i, "mdi:emoticon-sick-outline"],
  [/hjemmekontor|home office/i, "mdi:laptop"],
  [/ferie|holiday|vacation/i, "mdi:palm-tree"],
  [/borte|away/i, "mdi:home-export-outline"],
  [/hjemme|\bhome\b/i, "mdi:home-account"],
  [/natt|sov|night|sleep/i, "mdi:weather-night"],
  [/gjest|besøk|guest/i, "mdi:account-group"],
  [/fest|party/i, "mdi:party-popper"],
  [/film|kino|movie|cinema/i, "mdi:movie-open"],
];

export const optIcon = (o) => OPTION_ICON.find(([t]) => t.test(o))?.[1] ?? "mdi:circle-medium";

export const day = (d, n = 0) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
};

export const p2 = (h) => String(h).padStart(2, "0");

export const arr = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);

export const num = (v, d = 1) => Number(v).toLocaleString(locale(), { minimumFractionDigits: d, maximumFractionDigits: d });

export const pct = (s) => (s.state !== "on" ? 0 : s.attributes.brightness == null ? 100 : Math.max(1, Math.round(s.attributes.brightness / 2.55)));

export const ROOM_ICON = [
  [/stue|living|lounge/i, "mdi:sofa"],
  [/kjøkken|kitchen/i, "mdi:silverware-fork-knife"],
  [/barnerom|nursery|kids|child/i, "mdi:teddy-bear"],
  [/soverom|bedroom/i, "mdi:bed-king"],
  [/kontor|office|study/i, "mdi:desk"],
  [/^bad|baderom|bathroom|toilet|\bwc\b/i, "mdi:shower-head"],
  [/vaskerom|laundry|utility/i, "mdi:washing-machine"],
  [/loft|attic/i, "mdi:home-roof"],
  [/kjeller|basement|cellar/i, "mdi:stairs-down"],
  [/garasje|garage/i, "mdi:garage-variant"],
  [/gang|entré|entre|hall|entrance/i, "mdi:coat-rack"],
  [/^ute|outdoor|outside|garden|patio|terrace/i, "mdi:tree"],
];

export let HEAD_ICON;

export const SUBPAGE_ICON = {
  indoor: "mdi:home-thermometer",
  heating: "mdi:radiator",
  temperature: "mdi:thermometer",
  humidity: "mdi:water-percent",
  shades: "mdi:roller-shade",
  price: "mdi:chart-bar",
  contract: "mdi:file-document-edit-outline",
  meter: "mdi:gauge",
  usage: "mdi:power-plug",
  status: "mdi:shield-home",
  doors: "mdi:door",
  detectors: "mdi:smoke-detector-variant",
  cameras: "mdi:cctv",
  mode: "mdi:tune-variant",
  maintenance: "mdi:wrench-clock",
  other: "mdi:shape-outline",
  batteries: "mdi:battery-70",
  admin: "mdi:shield-key",
};

export const battery = (v) => (v >= 95 ? "mdi:battery" : v < 10 ? "mdi:battery-alert-variant-outline" : `mdi:battery-${Math.floor(v / 10) * 10}`);

export let HAZARD;

export const KNOB = html`<i><ha-icon class="off" .icon=${"mdi:power-off"}></ha-icon><ha-icon class="on" .icon=${"mdi:power-on"}></ha-icon></i>`;

export const MOVE = ["motion", "occupancy", "presence", "moving"];
// Operation state from appliances (Home Connect and similar)
export let RUN_STATE;

export const APPLIANCE_ICON = [
  [/oppvask|dishwasher/i, "mdi:dishwasher"],
  [/kombi|mikro|microwave/i, "mdi:microwave"],
  [/topp|\bhob\b|cooktop/i, "mdi:pot-steam"],
  [/ovn|\boven\b/i, "mdi:stove"],
  [/tørke|dryer/i, "mdi:tumble-dryer"],
  [/vask|wash/i, "mdi:washing-machine"],
  [/kjøl|frys|fridge|freezer/i, "mdi:fridge"],
  [/ps\d|playstation|xbox/i, "mdi:controller"],
  [/vifte|\bfan\b/i, "mdi:fan"],
  [/skriver|print/i, "mdi:printer"],
  [/vannskål|water bowl/i, "mdi:cup-water"],
  [/lad(er|ing)|charg/i, "mdi:battery-charging"],
  [/bereder|vannstank|boiler|water heater/i, "mdi:water-boiler"],
];

export let PHASE;
// Program names from Home Connect. Unknown ones are shown with the name Home Assistant uses.
export let PROGRAM;

export const appIcon = (n, d) => APPLIANCE_ICON.find(([t]) => t.test(n))?.[1] ?? d;
// Robot vacuum
export let VACUUM;

export let SUCTION;

export let VACUUM_ERROR;

export const DOORS = ["door", "window", "opening", "garage_door"];
// Covers that let someone in, as opposed to blinds and shades
export const GATES = ["garage", "gate", "door"];
// Patterns with * are supported in doors, batteries, cameras, media and hide
export const hit = (e, list) =>
  arr(list).some(
    (p) =>
      p === e ||
      (p.includes("*") &&
        new RegExp(
          "^" +
            p
              .split("*")
              .map((x) => x.replace(/[.+?^${}()|[\]\\]/g, "\\$&"))
              .join(".*") +
            "$",
        ).test(e)),
  );

export const SUFFIX = /[\s_-]+(battery level|battery|batteri(nivå)?|contact|kontakt|door|dør|window|vindu|opening|åpning|smoke|røyk|water leak|moisture)$/i;

export let MODES;

export let ALARM;

export let COVER;

export let LOCK;

// Tables with text are rebuilt when the language changes
export function buildTables() {
  TABS = [
    ["home", msg("Home"), "mdi:home-variant"],
    ["lights", msg("Lights"), "mdi:lightbulb-variant"],
    ["climate", msg("Climate"), "mdi:thermometer"],
    ["energy", msg("Energy"), "mdi:lightning-bolt"],
    ["security", msg("Security"), "mdi:shield-home"],
    ["more", msg("More"), "mdi:dots-horizontal"],
  ];
  WEATHER = {
    "clear-night": [msg("Clear|weather"), "mdi:weather-night"],
    sunny: [msg("Sunny"), "mdi:weather-sunny", "sun"],
    partlycloudy: [msg("Partly cloudy"), "mdi:weather-partly-cloudy", "sun"],
    cloudy: [msg("Cloudy"), "mdi:weather-cloudy"],
    fog: [msg("Fog"), "mdi:weather-fog"],
    windy: [msg("Wind"), "mdi:weather-windy"],
    "windy-variant": [msg("Windy and cloudy"), "mdi:weather-windy-variant"],
    rainy: [msg("Rain"), "mdi:weather-rainy", "wet"],
    pouring: [msg("Heavy rain"), "mdi:weather-pouring", "wet"],
    snowy: [msg("Snow"), "mdi:weather-snowy", "wet"],
    "snowy-rainy": [msg("Sleet"), "mdi:weather-snowy-rainy", "wet"],
    hail: [msg("Hail"), "mdi:weather-hail", "wet"],
    lightning: [msg("Thunder"), "mdi:weather-lightning", "sun"],
    "lightning-rainy": [msg("Rain and thunder"), "mdi:weather-lightning-rainy", "wet"],
    exceptional: [msg("Extreme weather"), "mdi:alert-outline", "sun"],
  };
  SCHEME = { support: msg("Electricity support"), norgespris: msg("Norgespris"), none: msg("None") };
  HEAD_ICON = {
    [msg("Rooms")]: "mdi:floor-plan",
    [msg("Lights")]: "mdi:lightbulb-outline",
    [msg("Heating")]: "mdi:radiator",
    [msg("Shades")]: "mdi:roller-shade",
    [msg("Trend")]: "mdi:chart-line",
    [msg("Now playing")]: "mdi:music",
    [msg("Vacuum")]: "mdi:robot-vacuum",
    [msg("Cameras")]: "mdi:cctv",
    [msg("Heaters")]: "mdi:radiator",
    [msg("Floor heating")]: "mdi:heating-coil",
    [msg("Blinds")]: "mdi:roller-shade",
    [msg("Tomorrow")]: "mdi:calendar-arrow-right",
    [msg("Power peaks this month")]: "mdi:chart-bar",
    [msg("Devices")]: "mdi:devices",
    [msg("Doors and security")]: "mdi:shield-home-outline",
    [msg("Appliances")]: "mdi:power-plug-outline",
    [msg("Sensors")]: "mdi:motion-sensor",
    [msg("Audio and video")]: "mdi:speaker",
    [msg("Camera")]: "mdi:cctv",
    [msg("Lowest first")]: "mdi:sort-ascending",
  };
  HAZARD = {
    smoke: [msg("No smoke"), msg("Smoke"), "mdi:smoke-detector-variant"],
    moisture: [msg("Dry|surface"), msg("Water leak"), "mdi:water-alert"],
    gas: [msg("No gas"), msg("Gas"), "mdi:gas-cylinder"],
    carbon_monoxide: [msg("No CO"), msg("Carbon monoxide"), "mdi:molecule-co"],
  };
  RUN_STATE = {
    inactive: msg("Off"),
    ready: msg("Ready"),
    delayedstart: msg("Delayed start"),
    run: msg("Running"),
    pause: msg("Pause"),
    actionrequired: msg("Needs attention"),
    finished: msg("Done"),
    error: msg("Error"),
    aborting: msg("Aborting"),
  };
  PHASE = {
    prewash: msg("Prewash"),
    prerinse: msg("Pre-rinsing"),
    mainwash: msg("Main wash"),
    rinse: msg("Rinsing"),
    intermediaterinse: msg("Rinsing"),
    finalrinse: msg("Final rinse"),
    drying: msg("Drying"),
    preheat: msg("Preheating"),
  };
  PROGRAM = {
    auto1: msg("Auto 35 to 45°"),
    auto2: msg("Auto 45 to 65°"),
    auto3: msg("Auto 65 to 75°"),
    eco50: msg("Eco 50°"),
    intensiv70: msg("Intensive 70°"),
    kurz60: msg("Short 60°"),
    quick45: msg("Quick 45°"),
    quick65: msg("Quick 65°"),
    glas40: msg("Glass 40°"),
    nightwash: msg("Night wash"),
    machinecare: msg("Machine care"),
    prerinse: msg("Pre-rinse"),
    hotair: msg("Hot air"),
    hotaireco: msg("Hot air eco"),
    hotairgrilling: msg("Hot air grilling"),
    topbottomheating: msg("Top and bottom heat"),
    topbottomheatingeco: msg("Top and bottom heat eco"),
    bottomheating: msg("Bottom heat"),
    pizzasetting: msg("Pizza"),
    grilllargearea: msg("Large grill"),
    grillsmallarea: msg("Small grill"),
    preheating: msg("Preheat"),
    slowcook: msg("Slow cook"),
    keepwarm: msg("Keep warm"),
    defrost: msg("Defrost"),
    intensiveheat: msg("Intensive heat"),
    microwave: msg("Microwave"),
  };
  VACUUM = {
    docked: msg("Docked"),
    cleaning: msg("Vacuum"),
    returning: msg("Returning to dock"),
    paused: msg("Pause"),
    idle: msg("Idle"),
    error: msg("Needs help"),
  };
  SUCTION = {
    quiet: msg("Quiet"),
    gentle: msg("Gentle"),
    balanced: msg("Normal"),
    turbo: msg("Turbo"),
    max: msg("Max"),
    off: msg("Off"),
    low: msg("Low|water"),
    medium: msg("Medium"),
    high: msg("High|water"),
    custom_water_flow: msg("Custom"),
  };
  VACUUM_ERROR = {
    lidar_blocked: msg("The laser is blocked"),
    bumper_stuck: msg("The bumper is stuck"),
    wheels_suspended: msg("The wheels are off the ground"),
    cliff_sensor_error: msg("Clean the cliff sensors"),
    main_brush_jammed: msg("The main brush is stuck"),
    side_brush_jammed: msg("The side brush is stuck"),
    wheels_jammed: msg("The wheels are stuck"),
    robot_trapped: msg("Stuck"),
    no_dustbin: msg("The dustbin is missing"),
    strainer_error: msg("The filter is wet or clogged"),
    filter_blocked: msg("The filter is clogged"),
    low_battery: msg("Low battery"),
    charging_error: msg("Not charging"),
    robot_tilted: msg("Tilted"),
    return_to_dock_fail: msg("Cannot find the dock"),
    nogo_zone_detected: msg("In a no-go zone"),
    invisible_wall_detected: msg("At a virtual wall"),
    wall_sensor_dirty: msg("Clean the wall sensor"),
  };
  MODES = {
    off: [msg("Off"), "mdi:power"],
    heat: [msg("Heat"), "mdi:fire"],
    cool: [msg("Cool"), "mdi:snowflake"],
    heat_cool: [msg("Auto"), "mdi:autorenew"],
    auto: [msg("Auto"), "mdi:autorenew"],
    dry: [msg("Dry|hvac"), "mdi:water-percent"],
    fan_only: [msg("Fan"), "mdi:fan"],
  };
  ALARM = {
    disarmed: msg("Disarmed"),
    armed_home: msg("Armed home"),
    armed_away: msg("Armed away"),
    armed_night: msg("Armed night"),
    arming: msg("Arming"),
    pending: msg("Waiting for code"),
    triggered: msg("Alarm triggered"),
  };
  COVER = { open: msg("Open"), closed: msg("Closed"), opening: msg("Opening"), closing: msg("Closing") };
  LOCK = { locked: msg("Locked"), unlocked: msg("Unlocked"), locking: msg("Locking"), unlocking: msg("Unlocking"), jammed: msg("Jammed") };
}

export const SUGGESTED_ICONS = (
  "sofa bed bed-king teddy-bear desk stove fridge shower toilet washing-machine garage car door gate window-closed-variant stairs flower tree-outline grill hot-tub " +
  "lightbulb-outline lamp floor-lamp radiator fan air-conditioner power-plug-outline solar-power battery thermometer water-outline fire television speaker music controller " +
  "paw cat dog fish baby-carriage account-outline shield-home-outline lock-outline cctv bell-outline calendar cart-outline tools server wifi star-outline heart-outline"
)
  .split(" ")
  .map((n) => "mdi:" + n);
