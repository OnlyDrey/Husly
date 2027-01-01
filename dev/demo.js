// An invented house, so Husly can be developed and photographed without a Home Assistant server.
// demo.html?theme=dark&lang=en&country=NO#home
import * as mdi from "@mdi/js";
import "../src/card.js";

const query = new URLSearchParams(location.search);
const now = Date.now();
const H = 36e5;
const states = {},
  entities = {},
  devices = {},
  areas = {},
  floors = {};

customElements.define(
  "ha-icon",
  class extends HTMLElement {
    set icon(name) {
      const key =
        "mdi" +
        String(name)
          .slice(4)
          .split("-")
          .map((s) => s[0].toUpperCase() + s.slice(1))
          .join("");
      if (!mdi[key]) console.error("Missing icon", name);
      this.innerHTML = `<svg viewBox="0 0 24 24" style="width:100%;height:100%;display:block;fill:currentColor"><path d="${mdi[key] ?? ""}"/></svg>`;
      this.style.display ||= "inline-block";
    }
  },
);

const floor = (id, name, level) => (floors[id] = { floor_id: id, name, level });
const area = (id, name, floorId, icon = null) => (areas[id] = { area_id: id, name, floor_id: floorId, icon, labels: [] });
let count = 0;
// device(area, name, model, [[entity, state, attributes, registry]])
const device = (areaId, name, model, list) => {
  const id = `device${++count}`;
  devices[id] = { id, name, area_id: areaId, labels: [], manufacturer: "Example", model };
  for (const [e, state, attributes = {}, registry = {}] of list) {
    entities[e] = { entity_id: e, device_id: id, labels: [], ...registry };
    states[e] = {
      entity_id: e,
      state: String(state),
      attributes: { friendly_name: name, ...attributes },
      last_changed: new Date(now - (count % 9) * H - 6e5).toISOString(),
      last_updated: new Date(now).toISOString(),
    };
  }
};
const loose = (e, state, attributes = {}) => {
  entities[e] = { entity_id: e, labels: [] };
  states[e] = { entity_id: e, state: String(state), attributes, last_changed: new Date(now - 5 * H).toISOString(), last_updated: new Date(now).toISOString() };
};
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "_");
const light = (a, name, pct) =>
  device(a, name, "Dimmer", [[`light.${a}_${slug(name)}`, pct ? "on" : "off", { brightness: Math.round(pct * 2.55), supported_color_modes: ["brightness"] }]]);
const climateSensor = (a, temp, hum, battery) =>
  device(a, `${areas[a].name} sensor`, "TH-1", [
    [`sensor.${a}_temperature`, temp, { device_class: "temperature", unit_of_measurement: "°C" }],
    [`sensor.${a}_humidity`, hum, { device_class: "humidity", unit_of_measurement: "%" }],
    [`sensor.${a}_battery`, battery, { device_class: "battery", unit_of_measurement: "%" }, { entity_category: "diagnostic" }],
  ]);
const plug = (a, name, on, watt) =>
  device(a, name, "Smart plug", [
    [`switch.${slug(name)}`, on ? "on" : "off"],
    [`sensor.${slug(name)}_power`, watt, { device_class: "power", unit_of_measurement: "W" }],
  ]);

floor("ground", "Ground floor", 0);
floor("first", "First floor", 1);
area("living", "Living room", "ground");
area("kitchen", "Kitchen", "ground");
area("hall", "Hall", "ground");
area("bathroom", "Bathroom", "ground");
area("laundry", "Laundry", "ground");
area("garage", "Garage", "ground");
area("bedroom", "Bedroom", "first");
area("nursery", "Kids room", "first");
area("office", "Office", "first");
area("garden", "Garden", "ground");

light("living", "Ceiling", 60);
light("living", "Floor lamp", 35);
light("kitchen", "Ceiling", 80);
light("kitchen", "Dining table", 100);
light("hall", "Ceiling", 0);
light("bathroom", "Spots", 100);
light("bedroom", "Ceiling", 0);
light("bedroom", "Reading light", 20);
light("nursery", "Night light", 15);
light("office", "Desk lamp", 0);
light("garden", "Wall lights", 100);
climateSensor("living", 21.8, 38, 84);
climateSensor("kitchen", 22.4, 41, 71);
climateSensor("bathroom", 23.6, 68, 52);
climateSensor("bedroom", 18.9, 44, 16);
climateSensor("nursery", 20.6, 42, 93);
climateSensor("office", 20.1, 36, 64);
climateSensor("garage", 9.4, 57, 88);

const heat = (a, name, action, target, current, watt) =>
  device(a, name, "Thermostat", [
    [
      `climate.${a}`,
      "heat",
      { hvac_modes: ["off", "heat"], temperature: target, current_temperature: current, hvac_action: action, target_temp_step: 0.5, min_temp: 7, max_temp: 30 },
    ],
    ...(watt == null ? [] : [[`sensor.${a}_heater_power`, watt, { device_class: "power", unit_of_measurement: "W" }]]),
  ]);
device("living", "Heat pump", "Air to air", [
  [
    "climate.living",
    "heat",
    {
      hvac_modes: ["off", "auto", "heat", "cool"],
      temperature: 21,
      current_temperature: 21.6,
      hvac_action: "heating",
      fan_modes: ["auto", "low", "medium", "high"],
      fan_mode: "auto",
      preset_modes: ["none", "eco", "boost"],
      preset_mode: "none",
      target_temp_step: 0.5,
    },
  ],
]);
heat("bedroom", "Panel heater", "idle", 18, 18.9, 0);
heat("office", "Panel heater", "heating", 20.5, 20.1, 412);
heat("bathroom", "Floor heating", "heating", 24, 23.6, 655);

const blind = (a, name, position) =>
  device(a, name, "Roller blind", [
    [`cover.${a}_${slug(name)}`, position ? "open" : "closed", { device_class: "shade", current_position: position, supported_features: 15 }],
  ]);
blind("bedroom", "Blind", 0);
blind("nursery", "Blind", 40);
blind("office", "Blind", 75);
blind("living", "Awning", 100);

const lock = (a, name, state, battery) =>
  device(a, name, "Door lock", [
    [`lock.${slug(name)}`, state, { changed_by: "Alex", battery_level: battery }],
    [`binary_sensor.${slug(name)}_door`, "off", { device_class: "door" }],
  ]);
lock("hall", "Front door", "locked", 77);
lock("living", "Patio door", "locked", 61);
// Two door sensors with the same name in different rooms
device("hall", "Door sensor", "Contact", [["binary_sensor.hall_contact", "off", { device_class: "door" }]]);
device("laundry", "Door sensor", "Contact", [["binary_sensor.laundry_contact", "on", { device_class: "door" }]]);
device("garden", "Shed", "Door lock", [["lock.shed", "unlocked"]]);
device("garage", "Garage door", "Opener", [["cover.garage_door", "closed", { device_class: "garage", supported_features: 3 }]]);
device("kitchen", "Kitchen window", "Contact", [
  ["binary_sensor.kitchen_window", "on", { device_class: "window" }],
  ["sensor.kitchen_window_battery", 81, { device_class: "battery", unit_of_measurement: "%" }, { entity_category: "diagnostic" }],
]);
device("bedroom", "Bedroom window", "Contact", [["binary_sensor.bedroom_window", "off", { device_class: "window" }]]);
device("hall", "Smoke alarm", "Detector", [["binary_sensor.smoke_hall", "off", { device_class: "smoke" }]]);
device("laundry", "Leak sensor", "Detector", [["binary_sensor.leak_laundry", "off", { device_class: "moisture" }]]);
loose("alarm_control_panel.home", "disarmed", { friendly_name: "House alarm", supported_features: 7, code_arm_required: false, changed_by: "Alex" });

const appliance = (a, name, status, extra) =>
  device(a, name, "Home appliance", [
    [
      `sensor.${slug(name)}_status`,
      status,
      { device_class: "enum", options: ["inactive", "ready", "run", "pause", "finished"] },
      { translation_key: "sensor_operation_state" },
    ],
    [`binary_sensor.${slug(name)}_door`, "off", { device_class: "door" }, { translation_key: "binary_sensor_door_state" }],
    ...extra,
  ]);
appliance("kitchen", "Dishwasher", "run", [
  ["sensor.dishwasher_remaining", 1.2, { device_class: "duration", unit_of_measurement: "h" }, { translation_key: "sensor_remaining_program_time" }],
  ["sensor.dishwasher_progress", 46, { unit_of_measurement: "%" }, { translation_key: "sensor_program_progress" }],
  ["sensor.dishwasher_phase", "mainwash", { device_class: "enum" }, { translation_key: "sensor_program_phase" }],
  ["sensor.dishwasher_program", "dishcare_dishwasher_program_eco50", { device_class: "enum" }, { translation_key: "sensor_active_program" }],
  ["sensor.dishwasher_salt", "nearly_empty", { device_class: "enum" }, { translation_key: "sensor_salt" }],
  ["sensor.dishwasher_rinse_aid", "full", { device_class: "enum" }, { translation_key: "sensor_rinse_aid" }],
  ["switch.dishwasher_child_lock", "off", { friendly_name: "Dishwasher Child lock" }, { translation_key: "switch_child_lock" }],
  ["button.dishwasher_abort", "unknown", { friendly_name: "Dishwasher Stop" }, { translation_key: "button_abort_program" }],
]);
appliance("kitchen", "Oven", "inactive", [
  ["sensor.oven_temperature", 24, { device_class: "temperature", unit_of_measurement: "°C" }, { translation_key: "sensor_oven_current_temperature_group" }],
  ["switch.oven_preheat", "on", { friendly_name: "Oven Fast preheat" }, { translation_key: "switch_oven_fast_pre_heat" }],
]);
plug("laundry", "Washing machine", true, 1840);
// Only there to measure the dishwasher
plug("kitchen", "Dishwasher plug", true, 62);
plug("laundry", "Tumble dryer", true, 1);
plug("garage", "Battery charger", true, 38);
plug("office", "Computer", true, 126);
// A doorbell with two streams
const picture = (sky, ground) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><rect width="160" height="100" fill="${sky}"/><path d="M0 62h160v38H0z" fill="${ground}"/><path d="M66 100l8-38h12l8 38z" fill="#8a8f98"/></svg>`,
  );
device("hall", "Doorbell", "Camera", [
  ["binary_sensor.doorbell_motion", "off", { friendly_name: "Doorbell Motion", device_class: "motion" }],
  ["binary_sensor.doorbell_visitor", "off", { friendly_name: "Doorbell Visitor" }],
  ["camera.doorbell_fluent", "idle", { friendly_name: "Doorbell Fluent", entity_picture: picture("#33475c", "#27352f") }],
  ["camera.doorbell_clear", "idle", { friendly_name: "Doorbell Clear", entity_picture: picture("#3d566f", "#2e4038") }],
]);
// A light that measures power, and a charger that only measures and cannot be controlled
device("garden", "Fairy lights", "Smart plug", [
  ["light.garden_fairy_lights", "on", { supported_color_modes: ["onoff"], color_mode: "onoff" }],
  ["switch.garden_fairy_lights_child_lock", "off", { friendly_name: "Fairy lights Child lock" }],
  ["sensor.garden_fairy_lights_power", 27, { device_class: "power", unit_of_measurement: "W" }],
]);
device("garage", "Car charger", "Charger", [["sensor.car_charger_power", 1.2, { device_class: "power", unit_of_measurement: "kW" }]]);
device("living", "TV", "OLED", [
  ["media_player.tv", "playing", { device_class: "tv", media_title: "Northern Lights", app_name: "Documentary", volume_level: 0.32, supported_features: 53 }],
]);
device("kitchen", "Kitchen speaker", "Speaker", [["media_player.kitchen", "idle", { supported_features: 53 }]]);
device("living", "Robin", "Robot vacuum", [
  ["vacuum.robin", "docked", { battery_level: 100, fan_speed: "balanced", fan_speed_list: ["quiet", "balanced", "turbo"], supported_features: 14204 }],
]);
device("garden", "Garden sensor", "Multisensor", [
  ["sensor.garden_temperature", 3.2, { device_class: "temperature", unit_of_measurement: "°C" }],
  ["binary_sensor.garden_motion", "off", { device_class: "motion" }],
  ["sensor.garden_light", 860, { device_class: "illuminance", unit_of_measurement: "lx" }],
]);

const midnight = new Date();
midnight.setHours(0, 0, 0, 0);
const prices = (offset) =>
  Array.from({ length: 24 }, (_, i) => ({
    start: new Date(+midnight + (offset * 24 + i) * H).toISOString(),
    value: +(0.75 + 0.35 * Math.sin((i - 5) / 3.1) + (i > 15 && i < 21 ? 0.5 : 0)).toFixed(3),
  }));
loose("sensor.electricity_price", prices(0)[new Date().getHours()].value, {
  friendly_name: "Electricity price",
  raw_today: prices(0),
  raw_tomorrow: prices(1),
  unit_of_measurement: "kr/kWh",
});
device("hall", "Pet door", "Pet door", [["select.pet_door", "Open", { options: ["Open", "In only", "Out only", "Closed"], icon: "mdi:paw" }]]);
loose("input_number.oven_cost", 9147.86, { friendly_name: "Oven cost", mode: "box", min: 0, max: 100000, step: 1, unit_of_measurement: "EUR" });
loose("binary_sensor.pickup_paper", "off", { friendly_name: "Paper pickup", device_class: "opening" });
loose("sensor.house_power", 4120, { friendly_name: "House power", device_class: "power", unit_of_measurement: "W" });
loose("scene.good_morning", "unknown", { friendly_name: "Good morning" });
loose("scene.movie_night", "unknown", { friendly_name: "Movie night" });
loose("scene.good_night", "unknown", { friendly_name: "Good night" });
loose("input_select.house_mode", "Auto", { friendly_name: "House mode", options: ["Auto", "Guests", "Away", "Holiday"] });
loose("input_datetime.filter_cleaned", "2026-12-02", { friendly_name: "Clean the heat pump filter", has_date: true, has_time: false, icon: "mdi:air-filter" });
loose("weather.home", "partlycloudy", {
  friendly_name: "Home",
  temperature: 3,
  humidity: 78,
  wind_speed: 4,
  wind_speed_unit: "m/s",
  supported_features: 3,
  attribution: "",
});

const hourly = Array.from({ length: 48 }, (_, i) => {
  const d = new Date(now + (i + 1) * H);
  d.setMinutes(0, 0, 0);
  const wet = i > 8 && i < 15;
  return {
    datetime: d.toISOString(),
    temperature: Math.round(3 + 3 * Math.sin((d.getHours() - 8) / 3.8)),
    precipitation: wet ? 0.8 : 0,
    condition: wet ? "rainy" : i % 7 > 3 ? "cloudy" : "partlycloudy",
  };
});
const daily = Array.from({ length: 7 }, (_, i) => ({
  datetime: new Date(+midnight + (i * 24 + 12) * H).toISOString(),
  temperature: 5 + (i % 4),
  templow: -1 + (i % 3),
  precipitation: i % 3 ? 1.4 * i : 0,
  condition: ["partlycloudy", "rainy", "cloudy", "sunny", "snowy", "cloudy", "sunny"][i],
}));

const wave = (e, t) => {
  const s = states[e],
    base = Number(s?.state) || 0,
    hum = /humidity/.test(e);
  return +(base + (hum ? 4 : 0.9) * Math.sin(t / (4.3 * H) + e.length) + (hum ? 2 : 0.3) * Math.sin(t / (1.1 * H))).toFixed(1);
};
const history = (q) =>
  Object.fromEntries(
    q.entity_ids.map((e) => {
      const from = +new Date(q.start_time),
        to = q.end_time ? +new Date(q.end_time) : now,
        s = states[e];
      if (e.startsWith("climate."))
        return [
          e,
          Array.from({ length: 288 }, (_, i) => {
            const t = from + ((to - from) * i) / 288,
              h = new Date(t).getHours(),
              a = s.attributes,
              target = h > 22 || h < 5 ? a.temperature - 2 : a.temperature,
              current = +(target + 0.7 * Math.sin(t / (0.9 * H) + e.length)).toFixed(1);
            return {
              s: s.state,
              lu: t / 1000,
              a: { ...a, temperature: target, current_temperature: current, hvac_action: current < target ? "heating" : "idle" },
            };
          }),
        ];
      if (/_status$/.test(e))
        return [
          e,
          [
            [-100, "inactive"],
            [-76, "run"],
            [-73, "finished"],
            [-50, "run"],
            [-47.2, "finished"],
            [-26, "run"],
            [-23.1, "finished"],
            [-1, s.state],
          ].map(([h, v]) => ({ s: v, lu: (now + h * H) / 1000 })),
        ];
      return [
        e,
        Array.from({ length: 96 }, (_, i) => {
          const t = from + ((to - from) * i) / 96;
          return { s: String(wave(e, t)), lu: t / 1000 };
        }),
      ];
    }),
  );
// About 20 months of history, with more usage in the winter
const statistics = (q) =>
  Object.fromEntries(
    q.statistic_ids.map((e) => {
      const daily = q.period === "day",
        start = new Date(Math.max(+new Date(q.start_time), now - 600 * 24 * H)),
        to = q.end_time ? Math.min(+new Date(q.end_time), now) : now,
        winter = (t) => 1 + 0.45 * Math.cos(((new Date(t).getMonth() + new Date(t).getDate() / 30) / 12) * 2 * Math.PI),
        value = (t, i) => {
          const h = new Date(t).getHours();
          return /price/.test(e)
            ? prices(0)[h].value
            : /house/.test(e)
              ? (2200 + 1500 * Math.abs(Math.sin(h / 4))) * winter(t) * (1 + 0.15 * Math.sin(new Date(t).getDate() * 2))
              : /washing|dryer/.test(e)
                ? i % 37 < 2
                  ? 1500
                  : 1
                : /heater/.test(e)
                  ? 260 + 220 * Math.sin(h / 3)
                  : wave(e, t);
        },
        out = [];
      start.setMinutes(0, 0, 0);
      if (daily) start.setHours(0);
      for (let i = 0, d = start; +d + H <= to; i++) {
        const t = +d,
          mean = daily ? Array.from({ length: 24 }, (_, h) => value(t + h * H, h)).reduce((a, b) => a + b, 0) / 24 : value(t, i);
        out.push({ start: t, mean, state: /price/.test(e) ? mean : undefined });
        if (daily) d.setDate(d.getDate() + 1);
        else d.setTime(t + H);
      }
      return [e, out];
    }),
  );

// Settings from Edit, kept as long as the page is open. window.prefs shows what would be stored in Home Assistant.
const prefs = (window.prefs = { system: JSON.parse(query.get("system") ?? "null"), user: JSON.parse(query.get("user") ?? "null") }),
  watchers = { system: [], user: [] };

const calls = (window.calls = []);
const card = document.createElement("husly-dashboard");
const config = JSON.parse(query.get("config") ?? "{}");
card.setConfig({
  type: "custom:husly-dashboard",
  theme: query.get("theme") ?? "auto",
  power: "sensor.house_power",
  outdoor_temperature: "sensor.garden_temperature",
  main_climate: "climate.living",
  modes: ["input_select.house_mode"],
  maintenance: ["input_datetime.filter_cleaned"],
  quick_actions: [
    { name: "Good morning", icon: "mdi:weather-sunset-up", entity: "scene.good_morning" },
    { name: "Movie night", icon: "mdi:movie-open", entity: "scene.movie_night" },
    { name: "Good night", icon: "mdi:weather-night", entity: "scene.good_night" },
  ],
  ...config,
  ...(query.has("bare")
    ? { power: undefined, outdoor_temperature: undefined, main_climate: undefined, modes: undefined, maintenance: undefined, quick_actions: undefined }
    : {}),
});
for (const e of ["home_assistant_core", "zigbee2mqtt"])
  states[`update.${e}`] = {
    entity_id: `update.${e}`,
    state: "on",
    attributes: { friendly_name: e },
    last_changed: new Date().toISOString(),
    last_updated: new Date().toISOString(),
  };
card.hass = {
  states,
  entities,
  devices,
  areas,
  floors,
  user: { id: "1", name: "Alex", is_admin: !query.has("guest") },
  panels: Object.fromEntries(
    [
      ["history", "History", "mdi:chart-box", "history"],
      ["hacs", "HACS", "mdi:storefront-outline", "custom"],
      ["media-browser", "Media", "mdi:play-box-multiple", "media-browser"],
      ["home", "Overview", "mdi:home", "home"],
      ["lovelace", "Overview", "mdi:view-dashboard", "lovelace"],
      ["dashboard-workshop", "Workshop", "mdi:hammer-wrench", "lovelace"],
      ["energy", "Energy", "mdi:lightning-bolt", "energy"],
      ["a0d7b954_ssh", "Terminal", "mdi:console", "app"],
    ].map(([url_path, title, icon, component_name]) => [url_path, { url_path, title, icon, component_name }]),
  ),
  language: query.get("lang") ?? "en",
  locale: { time_format: query.get("clock") ?? "24" },
  config: {
    version: query.get("version") ?? "2026.12.4",
    components: ["hassio", "mqtt", "matter"],
    country: query.get("country") ?? "NO",
    currency: query.get("currency") ?? "NOK",
  },
  themes: { darkMode: matchMedia("(prefers-color-scheme: dark)").matches },
  formatEntityState: (s, state) => state ?? s.state,
  callWS: async (m) =>
    /^frontend\/set_/.test(m.type)
      ? ((t) => {
          prefs[t] = m.value;
          watchers[t].forEach((f) => f({ value: m.value }));
        })(m.type.split("_")[1])
      : m.type === "history/history_during_period"
        ? history(m)
        : m.type === "recorder/statistics_during_period"
          ? statistics(m)
          : /list/.test(m.type)
            ? []
            : m.type === "energy/get_prefs"
              ? { energy_sources: [{ type: "grid", flow_from: [{ stat_energy_from: "sensor.house_energy" }], power: [{ stat_rate: "sensor.house_power" }] }] }
              : m.type === "search/related"
                ? { automation: [] }
                : {},
  callService: async (...a) => {
    calls.push(a);
    console.info("service", ...a);
  },
  connection: {
    subscribeMessage: async (cb, q) => {
      if (q.type === "weather/subscribe_forecast") setTimeout(() => cb({ forecast: q.forecast_type === "hourly" ? hourly : daily }), 20);
      const t = /^frontend\/subscribe_(\w+)_data/.exec(q.type)?.[1];
      if (t) {
        watchers[t].push(cb);
        cb({ value: prefs[t] });
      }
      return () => {};
    },
  },
};
// A phone on its side in Home Assistant without the sidebar: there is only room for the camera to the right
if (query.has("side")) {
  for (const k of ["left", "right"]) document.documentElement.style.setProperty(`--safe-area-inset-${k}`, "59px");
  document.body.style.paddingRight = "59px";
  // side=left or side=right is where the camera is
  if (query.get("side")) Object.defineProperty(window, "orientation", { value: query.get("side") === "left" ? 90 : -90, configurable: true });
}
document.body.append(card);
