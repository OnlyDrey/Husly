// Husly: a home dashboard as one Lovelace card. No entity is hard coded; everything comes from Home Assistant and the card configuration.
import { LitElement, html, svg, nothing } from "lit";
import { live } from "lit/directives/live.js";
import { repeat } from "lit/directives/repeat.js";
import inter from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2";
if (!document.getElementById("husly-font-inter")) {
  const s = document.createElement("style");
  s.id = "husly-font-inter";
  s.textContent = `@font-face{font-family:"Husly Inter";src:url(${inter}) format("woff2");font-weight:100 900;font-display:swap}`;
  document.head.append(s);
}
import { styles } from "./styles.js";
import { msg, formatTime, tickHour, amount, formatHour, locale, currency, percent, isLang, setLocale, keyOf } from "./i18n/index.js";
import {
  TABS,
  DEAD,
  WEATHER,
  RATES,
  ENOVA,
  SUPPORT_CAP,
  SCHEME,
  OPTION_ICON,
  optIcon,
  day,
  arr,
  num,
  pct,
  ROOM_ICON,
  HEAD_ICON,
  SUBPAGE_ICON,
  battery,
  HAZARD,
  KNOB,
  MOVE,
  RUN_STATE,
  PHASE,
  PROGRAM,
  appIcon,
  VACUUM,
  SUCTION,
  VACUUM_ERROR,
  DOORS,
  GATES,
  hit,
  SUFFIX,
  MODES,
  ALARM,
  COVER,
  LOCK,
  buildTables,
  SUGGESTED_ICONS,
} from "./tables.js";
import { Draft } from "./draft.js";

buildTables();

// Headings that belong to Edit itself and cannot be renamed
const META = ["Sections", "Alerts", "Own sections", "Groups", "Name"];
const isMap = (x) => !!x && typeof x === "object" && !Array.isArray(x);

// Added to the dashboard page of Home Assistant. The header comes back while the dashboard is being edited
const KIOSK = `
  div:not(.edit-mode) > .header { display: none !important; }
  div:not(.edit-mode) > #view { padding-top: calc(var(--safe-area-inset-top, 0px) + var(--view-container-padding-top, 0px)) !important; }
  div:not(.edit-mode) > #view { --husly-top: max(9px, 18px - var(--safe-area-inset-top, 0px)); }
`;

class HuslyDashboard extends LitElement {
  static properties = {
    _wattHistory: { state: true },
    _coverDrag: { state: true },
    _heatHistory: { state: true },
    _mailOpen: { state: true },
    _vsel: { state: true },
    _vrep: { state: true },
    _vm: { state: true },
    _mapInfo: { state: true },
    _tab: { state: true },
    _room: { state: true },
    _filter: { state: true },
    _all: { state: true },
    _hist: { state: true },
    _ask: { state: true },
    _dragLight: { state: true },
    _temp: { state: true },
    _sub: { state: true },
    _sel: { state: true },
    _contractDraft: { state: true },
    _rateDraft: { state: true },
    _allRates: { state: true },
    _month: { state: true },
    _daySel: { state: true },
    _monthSel: { state: true },
    _yearPick: { state: true },
    _edit: { state: true },
    _dnd: { state: true },
    _undo: { state: true },
    _placesFor: { state: true },
    _menu: { state: true },
    _alertView: { state: true },
    _alertPick: { state: true },
    _alertOpen: { state: true },
    _look: { state: true },
    _hiddenOpen: { state: true },
    _linkEdit: { state: true },
    _nt: { state: true },
    _wasteOpen: { state: true },
    _pick: { state: true },
    _rel: { state: true },
    _msg: { state: true },
    _range: { state: true },
    _week: { state: true },
    _histErr: { state: true },
    _size: { reflect: true, attribute: "size" },
    _dark: { type: Boolean, reflect: true, attribute: "dark" },
  };

  constructor() {
    super();
    this._tab = "home";
    this._room = null;
    this._filter = "on";
    this._all = false;
    this._hist = {};
    this._ask = null;
    this._dragLight = null;
    this._temp = {};
    this._sub = null;
    this._sel = null;
    this._range = "d";
    this._rel = {};
    this._week = {};
    this._histErr = false;
    this._size = "s";
    this._draft = new Draft(this, "husly", ["_edit", "_look", "_override", "_linkEdit", "_contractDraft", "_rateDraft"]);
    this._seen = new Set();
    this._timers = {};
    this._onHash = () => this._readHash();
  }
  // Shown in the card picker. Husly needs no options to start.
  static getStubConfig() {
    return {};
  }
  setConfig(c) {
    if (c.rooms != null && !Array.isArray(c.rooms)) throw new Error('husly: "rooms" must be a list');
    this._base = { auto_rooms: true, battery_threshold: 20, night_from: 21, ...c, rooms: arr(c.rooms) };
    this._rebuild();
    this._applyKiosk();
    this.requestUpdate();
  }
  _season(l) {
    return l.filter((r) => !r.months || r.months.includes(new Date().getMonth() + 1));
  }

  // A custom order (saved in Home Assistant) takes precedence over room_order in the configuration
  _order(l) {
    const low = (x) => String(x).trim().toLowerCase(),
      o = arr(this._pref?.rooms).map(low),
      f = arr(this._base.room_order).map(low);
    f.forEach((k, i) => {
      if (!o.includes(k))
        o.splice(
          o.indexOf(
            f
              .slice(0, i)
              .reverse()
              .find((q) => o.includes(q)),
          ) + 1,
          0,
          k,
        );
    });
    const pos = (r) => {
      const i = o.indexOf(low(r.name));
      return i < 0 ? o.length : i;
    };
    return l
      .filter((r) => !this._pref?.hiddenRooms?.[r.name])
      .map((r, i) => [r, i])
      .sort((x, y) => pos(x[0]) - pos(y[0]) || x[1] - y[1])
      .map((x) => x[0]);
  }
  floors() {
    const m = new Map();
    this._c.rooms.forEach((r) => {
      const k = r.floor ?? msg("Other");
      if (!m.has(k)) m.set(k, { name: k, level: r.level, rooms: [] });
      m.get(k).rooms.push(r);
    });
    const o = arr(this._pref?.floors),
      rank = (f) => {
        const i = o.indexOf(f.name);
        if (i >= 0) return i - 1000;
        return f.name === msg("Other") ? 999 : f.level == null ? 500 : f.level < 0 ? 100 - f.level : f.level;
      };
    return [...m.values()].sort((a, b) => rank(a) - rank(b));
  }
  get admin() {
    return !!this._hass?.user?.is_admin;
  }
  // What is changed in Edit is stored in Home Assistant, not in the browser.
  // Administrators change the shared setup. Others only store what they have made different, on their own user.
  async _loadPref() {
    this._loadGrid();
    const C = this._hass.connection,
      set = (t, v) => {
        this[t === "system" ? "_shared" : "_own"] = v ?? {};
        this._mergePref();
        if (this._shared && this._own) this._draft.restore();
      };
    if (this._prefSub) return;
    const subs = (this._prefSub = ["system", "user"].map(async (t) => {
      try {
        return await C.subscribeMessage((m) => set(t, m.value), { type: `frontend/subscribe_${t}_data`, key: "husly" });
      } catch {
        try {
          set(t, (await this._hass.callWS({ type: `frontend/get_${t}_data`, key: "husly" }))?.value);
        } catch (e) {
          console.warn(`husly: could not load preferences (${t})`, e);
        }
      }
    }));
    await Promise.all(subs);
  }
  _mergePref() {
    const shared = this._shared ?? {},
      own = this._own ?? {},
      merged = this.admin ? { ...own, ...shared } : { ...shared, ...own };
    if (!this.admin) for (const k in own) if (isMap(own[k]) && isMap(shared[k])) merged[k] = { ...shared[k], ...own[k] };
    if (JSON.stringify(merged) === JSON.stringify(this._pref ?? {})) return;
    const before = this._pref ?? {};
    this._pref = merged;
    if (
      ["overrides", "hidden", "hiddenRooms", "roomIcons", "power", "shown", "sources", "belongs"].some(
        (k) => JSON.stringify(before[k]) !== JSON.stringify(merged[k]),
      ) ||
      JSON.stringify(before.lister?.["security-own"]) !== JSON.stringify(merged.lister?.["security-own"])
    )
      this._rebuild();
    else this._c = this._full = { ...this._full, rooms: this._order(arr(this._full?.rooms)) };
    this.requestUpdate();
  }
  _setPref(v) {
    const t = this.admin ? "_shared" : "_own",
      next = { ...this[t] };
    for (const [k, x] of Object.entries(v)) {
      const base = this.admin ? undefined : this._shared?.[k],
        same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
      if (isMap(x) && isMap(base)) next[k] = Object.fromEntries(Object.entries(x).filter(([q, y]) => !same(y, base[q])));
      else if (base !== undefined && same(x, base)) delete next[k];
      else next[k] = x;
    }
    this[t] = next;
    this._mergePref();
    this._hass
      .callWS({ type: `frontend/set_${this.admin ? "system" : "user"}_data`, key: "husly", value: next })
      .catch((e) => this._toast(msg("Could not save the setup"), e));
  }
  // "edit: admin" in the configuration keeps other users from changing their setup
  get _canEdit() {
    return this.admin || this._base?.edit !== "admin";
  }

  // Hiding works the same way for everything, whether it was found automatically or is in the configuration.
  // true hides it everywhere, and a list of places hides it only there.
  _isHidden(id) {
    return this._pref?.hidden?.[id] === true;
  }
  // The places a device can be shown
  _places(e) {
    const d = e.split(".")[0],
      c = this.st(e)?.attributes.device_class,
      gate = d === "cover" && GATES.includes(c),
      l =
        d === "light"
          ? ["home", "lights"]
          : d === "climate" || (d === "cover" && !gate)
            ? ["home", "climate"]
            : gate || ["lock", "alarm_control_panel"].includes(d) || (d === "binary_sensor" && (DOORS.includes(c) || HAZARD[c]))
              ? ["home", "security"]
              : d === "camera"
                ? ["home", "security"]
                : c === "battery" || d === "scene"
                  ? ["home", "more"]
                  : d === "switch"
                    ? ["energy"]
                    : ["media_player", "vacuum"].includes(d)
                      ? ["home"]
                      : [];
    if (this._isGuard(e)) l.push(...["home", "security"].filter((p) => !l.includes(p)));
    if (!l.includes("energy") && this._measured().some((x) => [x.id, x.power].includes(e))) l.push("energy");
    return this.areaName(e) && !["scene", "alarm_control_panel"].includes(d) && c !== "battery" ? [...l, "room"] : l;
  }
  _placeName(p, e) {
    return p === "room"
      ? this.areaName(e)
      : { home: msg("Home"), lights: msg("Lights"), climate: msg("Climate"), energy: msg("Energy"), security: msg("Security"), more: msg("More") }[p];
  }
  _shownAt(e) {
    const H = this._pref?.hidden?.[e];
    if (Array.isArray(H)) return this._places(e).filter((p) => !H.includes(p));
    return H || (this.admin && this._tagged(this._lb("hide")).includes(e)) ? [] : this._places(e);
  }
  _setShownAt(e, l) {
    const all = this._places(e),
      off = all.filter((p) => !l.includes(p)),
      run = () => {
        this._setPref({ hidden: { ...this._pref?.hidden, [e]: !off.length ? false : off.length === all.length ? true : off } });
        if (off.length < all.length && this.admin && arr(this._hass.entities?.[e]?.labels).includes(this._lb("hide"))) this._label(e, this._lb("hide"), false);
      };
    if (HAZARD[this.st(e)?.attributes.device_class] && off.includes("home") && this._shownAt(e).includes("home"))
      this.ask(msg("Hide {0}? Husly will no longer warn you if it goes off.", this.name(e)), msg("Hide"), run);
    else run();
  }
  // The configuration for the page that is open, without what is hidden only there
  _scope() {
    const p = this._room ? "room" : ["weather", "robot"].includes(this._tab) ? "home" : this._tab,
      H = this._pref?.hidden,
      k = this._scoped;
    if (k && k.p === p && k.full === this._full && k.H === H) return k.c;
    const c = Object.values(H ?? {}).some(Array.isArray) ? this._visible(this._full, p) : this._full;
    this._scoped = { p, H, full: this._full, c };
    return c;
  }
  _hide(e, on = true) {
    const run = () => {
      const name = this.name(e);
      this._setPref({ hidden: { ...this._pref?.hidden, [e]: on } });
      if (on)
        this._toast(
          msg("{0} is hidden", name),
          undefined,
          () => this._hide(e, false),
          this._places(e).length > 1 ? [msg("Choose pages"), () => (this._placesFor = e)] : null,
        );
      else if (this.admin && arr(this._hass.entities?.[e]?.labels).includes(this._lb("hide"))) this._label(e, this._lb("hide"), false);
      else this._toast(msg("{0} is shown again", name));
    };
    if (on && HAZARD[this.st(e)?.attributes.device_class])
      this.ask(msg("Hide {0}? Husly will no longer warn you if it goes off.", this.name(e)), msg("Hide"), run);
    else run();
  }
  _hideRoom(name, on = true) {
    this._setPref({ hiddenRooms: { ...this._pref?.hiddenRooms, [name]: on } });
    this._toast(on ? msg("{0} is hidden", name) : msg("{0} is shown again", name), undefined, on ? () => this._hideRoom(name, false) : undefined);
  }
  _hiddenList() {
    const rooms = Object.entries(this._pref?.hiddenRooms ?? {})
        .filter(([, on]) => on)
        .map(([n]) => n),
      own = Object.entries(this._pref?.hidden ?? {})
        .filter(([e, on]) => on && this._hass.states[e])
        .map(([e]) => e);
    return { rooms, devices: [...new Set([...own, ...(this.admin ? this._tagged(this._lb("hide")) : [])])] };
  }
  eye(name, run) {
    return html`<button class="rnd" aria-label="${msg("Hide")} ${name}" @click=${run}>${this.ic("mdi:eye-off-outline")}</button>`;
  }
  // Sources chosen under Admin come before the configuration, and the configuration before what is found
  _withSources(b) {
    const S = this._pref?.sources ?? {},
      own = Object.fromEntries(Object.entries(S).filter(([, v]) => v));
    if (this._pref?.power && !("power" in S)) own.power = this._pref.power;
    return { ...b, ...own };
  }
  // The configuration without what is hidden everywhere, or on the given place
  _visible(b, place) {
    const gone = Object.entries(this._pref?.hidden ?? {})
        .filter(([, x]) => x === true || (place && Array.isArray(x) && x.includes(place)))
        .map(([e]) => e),
      H = new Set(gone),
      off = (e) => typeof e === "string" && H.has(e),
      keep = (l) => (Array.isArray(l) ? l.filter((e) => !off(e)) : off(l) ? [] : l),
      out = { ...b };
    if (!gone.length) return out;
    if (off(out.main_climate)) delete out.main_climate;
    for (const k of ["alarm", "garage_door", "locks", "doors", "cameras", "media", "vacuum", "modes", "admin", "maintenance", "batteries"])
      if (out[k] != null) out[k] = keep(out[k]);
    if (out.quick_actions) out.quick_actions = arr(out.quick_actions).filter((q) => !off(q.entity));
    if (out.devices) out.devices = arr(out.devices).filter((d) => !off(d.switch));
    if (out.other) out.other = arr(out.other).map((g) => ({ ...g, entities: keep(arr(g.entities)) }));
    out.rooms = arr(out.rooms).map((r) => {
      const x = { ...r };
      for (const k of ["lights", "blinds", "climate", "devices"]) if (x[k] != null) x[k] = keep(arr(x[k]));
      if (x.auto) {
        x.auto = { ...x.auto };
        for (const k of ["security", "appliances", "sensors", "media", "cameras"]) x.auto[k] = keep(arr(x.auto[k]));
      }
      return x;
    });
    out.hide = [...arr(b.hide), ...gone];
    return out;
  }
  _rebuild() {
    const b = this._visible(this._withSources(this._base));
    this._c = this._full = { ...b, rooms: this._order(this._season(b.rooms)) };
    this._reg = null;
    if (this._hass) this._resolve(this._hass);
  }
  _toast(t, e, undo, more) {
    if (e) console.warn("husly:", t, e);
    this._msg = t;
    this._undo = undo ?? null;
    this._more = more ?? null;
    clearTimeout(this._mt);
    this._mt = setTimeout(
      () => {
        this._msg = null;
        this._undo = null;
      },
      undo ? 8000 : 4000,
    );
  }

  // Ordering works the same way on every page. Saved per list with the rest of the preferences.
  _ord(key, l, id = (x) => x) {
    const o = arr(this._pref?.lister?.[key]),
      pos = (x) => {
        const i = o.indexOf(id(x));
        return i < 0 ? o.length : i;
      };
    return arr(l)
      .map((x, i) => [x, i])
      .sort((a, b) => pos(a[0]) - pos(b[0]) || a[1] - b[1])
      .map((x) => x[0]);
  }
  _saveList(key, ids) {
    this._setPref({ lister: { ...this._pref?.lister, [key]: ids } });
  }
  _saveRooms(ids) {
    const own = new Set(ids),
      q = [...ids];
    this._setPref({ rooms: [...this._c.rooms.map((r) => (own.has(r.name) ? q.shift() : r.name)), ...this._hiddenList().rooms] });
  }
  _ui(k, d) {
    this._uiC ??= (() => {
      try {
        return JSON.parse(localStorage.getItem("husly-dashboard") ?? "{}");
      } catch {
        return {};
      }
    })();
    return this._uiC[k] ?? d;
  }
  _setUi(k, v) {
    this._ui(k);
    this._uiC = { ...this._uiC, [k]: v };
    try {
      localStorage.setItem("husly-dashboard", JSON.stringify(this._uiC));
    } catch {
      /* only a convenience */
    }
    this.requestUpdate();
  }
  // Drag the handle or use the arrows. Rows move visually and are saved on release.
  // Name and room override for one device. Only affects this dashboard, nothing changes in Home Assistant.
  _editEntity(e) {
    const o = this._pref?.overrides?.[e] ?? {};
    this._msg = null;
    const to = this._pref?.belongs?.[e];
    this._override = {
      e,
      icon: o.icon ?? "",
      name: o.name ?? "",
      room: o.room ?? "",
      to: to?.to ?? "",
      control: !!(to ?? this._link(e))?.control,
      plug: this._link(e)?.plug ?? "",
    };
    this.requestUpdate();
  }
  // A plug can be there only to measure another device. It is then shown as part of that device: {plug: {to, control}}
  _link(e) {
    const [plug, x] = Object.entries(this._pref?.belongs ?? {}).find(([p, v]) => v?.to === e && this._hass.states[p]) ?? [];
    return plug ? { plug, power: this._measured().find((m) => m.switch === plug)?.power, switch: x.control ? plug : undefined, control: x.control } : null;
  }
  _isLinked(e) {
    const to = this._pref?.belongs?.[e]?.to;
    return !!to && !!this._hass.states[to];
  }
  _linkText(e) {
    const w = this._w(this._link(e)?.power);
    return w >= 1 ? `, ${num(w, 0)} W` : "";
  }
  // Devices a plug can belong to, with those in the same room first
  _targets(e) {
    const here = this.areaName(e);
    return arr(this._full?.rooms)
      .flatMap((r) =>
        [...arr(r.auto?.appliances), ...arr(r.auto?.media)].map((x) => ({ id: x, room: r.name, name: this._roomName(r, x), full: !!r.auto.info[x] })),
      )
      .filter((x) => x.id !== e && !this._isLinked(x.id))
      .sort((a, b) => (b.room === here) - (a.room === here) || `${a.room} ${a.name}`.localeCompare(`${b.room} ${b.name}`, locale()));
  }
  linkFields(o) {
    const M = this._measured(),
      plug = M.some((m) => m.switch === o.e && o.e.startsWith("switch.")),
      set = (v) => (this._override = { ...this._override, ...v }),
      T = this._targets(o.e),
      me = arr(this._full?.rooms).some((r) => [...arr(r.auto?.appliances), ...arr(r.auto?.media)].includes(o.e)),
      plugs = M.filter((m) => m.switch?.startsWith("switch.") && m.switch !== o.e && (m.switch === o.plug || !this._isLinked(m.switch)));
    const field = (label, value, l, none, change) =>
      html`<label class="fe"
        ><span>${label}</span
        ><select @change=${(k) => change(k.target.value)}>
          <option value="" ?selected=${!value}>${none}</option>
          ${l.map(([id, t]) => html`<option value=${id} ?selected=${id === value}>${t}</option>`)}
        </select></label
      >`;
    const full = o.to ? T.find((x) => x.id === o.to)?.full : this._full?.rooms.some((r) => r.auto?.info[o.e]);
    return html`${
      plug && T.length
        ? field(
            msg("Measures the power of"),
            o.to,
            T.map((x) => [x.id, `${x.name}, ${x.room}`]),
            msg("Only itself"),
            (v) => set({ to: v }),
          )
        : !plug && me && plugs.length
          ? field(
              msg("Power is measured by"),
              o.plug,
              plugs.map((m) => [m.switch, [m.name ?? this.name(m.switch), this.areaName(m.switch)].filter(Boolean).join(", ")]),
              msg("Nothing"),
              (v) => set({ plug: v }),
            )
          : nothing
    }${
      (o.to || o.plug) && full
        ? html`<div class="fe sw">
            <span>${msg("Show the switch of the plug")}</span
            ><button
              class="tog"
              role="switch"
              aria-checked=${o.control}
              aria-label="${msg("Show the switch of the plug")}"
              @click=${() => set({ control: !o.control })}
            >
              ${KNOB}
            </button>
          </div>`
        : nothing
    }`;
  }
  _saveOverride(tom) {
    const { e, name, room, icon } = this._override,
      { [e]: _, ...rest } = this._pref?.overrides ?? {},
      x = tom ? {} : { ...(name.trim() ? { name: name.trim() } : {}), ...(room ? { room } : {}), ...(icon?.trim() ? { icon: icon.trim() } : {}) };
    const now = this._pref?.belongs ?? {},
      { to, control, plug } = this._override,
      had = this._link(e)?.plug,
      belongs = { ...now };
    if (to || now[e]) belongs[e] = to ? { to, control } : null;
    if (had && had !== plug) belongs[had] = null;
    if (plug) belongs[plug] = { to: e, control };
    this._override = null;
    this._setPref({
      overrides: Object.keys(x).length ? { ...rest, [e]: x } : rest,
      ...(!tom && JSON.stringify(belongs) !== JSON.stringify(now) ? { belongs } : {}),
    });
    this._toast(tom ? msg("Using name and room from Home Assistant") : msg("Saved"));
  }
  overrideDialog() {
    const o = this._override;
    if (!o) return nothing;
    const h = this._hass,
      shut = () => {
        this._override = null;
        this.requestUpdate();
      },
      orig = this.st(o.e)?.attributes.friendly_name ?? o.e,
      x = h.entities?.[o.e];
    let a = x?.area_id,
      d = h.devices?.[x?.device_id];
    for (let i = 0; !a && d && i < 5; i++) {
      a = d.area_id;
      d = h.devices[d.parent_device_id];
    }
    const low = (t) => String(t).toLowerCase(),
      A = Object.values(h.areas ?? {})
        .filter((q) => !arr(this._c.exclude_areas).some((u) => low(u) === low(q.name)))
        .sort((p, q) => p.name.localeCompare(q.name, locale()));
    return html`<div class="scrim top" @click=${shut} @keydown=${(k) => k.key === "Escape" && shut()}>
      <section class="sheet appv" role="dialog" aria-modal="true" aria-label="${msg("Name, icon and room")}" @click=${(k) => k.stopPropagation()}>
        <header>
          <span class="an"><b>${msg("Name, icon and room")}</b><span>${orig}</span></span
          ><button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          <label class="fe"
            ><span>${msg("Name here")}</span
            ><input
              type="text"
              autocomplete="off"
              enterkeyhint="done"
              placeholder=${orig}
              .value=${o.name}
              @input=${(k) => (this._override = { ...this._override, name: k.target.value })}
              @keydown=${(k) => k.key === "Enter" && this._saveOverride()}
          /></label>
          ${this.iconField(o.icon, this.st(o.e)?.attributes.icon, (v) => (this._override = { ...this._override, icon: v }))}
          <label class="fe"
            ><span>${msg("Room here")}</span
            ><select @change=${(k) => (this._override = { ...this._override, room: k.target.value })}>
              <option value="" ?selected=${!o.room}>
                ${a && h.areas[a] ? msg("{0}, from Home Assistant", h.areas[a].name) : msg("Same as Home Assistant")}
              </option>
              ${A.filter((q) => q.area_id !== a).map((q) => html`<option value=${q.area_id} ?selected=${o.room === q.area_id}>${q.name}</option>`)}
            </select></label
          >
          ${
            arr(this._c.locks).includes(o.e) ||
            this._isGuard(o.e) ||
            arr(this._c.garage_door).includes(o.e) ||
            this.doors().includes(o.e) ||
            o.e.startsWith("vacuum.")
              ? html`<div class="fe sw">
                  <span>${msg("Alert on Home")}</span
                  ><button
                    class="tog"
                    role="switch"
                    aria-checked=${!this._alertOff(o.e)}
                    aria-label="${msg("Alert on Home")}"
                    @click=${() => this._setAlert(o.e, !this._alertOff(o.e))}
                  >
                    ${KNOB}
                  </button>
                </div>`
              : nothing
          }
          ${this.linkFields(o)}
          ${
            /^(input_)?number\./.test(o.e)
              ? html`<div class="fe">
                  <span>${msg("Shown as")}</span>
                  <div class="opts" role="group" aria-label="${msg("Shown as")}">
                    ${[
                      ["field", msg("Input field")],
                      ["step", msg("Plus and minus")],
                    ].map(
                      ([k, t]) =>
                        html`<button
                          aria-pressed=${(k === "field") === this._asField(o.e)}
                          @click=${() => this._setPref({ numbers: { ...this._pref?.numbers, [o.e]: k } })}
                        >
                          ${t}
                        </button>`,
                    )}
                  </div>
                </div>`
              : nothing
          }
          ${
            this._isGuard(o.e) && this._statesOf(o.e).length
              ? html`<div class="fe">
                  <span>${msg("Counts as unlocked")}</span>
                  <div class="opts tick" role="group" aria-label="${msg("Counts as unlocked")}">
                    ${this._statesOf(o.e).map(([k, t]) => {
                      const now = arr(this._pref?.counts?.[o.e]),
                        on = now.includes(k);
                      return html`<button
                        aria-pressed=${on}
                        @click=${() => this._setPref({ counts: { ...this._pref?.counts, [o.e]: on ? now.filter((x) => x !== k) : [...now, k] } })}
                      >
                        ${on ? this.ic("mdi:check") : nothing}${t}
                      </button>`;
                    })}
                  </div>
                </div>`
              : nothing
          }
          <p class="ak">${msg("Only affects this dashboard. Leave the name empty to use the one from Home Assistant.")}</p>
          <span class="kn2"
            >${this._pref?.overrides?.[o.e] ? html`<button class="pill" @click=${() => this._saveOverride(true)}>${msg("Reset")}</button>` : html`<button class="pill" @click=${shut}>${msg("Cancel")}</button>`}<button
              class="pill pri"
              @click=${() => this._saveOverride()}
            >
              ${msg("Save")}
            </button></span
          >
        </section>
      </section>
    </div>`;
  }
  // Temperature and humidity over time for a room, opened from Indoor climate
  climateDialog() {
    const r = this._climateRoom && this._c.rooms.find((q) => q.name === this._climateRoom);
    if (!r) return nothing;
    const shut = () => {
        this._climateRoom = null;
        this.requestUpdate();
      },
      E = [
        [r.temperature, msg("Temperature")],
        [r.humidity, msg("Humidity")],
      ].filter(([e]) => this.val(e) != null);
    return html`<div class="scrim" @click=${shut} @keydown=${(k) => k.key === "Escape" && shut()}>
      <section class="sheet appv broad" role="dialog" aria-modal="true" aria-label="${msg("Indoor climate, {0}", r.name)}" @click=${(k) => k.stopPropagation()}>
        <header>
          <span class="fi">${this.ic(r.icon ?? "mdi:home-thermometer")}</span><span class="an"><b>${r.name}</b><span>${msg("Indoor climate")}</span></span>
          <div class="filter mini" role="group" aria-label="${msg("Period")}">
            ${[
              ["d", msg("24 h")],
              ["u", msg("7 d")],
            ].map(([k, l]) => html`<button aria-pressed=${this._range === k} @click=${() => this._setRange(k, [r.temperature, r.humidity])}>${l}</button>`)}
          </div>
          <button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${this.climate(r)}
          ${E.map(
            ([e, n]) =>
              html`<button
                class="link"
                @click=${() => {
                  shut();
                  this.info(e);
                }}
              >
                ${n} ${msg("in Home Assistant")} ${this.ic("mdi:chevron-right")}
              </button>`,
          )}<button
            class="pill"
            @click=${() => {
              shut();
              this._go("room-" + r.name);
            }}
          >
            ${this.ic(r.icon ?? "mdi:door")}${msg("Open|verb")} ${r.name}
          </button>
        </section>
      </section>
    </div>`;
  }
  sorter(key, items, save, extra) {
    const D = this._dnd?.key === key ? this._dnd : null,
      many = !!save && items.length > 1,
      ids = items.map((x) => x.id),
      to = (i, t) => {
        const n = [...ids];
        n.splice(t, 0, n.splice(i, 1)[0]);
        save(n);
      };
    const down = (ev, i) => {
      ev.preventDefault();
      const h = ev.currentTarget,
        R = [...h.closest(".sorter").children].map((x) => x.getBoundingClientRect()),
        y0 = ev.clientY + window.scrollY,
        H = R[i].height,
        mid = R.map((x) => x.top + x.height / 2);
      let t = i;
      h.setPointerCapture(ev.pointerId);
      this._dnd = { key, i, t: i, dy: 0, H };
      const cy = ev.clientY;
      let my = cy,
        raf = 0;
      const place = () => {
        const dy = my + window.scrollY - y0,
          c = mid[i] + dy;
        t = mid.filter((x, k) => k !== i && x < c).length;
        this._dnd = { key, i, t, dy, H };
      };
      // Only scrolls when you drag towards the edge, and keeps going while you hold still there
      const edge = () => {
        const v = my < 110 && my < cy - 4 ? -8 : my > window.innerHeight - 110 && my > cy + 4 ? 8 : 0;
        if (v) {
          window.scrollBy(0, v);
          place();
        }
        raf = requestAnimationFrame(edge);
      };
      raf = requestAnimationFrame(edge);
      const move = (m) => {
        my = m.clientY;
        place();
      };
      const end = (m) => {
        cancelAnimationFrame(raf);
        h.removeEventListener("pointermove", move);
        h.removeEventListener("pointerup", end);
        h.removeEventListener("pointercancel", end);
        this._dnd = null;
        if (m.type === "pointerup" && t !== i) to(i, t);
      };
      h.addEventListener("pointermove", move);
      h.addEventListener("pointerup", end);
      h.addEventListener("pointercancel", end);
    };
    const y = (k) => (!D ? 0 : k === D.i ? D.dy : k > D.i && k <= D.t ? -D.H : k < D.i && k >= D.t ? D.H : 0);
    const tail = (x) => {
      const t = typeof extra === "function" ? extra(x.id) : null;
      return t && t !== nothing ? t : this._hass.states[x.id] ? this.eye(x.name, () => this._hide(x.id)) : nothing;
    };
    return html`<div class="card list sorter ${D ? "drag" : ""}">
      ${repeat(
        items,
        (x) => x.id,
        (x, i) =>
          html`<div class="row ${D?.i === i ? "held" : ""}" style="transform:translateY(${y(i)}px)">
            ${many ? html`<span class="grip" aria-hidden="true" @pointerdown=${(ev) => down(ev, i)}>${this.ic("mdi:drag-horizontal-variant")}</span>` : nothing}${this._hass.states[x.id] ? html`<button class="grow" aria-label="${msg("Change name or room, {0}", x.name)}" @click=${() => this._editEntity(x.id)}><b>${x.name}${this.ic("mdi:pencil-outline")}</b>${x.sub ? html`<span>${x.sub}</span>` : nothing}</button>` : x.edit ? html`<button class="grow" aria-label="${msg("Change {0}", x.name)}" @click=${x.edit}><b>${x.name}${this.ic("mdi:pencil-outline")}</b>${x.sub ? html`<span>${x.sub}</span>` : nothing}</button>` : html`<div class="grow"><b>${x.name}</b>${x.sub ? html`<span>${x.sub}</span>` : nothing}</div>`}
            ${many ? html`<div class="seg"><button aria-label="${msg("Move {0} up", x.name)}" ?disabled=${i === 0} @click=${() => to(i, i - 1)}>${this.ic("mdi:chevron-up")}</button><button aria-label="${msg("Move {0} down", x.name)}" ?disabled=${i === items.length - 1} @click=${() => to(i, i + 1)}>${this.ic("mdi:chevron-down")}</button></div>` : nothing}${tail(x)}
          </div>`,
      )}
    </div>`;
  }
  sortEnt(key, l, name = (e) => this.name(e), extra) {
    return this.sorter(
      key,
      this._ord(key, l).map((e) => ({ id: e, name: name(e), sub: this.areaName(e) })),
      (n) => this._saveList(key, n),
      extra,
    );
  }
  // Top right on every page: the profile menu, or "Done" while editing
  corner(editable = true) {
    return this._edit && editable
      ? html`<button class="tb fin" aria-pressed="true" @click=${() => (this._edit = false)}>${this.ic("mdi:check")}${msg("Done")}</button>`
      : html`<div class="crn">
          ${editable && this._canEdit ? html`<button class="rnd" aria-label="${msg("Edit page")}" @click=${() => this._startEdit()}>${this.ic("mdi:pencil-outline")}</button>` : nothing}
          ${this.avatar()}
        </div>`;
  }
  _startEdit() {
    this._edit = true;
    window.scrollTo(0, 0);
  }
  areaName(e) {
    const h = this._hass,
      x = h.entities?.[e],
      o = this._pref?.overrides?.[e]?.room;
    if (o && h.areas?.[o]) return h.areas[o].name;
    let a = x?.area_id,
      d = h.devices?.[x?.device_id];
    for (let i = 0; !a && d && i < 5; i++) {
      a = d.area_id;
      d = h.devices[d.parent_device_id];
    }
    return a ? h.areas?.[a]?.name : undefined;
  }
  // "Blind" in Office becomes "Office", "Blind wardrobe" in Bedroom becomes "Bedroom, wardrobe"
  placed(e, drop) {
    const a = this.areaName(e),
      n = this.name(e);
    if (!a || this._c.names?.[e]) return n;
    const rest = n
      .replace(drop, "")
      .replace(new RegExp(a.replace(/[^\p{L}\p{N} ]/gu, "."), "i"), "")
      .trim();
    return [a, rest].filter(Boolean).join(", ");
  }

  // Labels in Home Assistant decide what is shown. The label is created if it is missing.
  async _label(e, label, on) {
    const ws = (m) => this._hass.callWS(m);
    try {
      if (on && !(await ws({ type: "config/label_registry/list" })).some((l) => l.label_id === label))
        await ws({ type: "config/label_registry/create", name: label, icon: "mdi:view-dashboard-outline" });
      const cur = arr((await ws({ type: "config/entity_registry/get", entity_id: e })).labels);
      await ws({ type: "config/entity_registry/update", entity_id: e, labels: on ? [...new Set([...cur, label])] : cur.filter((l) => l !== label) });
      this._toast(
        on
          ? label === this._lb("hide")
            ? msg("{0} is hidden", this.name(e))
            : msg("{0} was added", this.name(e))
          : label === this._lb("hide")
            ? msg("{0} is shown again", this.name(e))
            : msg("{0} was removed", this.name(e)),
      );
    } catch (x) {
      this._toast(msg("Could not change the label in Home Assistant"), x);
    }
  }
  // husly_hide, husly_show and so on, or the names given under "labels" in the configuration
  _lb(k) {
    return this._base?.labels?.[k] ?? `husly_${k}`;
  }
  _tagged(label) {
    const h = this._hass;
    return Object.keys(h.entities ?? {}).filter(
      (e) => arr(h.entities[e].labels).includes(label) && h.states[e] && (label === this._lb("hide") || !this._isHidden(e)),
    );
  }
  _sorted(r, l) {
    const o = arr(this._pref?.roomPrefs?.[r.name]?.order),
      pos = (e) => {
        const i = o.indexOf(e);
        return i < 0 ? o.length : i;
      };
    return arr(l)
      .map((e, i) => [e, i])
      .sort((x, y) => pos(x[0]) - pos(y[0]) || x[1] - y[1])
      .map((x) => x[0]);
  }
  _saveIn(r, n) {
    this._roomPref(r, { order: [...arr(this._pref?.roomPrefs?.[r.name]?.order).filter((e) => !n.includes(e)), ...n] });
  }
  _roomPref(r, v) {
    const d = this._pref?.roomPrefs ?? {};
    this._setPref({ roomPrefs: { ...d, [r.name]: { ...d[r.name], ...v } } });
  }
  _move(list, i, d) {
    const l = [...list];
    [l[i], l[i + d]] = [l[i + d], l[i]];
    return l;
  }
  // Builds the rooms from areas, devices and labels. Fields in "rooms" override what is found automatically.
  _resolve(h) {
    let b = this._base && this._visible(this._withSources(this._base));
    const n = Object.keys(h.states).length,
      R = this._reg;
    if (!b || (!b.auto_rooms && !b.rooms.some((r) => r.areas || r.label)) || !h.areas || !h.entities) return;
    if (R && R.a === h.areas && R.e === h.entities && R.d === h.devices && R.f === h.floors && R.n === n) return;
    this._reg = { a: h.areas, e: h.entities, d: h.devices, f: h.floors, n };
    const low = (x) => String(x).trim().toLowerCase(),
      areas = Object.values(h.areas),
      find = (x) => areas.find((a) => low(a.name) === low(x) || a.area_id === x);
    const own = new Set(b.rooms.flatMap((r) => ["lights", "blinds", "climate"].flatMap((k) => arr(r[k])))); // already placed by hand
    [...own].forEach((e) => arr(h.states[e]?.attributes.entity_id).forEach((m) => own.add(m)));
    // Names and rooms set in Edit take precedence over both Home Assistant and the configuration
    const overridesMap = this._pref?.overrides ?? {},
      ownNames = Object.fromEntries(
        Object.entries(overridesMap)
          .filter(([, x]) => x.name)
          .map(([e, x]) => [e, x.name]),
      ),
      move = new Map();
    if (Object.keys(ownNames).length)
      b = { ...b, names: { ...b.names, ...ownNames }, devices: arr(b.devices).map((d) => (ownNames[d.switch] ? { ...d, name: ownNames[d.switch] } : d)) };
    // Devices can have sub-devices (Matter, for instance). They inherit area and labels from the main device.
    const chain = (e) => {
      const out = [];
      let d = h.devices?.[h.entities[e]?.device_id];
      while (d && !out.includes(d)) {
        out.push(d);
        d = h.devices[d.parent_device_id];
      }
      return out;
    };
    const root = (e) => chain(e).at(-1)?.id,
      labels = (e) => [...arr(h.entities[e]?.labels), ...chain(e).flatMap((d) => arr(d.labels)), ...(this._isHidden(e) ? [this._lb("hide")] : [])],
      area = (e) =>
        (h.areas[overridesMap[e]?.room] ? overridesMap[e].room : null) ??
        move.get(root(e)) ??
        h.entities[e]?.area_id ??
        chain(e).find((d) => d.area_id)?.area_id ??
        null;
    // Sensors and appliances move as one, since a device consists of many entities
    for (const [e, x] of Object.entries(overridesMap)) if (x.room && h.areas[x.room] && /^(binary_)?sensor\./.test(e) && root(e)) move.set(root(e), x.room);
    // "doors" and "cameras" in the configuration are a starting point. New devices are added on their own unless the same device is already represented.
    // What is left out for another reason than being hidden is kept in this._omittedDoors, and can be shown from Edit on Security.
    const shown = (e) => !!this._pref?.shown?.[e],
      discover = (d, selected, ok) => {
        const dev = (e) => root(e) ?? e,
          claimed = new Set(
            Object.keys(h.states)
              .filter((e) => e.startsWith(d) && hit(e, selected))
              .map(dev),
          );
        return Object.keys(h.states).filter((e) => {
          const x = h.entities[e],
            a = area(e);
          return (
            e.startsWith(d) &&
            !x?.hidden &&
            !x?.entity_category &&
            !claimed.has(dev(e)) &&
            !hit(e, b.hide) &&
            !labels(e).includes(this._lb("hide")) &&
            !arr(b.exclude_areas).some((u) => low(u) === low(h.areas[a]?.name)) &&
            ok(e, dev(e))
          );
        });
      };
    // Alarm, locks, garage door, electricity price and mail are found on their own when they are not configured
    const every = (d, f) =>
        Object.keys(h.states).filter(
          (e) => e.startsWith(d) && !h.entities[e]?.hidden && !hit(e, b.hide) && !labels(e).includes(this._lb("hide")) && f(h.states[e].attributes, e),
        ),
      first = (d, f) => every(d, f)[0];
    const found = {
      alarm: b.alarm ?? every("alarm_control_panel.", () => true),
      locks: b.locks ?? every("lock.", (_, e) => !h.entities[e]?.entity_category),
      // The heat source that can also cool, which in practice is the heat pump
      main_climate: b.main_climate ?? first("climate.", (a) => arr(a.hvac_modes).includes("cool")),
      garage_door: b.garage_door ?? every("cover.", (a) => GATES.includes(a.device_class)),
      electricity_price: b.electricity_price ?? first("sensor.", (a) => Array.isArray(a.raw_today)),
      ...this._house(h, b),
      mail: b.mail ?? first("sensor.", (_, e) => /posten.*_next_relative$/.test(e)),
    };
    b = { ...b, ...Object.fromEntries(Object.entries(found).filter(([, v]) => v != null)) };
    // Doors in appliances are shown with the appliance, and one without a device is often a helper that is not a door
    const others = (id) => Object.keys(h.states).filter((e) => root(e) === id),
      omitted = [],
      door = (e, id) => {
        if (!DOORS.includes(h.states[e].attributes.device_class)) return false;
        if (shown(e)) return true;
        const why = !h.entities[e]?.device_id
          ? "device"
          : others(id).some(
                (q) =>
                  /^(climate|fan)\./.test(q) || arr(h.states[q].attributes.options).includes("finished") || /oven|stekeovn|fridge|freezer|kjol|frys/.test(q),
              )
            ? "appliance"
            : null;
        if (why) omitted.push([e, why]);
        return !why;
      };
    b = { ...b, doors: [...arr(b.doors), ...discover("binary_sensor.", b.doors, door)] };
    this._omittedDoors = omitted;
    b = { ...b, cameras: [...arr(b.cameras), ...discover("camera.", b.cameras, () => true)] };
    const lrooms = b.rooms.map((r) => r.label).filter(Boolean),
      by = new Map(),
      lab = new Map(),
      put = (m, k, e) => (m.get(k) ?? m.set(k, []).get(k)).push(e);
    for (const e of Object.keys(h.states)) {
      if (!/^(light|cover|climate|sensor)\./.test(e) || hit(e, b.hide) || h.entities[e]?.hidden || h.entities[e]?.entity_category || own.has(e)) continue;
      const L = labels(e);
      if (L.includes(this._lb("hide"))) continue;
      const l = lrooms.find((x) => L.includes(x));
      l ? put(lab, l, e) : put(by, area(e), e);
    }
    const extra = new Map(); // husly_show: shown in the room the entity belongs to
    for (const e of Object.keys(h.entities))
      if (h.states[e] && arr(h.entities[e].labels).includes(this._lb("show")) && !arr(h.entities[e].labels).includes(this._lb("hide"))) put(extra, area(e), e);
    for (const e of Object.keys(this._pref?.shown ?? {})) if (shown(e) && h.states[e] && !labels(e).includes(this._lb("hide"))) put(extra, area(e), e);
    const seen = (l) => (l == null ? l : arr(l).filter((e) => !labels(e).includes(this._lb("hide"))));
    const pick = (es) => {
      const cls = (e) => h.states[e].attributes.device_class,
        out = {};
      out.lights = es.filter((e) => e.startsWith("light."));
      out.blinds = es.filter((e) => e.startsWith("cover.") && !GATES.includes(cls(e)));
      out.climate = es.filter((e) => e.startsWith("climate.") && e !== b.main_climate);
      // Room sensor: a device that measures both temperature and humidity, preferably with a battery. That avoids ovens and bathroom fans.
      const dev = new Map();
      es.filter((e) => e.startsWith("sensor.")).forEach((e) => put(dev, root(e) ?? e, e));
      const has = (l, c) => l.find((e) => cls(e) === c),
        all = (d) => Object.keys(h.states).filter((e) => root(e) === d);
      const best = [...dev]
        .filter(([, l]) => has(l, "temperature") && has(l, "humidity"))
        .sort((x, y) => !!has(all(y[0]), "battery") - !!has(all(x[0]), "battery"))[0]?.[1];
      if (!best) {
        // Fallback: a pair with the same name, for example x_temperature and x_humidity
        const t = es.find((e) => cls(e) === "temperature" && es.some((f) => cls(f) === "humidity" && f.replace(/_[^_]+$/, "") === e.replace(/_[^_]+$/, "")));
        if (t) {
          out.temperature = t;
          out.humidity = es.find((f) => cls(f) === "humidity" && f.replace(/_[^_]+$/, "") === t.replace(/_[^_]+$/, ""));
        }
      }
      if (best) {
        out.temperature = has(best, "temperature");
        out.humidity = has(best, "humidity");
      }
      return out;
    };
    const build = (r, as) => {
      const es = [...as.flatMap((a) => by.get(a.area_id) ?? []), ...(r.label ? (lab.get(r.label) ?? []) : [])],
        x = pick(es),
        live = (e) => e && h.states[e] && !DEAD.includes(h.states[e].state),
        a0 = as.find((a) => live(a.temperature_entity_id));
      if (a0) x.temperature = a0.temperature_entity_id;
      const hu = as.find((a) => live(a.humidity_entity_id));
      if (hu) x.humidity = hu.humidity_entity_id;
      const fl = h.floors?.[as.find((a) => a.floor_id)?.floor_id],
        m = {
          ...x,
          floor: fl?.name,
          level: fl?.level,
          ...r,
          icon: this._pref?.roomIcons?.[r.name] ?? r.icon ?? as.find((a) => a.icon)?.icon ?? ROOM_ICON.find(([t]) => t.test(r.name))?.[1] ?? "mdi:door",
        };
      const base = as.flatMap((a) => extra.get(a.area_id) ?? []);
      m.areaIds = as.map((a) => a.area_id);
      if (r.lights && (as.length || r.label)) m.lights = [...new Set([...arr(r.lights), ...x.lights])];
      ["lights", "blinds", "climate"].forEach((k) => (m[k] = seen(m[k])));
      m.devices = [...new Set([...arr(r.devices), ...base])].filter((e) => !["lights", "blinds", "climate"].some((k) => arr(m[k]).includes(e)));
      m.auto = this._auto(h, b, m, root, labels, area);
      return m;
    };
    const used = new Set(),
      rooms = b.rooms.map((r) => {
        const as = arr(r.areas ?? (b.auto_rooms ? r.name : []))
          .map(find)
          .filter(Boolean);
        as.forEach((a) => used.add(a.area_id));
        return build(r, as);
      });
    if (b.auto_rooms) {
      const lvl = (a) => h.floors?.[a.floor_id]?.level ?? 0;
      areas
        .filter((a) => !used.has(a.area_id) && !arr(b.exclude_areas).some((u) => low(u) === low(a.name)) && !arr(a.labels).includes(this._lb("hide")))
        .sort((x, y) => lvl(y) - lvl(x) || x.name.localeCompare(y.name, locale()))
        .forEach((a) => {
          const m = build({ name: a.name }, [a]);
          if (m.lights.length || m.blinds.length || m.climate.length || m.temperature || m.devices.length || m.auto.count) rooms.push(m);
        });
      const lost = pick(by.get(null) ?? []);
      if (lost.lights.length || lost.blinds.length || lost.climate.length)
        rooms.push({ name: msg("No area"), icon: "mdi:map-marker-question-outline", lights: lost.lights, blinds: lost.blinds, climate: lost.climate });
    }
    this._c = this._full = { ...b, rooms: this._order(this._season(rooms)) };
    // Labels across rooms
    const tagged = (t, d) => Object.keys(h.states).filter((e) => e.startsWith(d) && labels(e).includes(t));
    const doors = tagged(this._lb("door"), "binary_sensor.").filter((e) => DOORS.includes(h.states[e].attributes.device_class));
    if (doors.length) this._c.doors = [...new Set([...arr(b.doors), ...doors])];
    const hide = Object.keys(h.entities).filter((e) => labels(e).includes(this._lb("hide")));
    if (hide.length) this._c.hide = [...arr(b.hide), ...hide];
    if (R) this._loadHist();
    this.requestUpdate();
  }
  // Everything else in the room: locks, doors, detectors, appliances, switches, sensors and speakers. Settings and diagnostics are left out.
  _auto(h, b, m, root, labels, area) {
    const A = { security: [], appliances: [], sensors: [], media: [], cameras: [], name: {}, info: {} },
      areaIds = new Set(m.areaIds),
      G = new Map();
    if (areaIds.size)
      for (const e of Object.keys(h.states)) {
        const x = h.entities[e];
        if (!x || x.hidden || x.entity_category || hit(e, b.hide) || !areaIds.has(area(e))) continue;
        const k = root(e) ?? e;
        (G.get(k) ?? G.set(k, []).get(k)).push(e);
      }
    const cls = (e) => h.states[e].attributes.device_class,
      own = new Set(["lights", "blinds", "climate", "devices"].flatMap((k) => arr(m[k]))),
      hid = (e) => labels(e).includes(this._lb("hide")),
      put = (k, e, n, i) => {
        if (own.has(e) || hid(e) || this._isLinked(e)) return;
        A[k].push(e);
        if (n && !b.names?.[e]) A.name[e] = n;
        if (i) A.info[e] = { ...i, icon: this._ownIcon(e) ?? i.icon };
      };
    const conf = arr(b.devices).filter((d) => !d.switch.startsWith("climate.") && h.states[d.switch] && areaIds.has(area(d.switch))),
      used = new Set(),
      low = (x) =>
        String(x ?? "")
          .trim()
          .toLowerCase();
    for (const [k, es] of G) {
      const dv = h.devices?.[k],
        n = dv?.name_by_user || dv?.name,
        d = (t) => es.filter((e) => e.startsWith(t + ".")),
        bin = d("binary_sensor");
      d("lock").forEach((e) => put("security", e));
      d("cover")
        .filter((e) => GATES.includes(cls(e)))
        .forEach((e) => put("security", e));
      bin.filter((e) => HAZARD[cls(e)]).forEach((e) => put("security", e, n));
      const prog = d("sensor").find((e) => {
        const o = arr(h.states[e].attributes.options);
        return o.includes("run") && o.includes("finished");
      });
      if (prog) {
        let c = conf.find((q) => low(q.name) === low(n));
        if (c) used.add(c);
        c ??= this._link(prog) ?? undefined;
        const f = (l, t, q) => l.find((e) => t.test(`${h.entities[e]?.translation_key ?? ""} ${e}`) && (!q || cls(e) === q));
        put("appliances", prog, n, {
          c,
          prog,
          icon: c?.icon ?? appIcon(n ?? "", "mdi:washing-machine"),
          remaining: f(d("sensor"), /remaining|tid_igjen/, "duration"),
          progress: f(d("sensor"), /progress|fremdrift/),
          door: bin.find((e) => cls(e) === "door"),
        });
        continue;
      }
      bin.filter((e) => DOORS.includes(cls(e)) && (hit(e, b.doors) || labels(e).includes(this._lb("door")))).forEach((e) => put("security", e));
      d("media_player").forEach((e) => put("media", e, n && low(n) !== low(m.name) ? n : dv?.model));
      d("camera")
        .filter((e) => hit(e, b.cameras))
        .forEach((e) => put("cameras", e));
      const main = ["light", "climate", "camera", "media_player", "cover", "lock"].some((t) => d(t).length),
        sw = d("switch").filter((e) => !conf.some((q) => q.switch === e));
      if (!main)
        sw.filter((e) => !/child_?lock|barnesikring|_led|indicat|do_not_disturb/.test(e)).forEach((e) =>
          put("appliances", e, sw.length === 1 ? n : undefined, {
            c: ((q, l) => (q || l?.power) && { switch: l?.switch ?? e, power: q ?? l.power })(
              d("sensor").find((q) => cls(q) === "power"),
              this._link(e),
            ),
            icon: h.states[e].attributes.icon ?? appIcon(n ?? e, "mdi:power-plug"),
          }),
        );
      ["fan", "humidifier", "vacuum", "water_heater", "lawn_mower", "valve"].forEach((t) => d(t).forEach((e) => put("appliances", e)));
      // One row per sensor device, with its values together
      if (main || !dv || d("switch").length || d("fan").length) continue;
      const S = [["temperature"], ["humidity"], ["illuminance"], MOVE, ["carbon_dioxide"], ["pm25"], ["volume"], ["enum"]]
        .map((c) => es.find((e) => /^(binary_)?sensor\./.test(e) && c.includes(cls(e))))
        .filter(Boolean);
      if (es.includes(m.temperature) && !S.some((e) => [...MOVE, "illuminance", "carbon_dioxide", "pm25"].includes(cls(e)))) continue;
      if (S.length && !hid(S[0]))
        put("sensors", S[0], n, {
          s: S.filter((e) => !hid(e)),
          icon: S.some((e) => MOVE.includes(cls(e)))
            ? "mdi:motion-sensor"
            : appIcon(n ?? "", cls(S[0]) === "temperature" ? "mdi:thermometer" : "mdi:information-outline"),
        });
    }
    conf
      .filter((c) => !used.has(c))
      .reverse()
      .forEach((c) => {
        put("appliances", c.switch, c.name, { c, icon: c.icon });
        if (A.appliances.at(-1) === c.switch) A.appliances.unshift(A.appliances.pop());
      });
    for (const e of arr(this._pref?.lister?.["security-own"]))
      if (h.states[e] && areaIds.has(area(e)) && !hit(e, b.hide) && !A.security.includes(e)) put("security", e);
    const rank = (e) => (e.startsWith("lock.") ? (arr(b.locks).includes(e) ? 0 : 3) : e.startsWith("cover.") ? 1 : DOORS.includes(cls(e)) ? 2 : 4);
    A.security.sort((x, y) => rank(x) - rank(y));
    A.count = ["security", "appliances", "sensors", "media", "cameras"].reduce((q, k) => q + A[k].length, 0);
    return A;
  }
  getCardSize() {
    return 20;
  }
  getGridOptions() {
    return { columns: "full" };
  }

  // Only render when an entity we actually show has changed
  set hass(h) {
    const o = this._hass;
    this._hass = h;
    if (setLocale(h, this._base?.language)) {
      buildTables();
      this._reg = null;
      this.requestUpdate();
    }
    this._resolve(h);
    this._dark = this._c?.theme === "dark" || (this._c?.theme !== "light" && !!h.themes?.darkMode);
    if (!o || Object.keys(o.states).length !== Object.keys(h.states).length || [...this._seen].some((e) => o.states[e] !== h.states[e])) this.requestUpdate();
    if (!o) {
      this._loadHist();
      this._loadPref();
    }
    this._subWx();
    this._subNt();
    this._applyKiosk();
  }
  get hass() {
    return this._hass;
  }
  // Hides the header and the sidebar of Home Assistant while this dashboard is open.
  // kiosk: true, "header", "sidebar", or an entity that turns it on and off
  _applyKiosk(open = this.isConnected) {
    const k = this._base?.kiosk,
      entity = typeof k === "string" && k.includes("."),
      on = open && !!k && (!entity || this._hass?.states[k]?.state === "on"),
      header = on && k !== "sidebar",
      sidebar = on && k !== "header";
    if (header !== !!this._kioskStyle?.isConnected) {
      this._kioskStyle?.remove();
      this._kioskStyle = null;
      if (header) {
        let n = this;
        while (n && n.localName !== "hui-root") n = n.assignedSlot ?? n.parentNode ?? n.host;
        if (n?.shadowRoot) {
          this._kioskStyle = document.createElement("style");
          this._kioskStyle.textContent = KIOSK;
          n.shadowRoot.append(this._kioskStyle);
        }
      }
      requestAnimationFrame(() => this._measure());
    }
    // Home Assistant hides the sidebar itself. Leave it alone if something else, such as the app, has already asked for it
    if (sidebar !== !!this._kioskSidebar && (this._kioskSidebar || !this._hass?.kioskMode)) {
      this._kioskSidebar = sidebar;
      window.dispatchEvent(new CustomEvent("hass-kiosk-mode", { detail: { enable: sidebar } }));
    }
  }
  // The part of the screen that the keyboard leaves free, so dialogs with a text field stay inside it
  _onView = () => {
    const v = window.visualViewport;
    this.style.setProperty("--free", Math.round(v.height) + "px");
    this.style.setProperty("--free-top", Math.max(0, Math.round(v.offsetTop)) + "px");
    this._reveal();
  };
  // The keyboard of a phone makes a dialog lower after the browser has scrolled to the field, so the field has to be found again
  _reveal() {
    const el = this.shadowRoot?.activeElement;
    if (!el?.matches("input, textarea, select, ha-icon-picker")) return;
    let box = el.parentElement;
    while (box && !(/auto|scroll/.test(getComputedStyle(box).overflowY) && box.scrollHeight > box.clientHeight)) box = box.parentElement;
    if (!box) return;
    const r = el.getBoundingClientRect(),
      b = box.getBoundingClientRect(),
      // Room for the label above the field
      top = b.top + 34;
    if (r.top < top || r.bottom > Math.min(b.bottom, window.visualViewport.offsetTop + window.visualViewport.height) - 12) box.scrollTop += r.top - top;
  }
  _onFocus = this.addEventListener("focusin", () => setTimeout(() => this._reveal(), 350));
  // Kiosk mode can hide the header without resetting --header-height, so the position is measured instead
  // A phone on its side has the camera to the left or right. Home Assistant leaves room for it, but not to the left when its
  // sidebar is hidden. An iPhone also reports the same room on both sides, so the way it is turned tells where the camera is.
  _sides() {
    const style = getComputedStyle(this),
      inset = (k) => parseFloat(style.getPropertyValue(`--safe-area-inset-${k}`)) || 0,
      l = inset("left"),
      r = inset("right"),
      turn = window.orientation ?? screen.orientation?.angle,
      both = l > 0 && l === r,
      // The other side only needs to stay clear of the round corners
      need = { l: both && (turn === -90 || turn === 270) ? Math.min(l, 14) : l, r: both && turn === 90 ? Math.min(r, 14) : r },
      gaps = () => {
        const b = this.getBoundingClientRect();
        return { l: Math.max(0, Math.round(b.left)), r: Math.max(0, Math.round(document.documentElement.clientWidth - b.right)) };
      },
      set = (k, v) => this.style.getPropertyValue(k) !== v + "px" && this.style.setProperty(k, v + "px"),
      same = (a, b) => b > 0 && Math.abs(a - b) <= 1;
    // Takes back what Home Assistant has left empty on the side without the camera
    set("--pull-l", 0);
    set("--pull-r", 0);
    const from = gaps(),
      empty = { l: same(from.l, l), r: same(from.r, r) };
    for (const k of ["l", "r"]) if (empty[k]) set(`--pull-${k}`, Math.max(0, from[k] - need[k]));
    // --sl and --sr are what is still missing, and --strip-l and --strip-r what is empty and gets the color of the page
    const now = gaps();
    for (const k of ["l", "r"]) {
      set(`--s${k}`, Math.max(0, need[k] - now[k]));
      set(`--strip-${k}`, empty[k] ? now[k] : 0);
    }
  }
  _measure() {
    if (!this.isConnected) return;
    this._sides();
    const t = Math.max(0, Math.round(this.getBoundingClientRect().top + window.scrollY));
    if (t !== this._topOffset && t < 200) {
      this._topOffset = t;
      this.style.setProperty("--top", t + "px");
    }
  }
  updated() {
    this._measure();
  }

  connectedCallback() {
    super.connectedCallback();
    this._draft.listen();
    this._resizeObserver = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      this._size = w >= 1080 ? "l" : w >= 680 ? "m" : "s";
    });
    this._resizeObserver.observe(this);
    this._clock = setInterval(() => {
      this._subWx();
      this.requestUpdate();
    }, 60000);
    this._hTimer = setInterval(() => this._loadHist(), 600000);
    window.visualViewport?.addEventListener("resize", this._onView);
    window.visualViewport?.addEventListener("scroll", this._onView);
    window.addEventListener("popstate", this._onHash);
    window.addEventListener("hashchange", this._onHash);
    this._readHash();
    [100, 600, 2000].forEach((t) => setTimeout(() => this._measure(), t));
    this._applyKiosk();
    window.addEventListener("resize", (this._onSize ??= () => this._measure()));
    // Turning a phone from one side to the other does not change the size
    window.addEventListener("orientationchange", this._onSize);
    if (this._hass) {
      this._loadHist();
      this._loadPref();
      this._subWx();
      this._subNt();
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this._draft.stop();
    this._applyKiosk(false);
    window.removeEventListener("resize", this._onSize);
    window.removeEventListener("orientationchange", this._onSize);
    this._unWx();
    this._ntSub?.p?.then((u) => u?.()).catch(() => {});
    this._ntSub = null;
    this._prefSub?.forEach((p) => p.then((u) => u?.()).catch(() => {}));
    this._prefSub = null;
    this._menu = false;
    this._resizeObserver.disconnect();
    clearInterval(this._clock);
    clearInterval(this._hTimer);
    window.visualViewport?.removeEventListener("resize", this._onView);
    window.visualViewport?.removeEventListener("scroll", this._onView);
    window.removeEventListener("popstate", this._onHash);
    window.removeEventListener("hashchange", this._onHash);
  }

  // Weather: Home Assistant pushes a new forecast whenever it changes
  get wxE() {
    return this._c.weather ?? Object.keys(this._hass.states).find((e) => e.startsWith("weather.") && !this._hass.entities?.[e]?.hidden);
  }
  // Outdoor temperature from the chosen sensor or weather service, and otherwise from the weather service that is shown
  _outTemp() {
    const e = this._c.outdoor_temperature,
      wx = (x) => {
        const t = parseFloat(x && this.ok(x)?.attributes.temperature);
        return Number.isNaN(t) ? undefined : t;
      };
    return (e?.startsWith("weather.") ? wx(e) : this.val(e)) ?? wx(this.wxE);
  }
  _subWx() {
    const e = this._c && this.isConnected && this.wxE,
      f = e && (this._hass.states[e]?.attributes.supported_features ?? 0),
      C = this._hass?.connection;
    if (!f || !C?.subscribeMessage || this._wxS?.e === e) return;
    this._unWx();
    const S = (this._wxS = { e, un: [] });
    this._wx ??= {};
    for (const [bit, type] of [
      [2, "hourly"],
      [1, "daily"],
    ])
      if (f & bit)
        S.un.push(
          C.subscribeMessage(
            (m) => {
              this._wx = { ...this._wx, [type]: arr(m.forecast) };
              this.requestUpdate();
            },
            { type: "weather/subscribe_forecast", entity_id: e, forecast_type: type },
          ).catch((x) => {
            console.warn("husly: could not load the weather forecast", x);
            if (this._wxS === S)
              setTimeout(() => {
                if (this._wxS === S) this._wxS = null;
              }, 60000);
          }),
        );
  }
  _unWx() {
    arr(this._wxS?.un).forEach((q) => q.then((u) => u?.()).catch(() => {}));
    this._wxS = null;
  }

  // Navigation lives in the hash, so the back button on a phone works
  _readHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith("room-")) {
      this._room = h.slice("room-".length);
      this._sel = null;
      this._range = "d";
      return;
    }
    this._room = null;
    this._sel = null;
    const [tab, sub] = h.split("/");
    this._tab = ["weather", "robot"].includes(tab) || TABS.some((x) => x[0] === tab) ? tab : "home";
    this._sub = sub ?? null;
  }
  _go(h) {
    this._edit = false;
    if (h !== decodeURIComponent(location.hash.slice(1))) history.pushState(null, "", "#" + encodeURIComponent(h));
    this._readHash();
    window.scrollTo({ top: 0 });
  }

  // Data
  st(e) {
    if (!e) return;
    this._seen.add(e);
    return this._hass.states[e];
  }
  ok(e) {
    const s = this.st(e);
    return s && !DEAD.includes(s.state) ? s : undefined;
  }
  val(e) {
    const s = this.ok(e);
    const n = s ? parseFloat(s.state) : NaN;
    return Number.isNaN(n) ? undefined : n;
  }
  _ownIcon(e) {
    return this._pref?.overrides?.[e]?.icon;
  }
  name(e) {
    return this._c.names?.[e] ?? this.st(e)?.attributes.friendly_name ?? e;
  }
  short(e) {
    const n = this.name(e),
      k = n.replace(SUFFIX, "").trim();
    // "Kitchen window" in the kitchen keeps its name, since "Kitchen, Kitchen" says nothing
    return this._c.names?.[e] ?? (k && k !== this.areaName(e) ? k : n);
  }
  // Under "Floor heating" the room is enough: "Floor heating bathroom" becomes "Bathroom"
  cableName(e) {
    const o = this._pref?.overrides?.[e]?.name;
    if (o) return o;
    const n = this.heaterName(e)
      .replace(/varmekab(el|ler)|gulvvarme|(under)?floor heating|heating cables?/gi, "")
      .trim();
    return n ? n[0].toUpperCase() + n.slice(1) : (this.areaName(e) ?? this.name(e));
  }
  heaterName(e) {
    return this._c.names?.[e] ?? this._c.rooms.find((r) => arr(r.climate).includes(e))?.name ?? this.name(e);
  }
  byDomain(d, f = () => true, only) {
    return Object.keys(this._hass.states).filter(
      (e) => e.startsWith(d + ".") && !hit(e, this._c.hide) && (!only || hit(e, only)) && !this._hass.entities?.[e]?.hidden && this.ok(e) && f(this.st(e)),
    );
  }
  on(list) {
    return arr(list).filter((e) => this.ok(e)?.state === "on");
  }
  lights() {
    return [...new Set(this._c.rooms.flatMap((r) => arr(r.lights)))];
  }
  // Awnings, screens and pergolas: outdoors, and not part of "Open all"
  _outdoor(e) {
    const own = this._pref?.outdoor?.[e];
    if (own != null) return own;
    return (
      this.st(e)?.attributes.device_class === "awning" ||
      hit(e, this._c.outdoor_covers ?? ["cover.*zipscreen*", "cover.*markise*", "cover.*awning*", "cover.*pergola*"])
    );
  }
  covers() {
    return this._c.rooms.flatMap((r) => arr(r.blinds));
  }
  batt(v) {
    return v <= (this._c.battery_critical ?? 5) ? "crit" : v <= this._c.battery_threshold ? "warn" : "good";
  }
  batteries() {
    return this.byDomain("sensor", (s) => s.attributes.device_class === "battery" && s.attributes.unit_of_measurement === "%", this._c.batteries);
  }
  lowBatteries() {
    return this.byDomain(
      "sensor",
      (s) => s.attributes.device_class === "battery" && s.attributes.unit_of_measurement === "%" && parseFloat(s.state) <= this._c.battery_threshold,
      this._c.batteries,
    );
  }
  // With "doors" in the configuration those are always shown, even when a sensor is unavailable. Without it, device_class is used.
  doors() {
    const w = this._c.doors,
      isDoor = (e) => DOORS.includes(this.st(e)?.attributes.device_class);
    if (!w) return this.byDomain("binary_sensor", (s) => DOORS.includes(s.attributes.device_class));
    return Object.keys(this._hass.states).filter(
      (e) => e.startsWith("binary_sensor.") && !hit(e, this._c.hide) && (arr(w).includes(e) || (hit(e, w) && isDoor(e))),
    );
  }
  // Smoke, water, gas and carbon monoxide. Always included, even when the detector is unavailable.
  dangers() {
    return Object.keys(this._hass.states).filter((e) => e.startsWith("binary_sensor.") && !hit(e, this._c.hide) && HAZARD[this.st(e)?.attributes.device_class]);
  }
  openings() {
    return this.doors().filter((e) => this.ok(e)?.state === "on");
  }
  dead() {
    const c = this._c,
      ids = new Set();
    c.rooms.forEach((r) => ["lights", "blinds", "climate", "temperature", "humidity", "lux"].forEach((k) => arr(r[k]).forEach((e) => ids.add(e))));
    arr(c.devices).forEach((e) => {
      ids.add(e.switch);
      e.power && ids.add(e.power);
    });
    [c.electricity_price, c.power, ...arr(c.locks), ...arr(c.garage_door), ...arr(c.alarm), c.main_climate, ...arr(c.maintenance)].forEach(
      (e) => e && ids.add(e),
    );
    return [...ids].filter((e) => !this.ok(e) && !(this.st(e)?.state === "unknown" && e.startsWith("input_")));
  }
  // Last 24 hours from history. Falls back to long-term statistics.
  async _loadHist() {
    if (!this._hass || !this._c || this._loading) return;
    const ids = this._c.rooms.flatMap((r) => [r.temperature, r.humidity]).filter((e) => e && this._hass.states[e]);
    if (!ids.length) return;
    this._loading = true;
    const out = {};
    let failed = false;
    try {
      const r = await this._hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(Date.now() - 864e5).toISOString(),
        entity_ids: ids,
        minimal_response: true,
        no_attributes: true,
      });
      for (const [k, v] of Object.entries(r)) out[k] = v.map((p) => [(p.lu ?? p.lc) * 1000, parseFloat(p.s)]).filter((p) => !Number.isNaN(p[1]));
    } catch (e) {
      failed = true;
      console.warn("husly: could not load history", e);
    }
    const thin = ids.filter((e) => (out[e]?.length ?? 0) < 2);
    if (thin.length)
      try {
        for (const [k, v] of Object.entries(await this._stats(thin, 1))) if (v.length > (out[k]?.length ?? 0)) out[k] = v;
      } catch (e) {
        console.warn("husly: could not load statistics", e);
      }
    ids.forEach((e) => (out[e] ??= []));
    this._hist = out;
    this._histErr = failed;
    this._loading = false;
  }
  async _stats(ids, days) {
    const r = await this._hass.callWS({
      type: "recorder/statistics_during_period",
      start_time: new Date(Date.now() - days * 864e5).toISOString(),
      statistic_ids: ids,
      period: "hour",
      types: ["mean"],
    });
    return Object.fromEntries(
      Object.entries(r).map(([k, v]) => [k, v.filter((p) => p.mean != null).map((p) => [typeof p.start === "number" ? p.start : Date.parse(p.start), p.mean])]),
    );
  }
  async _setRange(d, ids) {
    this._range = d;
    this._sel = null;
    const miss = ids.filter((e) => e && !this._week[e]);
    if (d !== "u" || !miss.length) return;
    let r = {};
    try {
      r = await this._stats(miss, 7);
    } catch (e) {
      console.warn("husly: could not load statistics", e);
    }
    this._week = { ...this._week, ...Object.fromEntries(miss.map((e) => [e, r[e] ?? []])) };
  }
  // Temperature and humidity in one chart: one axis on each side, humidity is dashed
  climate(r) {
    const wk = this._range === "u",
      span = (wk ? 7 : 1) * 864e5,
      t1 = Date.now(),
      t0 = t1 - span,
      key0 = "climate-" + r.name,
      N = 4;
    const S = [
      [r.temperature, msg("Temperature"), "°", "tmp"],
      [r.humidity, msg("Humidity"), percent(), "hum"],
    ]
      .filter(([e]) => this.val(e) != null)
      .map(([e, title, unit, cls]) => {
        const src = wk ? this._week[e] : this._hist[e],
          cur = this.val(e),
          d = (src ?? []).map(([t, y]) => [Math.max(t, t0), y]);
        if (d.length) d.push([t1, cur]);
        if (d.length < 2) return { e, title, unit, cls, cur, d, load: !src && !this._histErr };
        const ys = d.map((p) => p[1]),
          lo = Math.min(...ys),
          hi = Math.max(...ys),
          step = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 25].find((q) => Math.floor(lo / q + 1e-9) * q + N * q >= hi - 1e-9) ?? 50,
          a = Math.floor(lo / step + 1e-9) * step;
        return { e, title, unit, cls, cur, d, lo, hi, ch: ys.at(-1) - ys[0], step, a, Y: (y) => 100 - ((y - a) / (N * step)) * 100 };
      });
    if (!S.length) return nothing;
    const ok = S.filter((x) => x.Y),
      X = (t) => ((t - t0) / span) * 100;
    const at = this._sel?.k === key0 ? this._sel.t : null,
      near = (d) => d.reduce((b, p) => (Math.abs(p[0] - at) < Math.abs(b[0] - at) ? p : b)),
      f = (t) => new Date(t).toLocaleString(locale(), wk ? { weekday: "short", hour: "2-digit", minute: "2-digit" } : { hour: "2-digit", minute: "2-digit" });
    const pick = (ev) => {
      const b = ev.currentTarget.getBoundingClientRect();
      this._sel = { k: key0, t: t0 + Math.min(1, Math.max(0, (ev.clientX - b.left) / b.width)) * span };
    };
    const key = (ev) => {
      const m = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
      if (m) {
        ev.preventDefault();
        this._sel = { k: key0, t: Math.min(t1, Math.max(t0, (at ?? t1) + (m * span) / 24)) };
      }
    };
    const marks = [];
    const m0 = new Date(t0);
    m0.setMinutes(0, 0, 0);
    if (wk) m0.setHours(0);
    for (let m = m0; m.getTime() <= t1; wk ? m.setDate(m.getDate() + 1) : m.setHours(m.getHours() + 1))
      if (m.getTime() >= t0 && (wk || m.getHours() % 6 === 0))
        marks.push([m.getTime(), wk ? m.toLocaleDateString(locale(), { weekday: "short" }).replace(".", "") : tickHour(m.getHours())]);
    const now = (x) => (at != null && x.Y ? near(x.d)[1] : x.cur);
    return html`<section class="card chart">
      <div class="leg">
        ${S.map(
          (x) =>
            html`<button class=${x.cls} @click=${() => this.info(x.e)}>
              <span><i></i>${x.title}</span><b>${num(now(x))}${x.unit}</b>
            </button>`,
        )}<em aria-live="polite">${at == null ? msg("Now") : f(at)}</em>
      </div>
      ${
        !ok.length
          ? html`<p class="wait">${S.some((x) => x.load) ? msg("Loading history") : msg("No history stored for this period.")}</p>`
          : html` <div class="plot ${ok.length > 1 ? "two" : ""}">
                <div class="grid">
                  ${Array.from({ length: N + 1 }, (_, i) => html`<span style="bottom:${(i / N) * 100}%">${ok.map((x, k) => html`<em class="${x.cls} ${k ? "right" : ""}">${num(x.a + i * x.step, x.step < 1 ? 1 : 0)}</em>`)}</span>`)}
                </div>
                <div
                  class="line"
                  role="slider"
                  tabindex="0"
                  aria-label="${msg("Trend in {0}", r.name)}"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow=${Math.round(at == null ? 100 : X(at))}
                  aria-valuetext="${at == null ? msg("Now") : f(at)}: ${ok.map((x) => `${x.title} ${num(now(x))}${x.unit}`).join(", ")}"
                  @keydown=${key}
                  @pointerdown=${pick}
                  @pointermove=${(ev) => (ev.buttons || ev.pointerType === "mouse") && pick(ev)}
                >
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    ${ok.map((x) => {
                      const n = Math.ceil(x.d.length / 200);
                      return svg`<polyline class=${x.cls} points=${x.d
                        .filter((_, i) => i % n === 0 || i === x.d.length - 1)
                        .map(([t, y]) => `${X(t).toFixed(2)},${x.Y(y).toFixed(2)}`)
                        .join(" ")} />`;
                    })}
                  </svg>
                  ${
                    at == null
                      ? nothing
                      : html`<i class="cur" style="left:${X(at)}%"></i>${ok.map((x) => {
                            const q = near(x.d);
                            return html`<i class="pt ${x.cls}" style="left:${X(q[0])}%;top:${x.Y(q[1])}%"></i>`;
                          })}`
                  }
                </div>
              </div>
              <div class="marks ${ok.length > 1 ? "two" : ""}">${marks.map(([t, l]) => html`<span style="left:${X(t)}%">${l}</span>`)}</div>
              <table>
                <thead>
                  <tr>
                    <td></td>
                    <th scope="col">${msg("Lowest")}</th>
                    <th scope="col">${msg("Highest")}</th>
                    <th scope="col">${msg("Change|noun")}</th>
                  </tr>
                </thead>
                <tbody>
                  ${ok.map(
                    (x) =>
                      html`<tr>
                        <th scope="row">${x.title}</th>
                        <td>${num(x.lo)}${x.unit}</td>
                        <td>${num(x.hi)}${x.unit}</td>
                        <td>${x.ch > 0 ? "+" : ""}${num(x.ch)}${x.unit}</td>
                      </tr>`,
                  )}
                </tbody>
              </table>`
      }
    </section>`;
  }

  // Actions
  call(d, s, data, entity) {
    window.dispatchEvent(new CustomEvent("haptic", { detail: "light" }));
    return this._hass.callService(d, s, data, entity ? { entity_id: entity } : undefined);
  }
  info(e) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: e }, bubbles: true, composed: true }));
  }
  ask(text, label, run) {
    this._ask = { text, label, run };
  }
  toggleLights(list) {
    const l = list.filter((e) => this.ok(e));
    l.length && this.call("light", this.on(l).length ? "turn_off" : "turn_on", {}, l);
  }
  setTemp(e, dir) {
    const s = this.ok(e),
      a = s.attributes,
      step = a.target_temp_step || 0.5;
    const v = Math.min(a.max_temp ?? 30, Math.max(a.min_temp ?? 7, (this._temp[e] ?? a.temperature ?? 20) + dir * step));
    this._temp = { ...this._temp, [e]: v };
    clearTimeout(this._timers[e]);
    this._timers[e] = setTimeout(async () => {
      try {
        await this.call("climate", "set_temperature", { temperature: v }, e);
      } finally {
        setTimeout(() => {
          const { [e]: _, ...r } = this._temp;
          this._temp = r;
        }, 1500);
      }
    }, 700);
  }

  _setNum(e, el) {
    const group = new Intl.NumberFormat(locale()).formatToParts(12345).find((p) => p.type === "group")?.value,
      t = el.value.replace(/\s/g, ""),
      // 9,147.86 in English, but 9,5 is still nine and a half
      v = parseFloat(
        (group === "," && /,\d{3}(\D|$)/.test(t) ? t.replaceAll(",", "") : group === "." && t.includes(",") ? t.replaceAll(".", "") : t).replace(",", "."),
      );
    if (!Number.isNaN(v)) this._putNum(e, v);
    else el.value = Number(this.st(e).state).toLocaleString(locale(), { maximumFractionDigits: 2 });
  }
  _putNum(e, v) {
    const a = this.st(e).attributes;
    this.call(e.split(".")[0], "set_value", { value: Math.min(a.max ?? Infinity, Math.max(a.min ?? -Infinity, v)) }, e);
  }
  // Plus and minus, or a field to type in. Home Assistant has this as the display mode of the number, and Edit can change it here.
  _asField(e) {
    const own = this._pref?.numbers?.[e];
    return own ? own === "field" : hit(e, this._c.number_fields) || this.st(e)?.attributes.mode === "box";
  }

  // The light tile is the dimmer: drag sideways
  _down(ev, e) {
    if (!ev.target.closest(".ico") && this._dimmable(this.st(e))) this._pull(ev, e, pct(this.st(e)), (v) => this._bright(e, v));
  }
  // How lit a room is: the average of all lights that can be dimmed, where a light that is off counts as 0.
  // A lamp that can only be on or off says nothing about the level, unless the room has no other lights.
  _roomLevel(ls) {
    const dim = ls.filter((e) => this._dimmable(this.st(e))),
      sum = dim.reduce((q, e) => q + pct(this.st(e)), 0);
    if (!dim.length) return ls.length ? Math.round((this.on(ls).length / ls.length) * 100) : 0;
    return sum && Math.max(1, Math.round(sum / dim.length));
  }
  _downRoom(ev, name, ls, start) {
    const dim = ls.filter((e) => this._dimmable(this.st(e)));
    if (ev.target.closest(".tog") || !dim.length) return;
    this._pull(ev, name, start, (v) => {
      if (v === start) return;
      if (v < 1) return this.call("light", "turn_off", {}, ls);
      // The lights that are on change first. The others are only turned on when those are not enough, so that the
      // room gets the level that was chosen without lighting more lamps than needed.
      const on = this.on(dim),
        off = dim.filter((e) => !on.includes(e)),
        total = v * dim.length,
        set = (l, p) => this.call("light", "turn_on", { brightness_pct: Math.min(100, Math.max(1, Math.round(p))) }, l);
      if (on.length) set(on, total / on.length);
      if (off.length && total > on.length * 100) set(off, (total - on.length * 100) / off.length);
    });
  }
  _pull(ev, e, start, done) {
    const el = ev.currentTarget,
      x0 = ev.clientX,
      w = el.offsetWidth;
    let moved = false,
      v = start;
    const move = (m) => {
      if (!moved && Math.abs(m.clientX - x0) < 8) return;
      if (!moved) {
        moved = true;
        el.setPointerCapture(ev.pointerId);
        this._noClick = Date.now();
      }
      v = Math.round(Math.min(100, Math.max(0, start + ((m.clientX - x0) / w) * 100)));
      this._dragLight = { e, v };
    };
    const end = (m) => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", end);
      el.removeEventListener("pointercancel", end);
      if (moved && m.type === "pointerup") {
        done(v);
        this._noClick = Date.now();
        setTimeout(() => (this._dragLight = null), 900);
      } else this._dragLight = null;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }
  _bright(e, v) {
    v < 1 ? this.call("light", "turn_off", {}, e) : this.call("light", "turn_on", { brightness_pct: v }, e);
  }
  _dimmable(s) {
    return !!s && (s.attributes.supported_color_modes ?? ["brightness"]).some((m) => m !== "onoff");
  }

  // Building blocks
  ic(n) {
    return html`<ha-icon .icon=${n}></ha-icon>`;
  }
  head(t, extra, icon = HEAD_ICON[t]) {
    const key = keyOf(t),
      own = this._pref?.headings?.[key],
      name = own?.name || t,
      ic = own?.icon || icon,
      can = this._edit && !META.includes(key) && !this._c.rooms.some((r) => r.name === t);
    return html`<div class="head">
      <h2>
        ${ic ? this.ic(ic) : nothing}${name}${
          can
            ? html`<button
                class="rnd pen"
                aria-label="${msg("Change {0}", name)}"
                @click=${() => (this._look = { heading: key, name: own?.name ?? "", icon: own?.icon ?? "", orig: t, from: icon })}
              >
                ${this.ic("mdi:pencil-outline")}
              </button>`
            : nothing
        }
      </h2>
      ${extra ?? nothing}
    </div>`;
  }

  // Own sections: any device on any page. Stored as "<page>|<id>" so each one can be changed on its own.
  _page() {
    if (this._room) return "room-" + this._room;
    return ["home", "lights"].includes(this._tab) ? this._tab : `${this._tab}/${this._subNow ?? ""}`;
  }
  _ownSections(page) {
    const l = Object.entries(this._pref?.sections ?? {})
      .filter(([k, x]) => x && k.startsWith(page + "|"))
      .map(([id, x]) => ({ id, ...x, items: arr(x.items) }));
    return this._ord("own-" + page, l, (x) => x.id);
  }
  _setSection(id, v) {
    const all = { ...this._pref?.sections };
    // null instead of removing, so that other users can remove a shared section from their own setup
    all[id] = v ? { name: "", items: [], ...all[id], ...v } : null;
    this._setPref({ sections: all });
  }
  ownSection(x) {
    const items = x.items.filter((e) => this.st(e) && !this._isHidden(e)),
      kind = (e) => (e.startsWith("light.") ? "light" : e.startsWith("camera.") ? "camera" : "row"),
      of = (k) => items.filter((e) => kind(e) === k);
    return html`<section class="u own">
      ${this.head(x.name || msg("Section"), undefined, x.icon || "mdi:shape-outline")}
      ${
        of("light").length
          ? html`<div class="lights">
              ${repeat(
                of("light"),
                (e) => e,
                (e) => this.light(e, true),
              )}
            </div>`
          : nothing
      }
      ${of("camera").length ? html`<div class="cams">${of("camera").map((e) => html`<button class="cam" @click=${() => this.info(e)}><img src=${this.st(e).attributes.entity_picture ?? ""} alt="" loading="lazy" /><span>${this.name(e)}</span></button>`)}</div>` : nothing}
      ${
        of("row").length
          ? html`<div class="card list">
              ${repeat(
                of("row"),
                (e) => e,
                (e) => this.anyRow(e),
              )}
            </div>`
          : nothing
      }
      ${items.length ? nothing : html`<p class="hint lead">${msg("Nothing here yet. Choose Edit page to add devices.")}</p>`}
    </section>`;
  }
  // The row that fits the type of device
  anyRow(e) {
    const d = e.split(".")[0],
      s = this.ok(e),
      cls = this.st(e)?.attributes.device_class;
    if (!s)
      return html`<div class="row">
        <span class="ri">${this.ic("mdi:help-circle-outline")}</span
        ><button class="grow" @click=${() => this.info(e)}><b>${this.name(e)}</b><span>${msg("Unavailable")}</span></button>
      </div>`;
    if (d === "cover") return GATES.includes(cls) ? this.safetyRow({}, e) : this.cover(e, undefined, true);
    if (d === "climate") return this.heater(e, false, this.name(e));
    if (d === "lock" || (d === "binary_sensor" && (DOORS.includes(cls) || HAZARD[cls]))) return this.safetyRow({}, e);
    if (d === "media_player") return this.player({}, e);
    if (d === "vacuum") return this.robotRow(e, this._page());
    if (d === "input_datetime" && s.attributes.has_date) return this.taskRow(e);
    if (d === "select" || d === "input_select") return this.choice(e);
    return this.item(e);
  }
  // A select as buttons when there are few options, and otherwise as a menu
  choice(e) {
    const s = this.ok(e),
      l = arr(s?.attributes.options);
    if (!s || l.length < 2 || l.length > 4) return this.item(e);
    const text = (o) => this._hass.formatEntityState?.(s, o) ?? o,
      room = this.areaName(e),
      long = Math.max(...l.map((o) => text(o).length)) * l.length > 28;
    return html`<div class="chc ${this._isOpen(e) ? "isopen" : ""}">
      <div class="row">
        <button class="ri" aria-label="${msg("{0} in Home Assistant", this.name(e))}" @click=${() => this.info(e)}>
          ${this.ic(this._ownIcon(e) ?? s.attributes.icon ?? "mdi:form-select")}</button
        ><button class="grow" @click=${() => this.info(e)}><b>${this.name(e)}</b>${room ? html`<span>${room}</span>` : nothing}</button>
      </div>
      <div class="opts ${long ? "" : "one"}" style="--n:${l.length}" role="group" aria-label=${this.name(e)}>
        ${l.map((o) => html`<button aria-pressed=${o === s.state} @click=${() => o !== s.state && this.call(e.split(".")[0], "select_option", { option: o }, e)}>${text(o)}</button>`)}
      </div>
    </div>`;
  }
  // Devices added among the locks in Edit. They can be anything, so the person decides which states count as unlocked.
  _guards() {
    const c = this._c;
    return arr(this._pref?.lister?.["security-own"]).filter((e) => this._hass.states[e] && !arr(c.locks).includes(e) && !hit(e, c.hide));
  }
  _isGuard(e) {
    return arr(this._pref?.lister?.["security-own"]).includes(e);
  }
  _isOpen(e) {
    const s = this.ok(e);
    return !!s && (e.startsWith("lock.") ? s.state !== "locked" : arr(this._pref?.counts?.[e]).includes(s.state));
  }
  _statesOf(e) {
    const s = this.st(e);
    if (e.startsWith("lock.")) return [];
    if (Array.isArray(s?.attributes.options)) return s.attributes.options.map((o) => [o, this._hass.formatEntityState?.(s, o) ?? o]);
    if (e.startsWith("cover."))
      return [
        ["open", msg("Open")],
        ["closed", msg("Closed")],
      ];
    return [
      ["on", msg("On")],
      ["off", msg("Off")],
    ];
  }
  _addGuard() {
    const have = () => new Set([...arr(this._c.locks), ...arr(this._pref?.lister?.["security-own"])]);
    this._pick = {
      title: msg("Add to Locks"),
      hint: msg("Anything that locks or closes something. Search to find all devices."),
      ids: (q) =>
        Object.keys(this._hass.states).filter(
          (e) => !have().has(e) && (q || /^(lock|select|input_select)\./.test(e)) && !this._hass.entities?.[e]?.entity_category,
        ),
      run: (e) => {
        const H = this._pref?.hidden ?? {};
        this._setPref({
          lister: { ...this._pref?.lister, "security-own": [...arr(this._pref?.lister?.["security-own"]), e] },
          ...(H[e] ? { hidden: { ...H, [e]: false } } : {}),
        });
      },
    };
  }
  // Pages made of groups sort own sections together with them. On the others, they are before or after the content.
  _isGrouped(page) {
    return page.startsWith("room-") || ["security/status", "climate/shades"].includes(page);
  }
  withOwn(page, content) {
    const own = this._ownSections(page),
      grouped = this._isGrouped(page);
    if (this._edit)
      return html`${
        grouped
          ? content
          : this._ownOrder(page, own).map((x, i, l) =>
              x.id === "main"
                ? content
                : this.ownBlock(
                    x,
                    this.arrows(x.name || msg("Section"), i, l.length, (d) =>
                      this._saveList(
                        "own-" + page,
                        this._move(
                          l.map((q) => q.id),
                          i,
                          d,
                        ),
                      ),
                    ),
                  ),
            )
      }${this.addSection(page)}`;
    if (!own.length || grouped) return content;
    return html`<div class="ownwrap">
      ${repeat(
        this._ownOrder(page, own),
        (x) => x.id,
        (x) => (x.id === "main" ? html`<div>${content}</div>` : html`<div>${this.ownSection(x)}</div>`),
      )}
    </div>`;
  }
  _ownOrder(page, own) {
    return this._ord("own-" + page, [{ id: "main" }, ...own], (x) => x.id);
  }
  // Groups on a page together with own sections, as [id, name, icon, devices, own section]
  _withOwnGroups(key, page, groups) {
    const all = this._ownOrder(page, this._ownSections(page)),
      at = all.findIndex((x) => x.id === "main"),
      as = (x) => [x.id, x.name || msg("Section"), x.icon || "mdi:shape-outline", [], x];
    return this._ord(key, [...all.slice(0, at).map(as), ...groups, ...all.slice(at + 1).map(as)], (g) => g[0]);
  }
  _ownAround() {
    const at = (G) => G.findIndex((g) => !g[4]),
      draw = (G) => G.filter((g) => g[4]).map((g) => this.ownSection(g[4]));
    return [(G) => draw(at(G) < 0 ? [] : G.slice(0, at(G))), (G) => draw(at(G) < 0 ? G : G.slice(at(G)))];
  }
  addSection(page) {
    return html`<button
      class="pill add wide sect"
      @click=${() => (this._look = { section: `${page}|${Date.now().toString(36)}`, name: "", icon: "", fresh: true })}
    >
      ${this.ic("mdi:plus")}${msg("Add section")}
    </button>`;
  }
  // An own section in Edit, with the same layout as the other groups
  ownBlock(x, tools) {
    const n = x.name || msg("Section");
    return html`<div class="grp2">
      <div class="head">
        <h2>
          ${this.ic(x.icon || "mdi:shape-outline")}${n}<button
            class="rnd pen"
            aria-label="${msg("Change {0}", n)}"
            @click=${() => (this._look = { section: x.id, name: x.name ?? "", icon: x.icon ?? "" })}
          >
            ${this.ic("mdi:pencil-outline")}
          </button>
        </h2>
        ${tools ?? nothing}
      </div>
      ${
        x.items.length
          ? this.sorter(
              "items-" + x.id,
              x.items.filter((e) => this.st(e)).map((e) => ({ id: e, name: this.name(e), sub: this.areaName(e) })),
              (l) => this._setSection(x.id, { items: l }),
              (e) =>
                html`<button
                  class="rnd"
                  aria-label="${msg("Remove")} ${this.name(e)}"
                  @click=${() => this._setSection(x.id, { items: x.items.filter((q) => q !== e) })}
                >
                  ${this.ic("mdi:close")}
                </button>`,
            )
          : html`<p class="hint lead">${msg("No devices yet.")}</p>`
      }
      <button class="pill add wide" @click=${() => (this._pick = { section: x.id, title: msg("Add to {0}", n) })}>
        ${this.ic("mdi:plus")}${msg("Add device")}
      </button>
    </div>`;
  }
  // Name and icon for a section, a heading or a room
  lookDialog() {
    const o = this._look;
    if (!o) return nothing;
    const shut = () => (this._look = null),
      set = (v) => (this._look = { ...this._look, ...v }),
      save = () => {
        const { name, icon } = this._look,
          x = { name: name.trim(), icon: (icon ?? "").trim() };
        if (o.section) {
          if (!x.name) return;
          this._setSection(o.section, x);
        } else if (o.room) this._setPref({ roomIcons: { ...this._pref?.roomIcons, [o.room]: x.icon } });
        else this._setPref({ headings: { ...this._pref?.headings, [o.heading]: x.name || x.icon ? x : {} } });
        shut();
        if (o.fresh) this._pick = { section: o.section, title: msg("Add to {0}", x.name) };
      },
      title = o.fresh ? msg("New section") : o.room ? o.room : o.section ? msg("Change section") : o.orig;
    return html`<div class="scrim top" @click=${shut} @keydown=${(k) => k.key === "Escape" && shut()}>
      <section class="sheet appv" role="dialog" aria-modal="true" aria-label=${title} @click=${(k) => k.stopPropagation()}>
        <header>
          <span class="an"><b>${title}</b></span
          ><button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${
            o.room
              ? nothing
              : html`<label class="fe"
                  ><span>${msg("Name")}</span
                  ><input
                    type="text"
                    autocomplete="off"
                    enterkeyhint="done"
                    placeholder=${o.orig ?? msg("For example Garden or Pets")}
                    .value=${o.name}
                    @input=${(k) => set({ name: k.target.value })}
                    @keydown=${(k) => k.key === "Enter" && save()}
                /></label>`
          }
          ${this.iconField(o.icon, o.from, (v) => set({ icon: v }))}
          ${o.room ? html`<p class="ak">${msg("The name of the room is the name of the area in Home Assistant.")}</p>` : nothing}
          <span class="kn2"
            >${
              o.section && !o.fresh
                ? html`<button
                    class="pill"
                    @click=${() => {
                      const old = this._pref.sections[o.section];
                      this._setSection(o.section, null);
                      shut();
                      this._toast(msg("The section was removed"), undefined, () => this._setSection(o.section, old));
                    }}
                  >
                    ${this.ic("mdi:delete-outline")}${msg("Remove")}
                  </button>`
                : html`<button class="pill" @click=${shut}>${msg("Cancel")}</button>`
            }<button class="pill pri" ?disabled=${!!o.section && !o.name.trim()} @click=${save}>${o.fresh ? msg("Next") : msg("Save")}</button></span
          >
        </section>
      </section>
    </div>`;
  }
  // The icon picker of Home Assistant when it can be loaded, otherwise a text field. The suggestions are always there.
  iconField(value, from, set) {
    this._loadIconPicker();
    const picker = !!customElements.get("ha-icon-picker");
    return html`<div class="fe">
      <span>${msg("Icon")}</span>
      ${
        picker
          ? html`<ha-icon-picker
              .hass=${this._hass}
              .value=${value || ""}
              .placeholder=${from ?? ""}
              @value-changed=${(k) => {
                k.stopPropagation();
                set(k.detail.value ?? "");
              }}
            ></ha-icon-picker>`
          : html`<span class="icf"
              >${this.ic(/^[\w-]+:[\w-]+$/.test(value ?? "") ? value : (from ?? "mdi:shape-outline"))}<input
                type="text"
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
                placeholder=${from ?? "mdi:flower"}
                aria-label="${msg("Icon")}"
                .value=${value ?? ""}
                @change=${(k) => set(k.target.value.trim())}
            /></span>`
      }
      <div class="icg" role="group" aria-label="${msg("Suggestions")}">
        ${SUGGESTED_ICONS.map((i) => html`<button aria-pressed=${value === i} aria-label=${i.slice(4)} @click=${() => set(value === i ? "" : i)}>${this.ic(i)}</button>`)}
      </div>
    </div>`;
  }
  async _loadIconPicker() {
    if (this._iconLoad || customElements.get("ha-icon-picker")) return;
    this._iconLoad = true;
    try {
      const h = await window.loadCardHelpers?.(),
        c = await h?.createCardElement({ type: "button", entity: Object.keys(this._hass.states)[0] });
      await c?.constructor.getConfigElement?.();
      if (!customElements.get("ha-icon-picker") && customElements.get("ha-selector")) {
        const q = document.createElement("ha-selector");
        q.hass = this._hass;
        q.selector = { icon: {} };
        q.style.display = "none";
        this.renderRoot.append(q);
        await Promise.race([customElements.whenDefined("ha-icon-picker"), new Promise((r) => setTimeout(r, 3000))]);
        q.remove();
      }
    } catch (e) {
      console.warn("husly: the icon picker of Home Assistant is not available", e);
    }
    this.requestUpdate();
  }
  empty(t) {
    return html`<p class="empty">${t}</p>`;
  }

  light(e, room) {
    const s = this.st(e),
      v = this._dragLight?.e === e ? this._dragLight.v : pct(s),
      on = v > 0,
      dim = this._dimmable(s);
    return html`<div
      class="light ${on ? "on" : ""} ${this._dragLight?.e === e ? "drag" : ""}"
      style="--v:${v}%"
      @pointerdown=${(ev) => this._down(ev, e)}
      role=${dim ? "slider" : nothing}
      tabindex=${dim ? 0 : nothing}
      aria-label=${this.name(e)}
      aria-valuenow=${dim ? v : nothing}
      aria-valuemin=${dim ? 0 : nothing}
      aria-valuemax=${dim ? 100 : nothing}
      @keydown=${(k) => {
        if (k.target !== k.currentTarget || !dim) return;
        const d = { ArrowRight: 10, ArrowUp: 10, ArrowLeft: -10, ArrowDown: -10 }[k.key];
        if (d) {
          k.preventDefault();
          this._bright(e, Math.min(100, Math.max(0, v + d)));
        }
      }}
    >
      <button class="ico" aria-label="${msg("Turn {0} {1}", on ? msg("off") : msg("on"), this.name(e))}" @click=${() => this.call("light", "toggle", {}, e)}>
        ${this.ic(this._ownIcon(e) ?? s.attributes.icon ?? (on ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"))}
      </button>
      <button class="txt" @click=${() => Date.now() - (this._noClick ?? 0) > 300 && this.info(e)}>
        <b>${this.name(e)}</b><span>${on ? (dim ? v + percent() : msg("On")) : msg("Off")}${room && this.areaName(e) ? ", " + this.areaName(e) : ""}</span>
      </button>
    </div>`;
  }
  // One tap opens partly, three taps in a row open fully
  _openAll(l) {
    const t = Date.now(),
      part = this._c.blind_partial ?? 75;
    this._taps = t - (this._tapT ?? 0) < 900 ? this._taps + 1 : 1;
    this._tapT = t;
    const pos = this._taps === 1 ? part : this._taps === 3 ? 100 : null;
    if (pos == null) return;
    if (pos === 100) this._taps = 0;
    const can = l.filter((e) => (this.st(e).attributes.supported_features ?? 0) & 4),
      not = l.filter((e) => !can.includes(e));
    if (can.length) this.call("cover", "set_cover_position", { position: pos }, can);
    if (not.length) this.call("cover", "open_cover", {}, not);
    this._toast(pos === 100 ? msg("Opening the blinds fully") : msg("Opening the blinds to {0}%", pos));
  }
  cover(e, label, room) {
    const s = this.st(e),
      p = s.attributes.current_position,
      kan = this._size !== "l" && !!((s.attributes.supported_features ?? 0) & 4),
      k = "g" + e;
    return html`<div class="row">
        <button class="ri ${s.state === "open" ? "act" : ""}" aria-label="${msg("{0} in Home Assistant", this.name(e))}" @click=${() => this.info(e)}>
          ${this.ic(this._ownIcon(e) ?? (s.state === "closed" ? "mdi:roller-shade-closed" : "mdi:roller-shade"))}</button
        ><button class="grow" aria-expanded=${kan ? this._expanded === k : nothing} @click=${() => (kan ? this._toggleExpanded(k) : this.info(e))}>
          <b>${label ?? this.name(e)}</b
          ><span
            >${room && this.areaName(e) ? `${this.areaName(e)}, ` : ""}${((t) => (room && this.areaName(e) ? t.toLowerCase() : t))(s.state === "open" && p != null && p < 100 ? msg("{0}% open", p) : (COVER[s.state] ?? s.state))}${kan ? this._chevron(k) : nothing}</span
          >
        </button>
        <div class="seg">
          ${[
            ["open_cover", "mdi:chevron-up", msg("Open|verb")],
            ["stop_cover", "mdi:stop", msg("Stop")],
            ["close_cover", "mdi:chevron-down", msg("Close")],
          ].map(([a, i, l]) => html`<button aria-label="${l} ${this.name(e)}" @click=${() => this.call("cover", a, {}, e)}>${this.ic(i)}</button>`)}
        </div>
      </div>
      ${
        kan && this._expanded === k
          ? html`<div class="expanded">
              ${this._blindWindow(e, label ?? this.name(e))}
              <p class="src">${msg("Drag the blind to set its height.")}</p>
              <button class="link" @click=${() => this.info(e)}>${msg("More settings")} ${this.ic("mdi:chevron-right")}</button>
            </div>`
          : nothing
      }`;
  }
  // Large screen: blinds as windows, where the fabric shows how far down they are
  _dragCover(ev, e, start, kan) {
    if (ev.button) return;
    const el = ev.currentTarget,
      H = el.getBoundingClientRect().height,
      y0 = ev.clientY;
    let moved = false,
      v = start;
    el.setPointerCapture(ev.pointerId);
    const mv = (m) => {
      const d = m.clientY - y0;
      if (!kan || (!moved && Math.abs(d) < 5)) return;
      moved = true;
      v = Math.max(0, Math.min(100, Math.round((start - (d / H) * 100) / 5) * 5));
      this._coverDrag = { e, p: v };
    };
    const end = (m) => {
      ["pointermove", "pointerup", "pointercancel"].forEach((t, i) => el.removeEventListener(t, i ? end : mv));
      if (!moved) {
        if (m.type === "pointerup") this.info(e);
        return;
      }
      if (m.type === "pointerup" && v !== start) {
        this.call("cover", "set_cover_position", { position: v }, e);
        setTimeout(() => (this._coverDrag = null), 1200);
      } else this._coverDrag = null;
    };
    el.addEventListener("pointermove", mv);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }
  _blindWindow(e, n) {
    const s = this.st(e),
      p = s.attributes.current_position ?? (s.state === "closed" ? 0 : 100),
      q = this._coverDrag?.e === e ? this._coverDrag.p : p,
      kan = !!((s.attributes.supported_features ?? 0) & 4);
    return html`<div
      class="vin ${this._coverDrag?.e === e ? "drag" : ""}"
      role="slider"
      tabindex="0"
      aria-label="${msg("{0}, position", n)}"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow=${q}
      aria-valuetext="${msg("{0} percent open", q)}"
      @pointerdown=${(ev) => this._dragCover(ev, e, p, kan)}
      @keydown=${(k) => {
        const d = { ArrowUp: 10, ArrowDown: -10 }[k.key];
        if (k.key === "Enter") this.info(e);
        else if (d && kan) {
          k.preventDefault();
          this.call("cover", "set_cover_position", { position: Math.max(0, Math.min(100, p + d)) }, e);
        }
      }}
    >
      <i style="height:${100 - q}%">${kan ? html`<u>${this.ic("mdi:unfold-more-horizontal")}</u>` : nothing}</i>
    </div>`;
  }
  blindTile(e, n) {
    const s = this.st(e),
      p = s.attributes.current_position ?? (s.state === "closed" ? 0 : 100),
      q = this._coverDrag?.e === e ? this._coverDrag.p : p;
    return html`<div class="card gf">
      ${this._blindWindow(e, n)}
      <div class="gn">
        <b>${n}</b><span>${q !== p ? msg("To {0}%", q) : s.state === "open" && p < 100 ? msg("{0}% open", p) : (COVER[s.state] ?? s.state)}</span>
      </div>
      <div class="seg">
        ${[
          ["open_cover", "mdi:chevron-up", msg("Open|verb")],
          ["stop_cover", "mdi:stop", msg("Stop")],
          ["close_cover", "mdi:chevron-down", msg("Close")],
        ].map(([a, i, l]) => html`<button aria-label="${l} ${n}" @click=${() => this.call("cover", a, {}, e)}>${this.ic(i)}</button>`)}
      </div>
    </div>`;
  }
  blinds(outdoor, indoor, name, outdoorFirst) {
    const c = this._c,
      progress = c.blind_partial ?? 75;
    return html`<div class="gx">
      ${
        indoor.length
          ? html`<section style="flex:${indoor.length} 1 ${Math.min(indoor.length, 4) * 212}px">
              ${this.head(
                msg("Blinds"),
                html`<div class="tools">
                  <button
                    class="pill"
                    aria-label="${msg("Open all blinds to {0} percent. Tap three times to open fully.", progress)}"
                    @click=${() => this._openAll(indoor)}
                  >
                    ${this.ic("mdi:chevron-double-up")}${msg("Open all")}</button
                  ><button
                    class="pill"
                    aria-label="${msg("Close all blinds")}"
                    @click=${() => {
                      this._taps = 0;
                      this.call("cover", "close_cover", {}, indoor);
                      this._toast(msg("Closing the blinds"));
                    }}
                  >
                    ${this.ic("mdi:chevron-double-down")}${msg("Close all")}
                  </button>
                </div>`,
              )}
              <div class="gg">${indoor.map((e) => this.blindTile(e, name(e)))}</div>
              <p class="src">${msg("Drag a blind to set its height. “Open all” opens to {0}% with one tap, and fully with three.", progress)}</p>
            </section>`
          : nothing
      }${
        outdoor.length
          ? html`<section
              style="order:${outdoorFirst ? -1 : 0};flex:${outdoor.length} 1 ${Math.min(outdoor.length, 4) * 212}px;max-width:${outdoor.length * 360}px"
            >
              ${this.head(msg("Outdoor shades"), undefined, "mdi:weather-sunny")}
              <div class="gg">${outdoor.map((e) => this.blindTile(e, this.name(e)))}</div>
            </section>`
          : nothing
      }
    </div>`;
  }
  // Large screen: last 24 hours for each heat source. Temperature and target come from the climate entity, usage from its power sensor.
  // The current day is stored under the entity, older days under "entity|days back"
  _heatKey(e) {
    return this._heatDay ? `${e}|${this._heatDay}` : e;
  }
  async _loadHeat(ids) {
    const D = this._heatDay ?? 0,
      nr = (e) => (D ? `${e}|${D}` : e),
      nu = Date.now() - D * 864e5;
    this._heatLoadedAt ??= {};
    ids = ids.filter((e) => Date.now() - (this._heatLoadedAt[nr(e)] ?? 0) > 3e5);
    if (this._heatLoading || !ids.length) return;
    this._heatLoading = true;
    ids.forEach((e) => (this._heatLoadedAt[nr(e)] = Date.now()));
    await null;
    const W = ids.map((e) => this._watt(e)).filter(Boolean),
      start = nu - 864e5,
      out = {},
      tk = (x) => (typeof x === "number" ? (x < 1e11 ? x * 1000 : x) : +new Date(x));
    const [h, w] = await Promise.all([
      this._hass
        .callWS({
          type: "history/history_during_period",
          start_time: new Date(start).toISOString(),
          end_time: new Date(nu).toISOString(),
          entity_ids: ids,
          minimal_response: false,
          no_attributes: false,
          significant_changes_only: false,
        })
        .catch((x) => (console.warn("husly: could not load climate history", x), {})),
      W.length
        ? this._hass
            .callWS({
              type: "recorder/statistics_during_period",
              start_time: new Date(start).toISOString(),
              end_time: new Date(nu).toISOString(),
              statistic_ids: W,
              period: "hour",
              types: ["mean"],
            })
            .catch(() => ({}))
        : {},
    ]);
    for (const e of ids) {
      const R = arr(h?.[e]).map((x) => ({ t: Math.max(start, tk(x.lu ?? x.lc ?? x.last_updated)), a: x.a ?? x.attributes ?? {} })),
        B = new Map(),
        active = [];
      R.forEach((x) => {
        const c = Number(x.a.current_temperature);
        if (x.a.current_temperature == null || Number.isNaN(c)) return;
        const k = Math.floor((x.t - start) / 6e5),
          o = B.get(k) ?? [0, 0];
        B.set(k, [o[0] + c, o[1] + 1]);
      });
      R.forEach((x, i) => {
        const g = x.a.hvac_action;
        if (!["heating", "cooling", "preheating"].includes(g)) return;
        const to = R[i + 1]?.t ?? nu,
          f = active.at(-1);
        if (f && f.g === g && x.t - f.b < 1000) f.b = to;
        else active.push({ a: x.t, b: to, g });
      });
      const w1 = arr(w?.[this._watt(e)])
        .filter((x) => x.mean != null)
        .map((x) => [tk(x.start), x.mean]);
      out[nr(e)] = {
        start,
        end: nu,
        temp: [...B].sort((x, y) => x[0] - y[0]).map(([k, [q, n]]) => [start + (k + 0.5) * 6e5, q / n]),
        target: R.filter((x) => x.a.temperature != null)
          .map((x) => [x.t, Number(x.a.temperature)])
          .filter((x, i, l) => !i || l[i - 1][1] !== x[1]),
        active,
        watt: w1,
        kwh: w1.length ? w1.reduce((q, x) => q + x[1], 0) / 1000 : null,
      };
    }
    this._heatHistory = { ...this._heatHistory, ...out };
    this._heatLoading = false;
    this.requestUpdate();
  }
  _watt(e) {
    return arr(this._c.devices).find((d) => d.switch === e)?.power;
  }
  heatChart(e, x) {
    if (!x) return html`<div class="wait">${msg("Loading history.")}</div>`;
    if (x.temp.length < 2) return html`<div class="wait">${msg("No history stored for this day.")}</div>`;
    const V = [...x.temp.map((p) => p[1]), ...x.target.map((p) => p[1])];
    let lo = Math.floor(Math.min(...V)),
      hi = Math.ceil(Math.max(...V));
    if (hi - lo < 2) {
      hi++;
      lo = hi - lo < 2 ? lo - 1 : lo;
    }
    const X = (t) => ((t - x.start) / (x.end - x.start)) * 100,
      Y = (v) => 100 - ((v - lo) / (hi - lo)) * 100,
      mw = Math.max(...x.watt.map((p) => p[1]), 1),
      T = [];
    for (let i = 0; i < x.target.length; i++) {
      const [t, v] = x.target[i];
      T.push(`${X(t).toFixed(2)},${Y(v).toFixed(1)}`, `${X(x.target[i + 1]?.[0] ?? x.end).toFixed(2)},${Y(v).toFixed(1)}`);
    }
    const M = [];
    const d = new Date(x.start);
    d.setMinutes(0, 0, 0);
    for (let i = 0; i < 26; i++) {
      d.setHours(d.getHours() + 1);
      if (d.getHours() % 6 === 0 && +d < x.end) M.push([X(+d), tickHour(d.getHours())]);
    }
    // The same time is marked in every chart, so they can be compared
    const f = this._heatCursor,
      reading =
        f == null
          ? null
          : (() => {
              const t = x.start + f * (x.end - x.start),
                n = x.temp.reduce((a, b) => (Math.abs(b[0] - t) < Math.abs(a[0] - t) ? b : a)),
                m = x.target.filter((q) => q[0] <= t).at(-1),
                w = x.watt.find((q) => t >= q[0] && t < q[0] + 36e5),
                k = new Date(t);
              return {
                n: Math.abs(n[0] - t) < 36e5 ? n : null,
                m,
                w,
                running: !x.watt.length && x.active.some((q) => t >= q.a && t <= q.b),
                kl: `${formatTime(k.getHours(), k.getMinutes())}`,
              };
            })();
    const move = (ev) => {
        const b = ev.currentTarget.getBoundingClientRect();
        this._heatCursor = Math.min(1, Math.max(0, (ev.clientX - b.left) / b.width));
        this.requestUpdate();
      },
      release = () => {
        this._heatCursor = null;
        this.requestUpdate();
      };
    const onKey = (ev) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
      if (d) {
        ev.preventDefault();
        this._heatCursor = Math.min(1, Math.max(0, (this._heatCursor ?? 1) + d / 96));
        this.requestUpdate();
      } else if (ev.key === "Escape") release();
    };
    const text =
      reading &&
      [
        msg("{0}", reading.kl),
        reading.n && `${num(reading.n[1])}°`,
        reading.m && msg("target {0}°", num(reading.m[1], reading.m[1] % 1 ? 1 : 0)),
        reading.w && `${num(reading.w[1], 0)} W`,
        reading.running && msg("running"),
      ].filter(Boolean);
    return html`<div class="kg">
      <div class="ky"><em>${hi}°</em><em>${lo}°</em></div>
      <div
        class="kp"
        role="slider"
        tabindex="0"
        aria-label="${msg("Temperature over time")}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${Math.round((f ?? 1) * 100)}
        aria-valuetext=${text ? text.join(", ") : msg("Use the arrow keys to read values")}
        @pointerdown=${move}
        @pointermove=${move}
        @pointerleave=${(ev) => ev.pointerType === "mouse" && release()}
        @pointercancel=${release}
        @blur=${release}
        @keydown=${onKey}
      >
        ${x.watt.length ? x.watt.map(([t, w]) => html`<i style="left:${Math.max(0, X(t))}%;width:${Math.max(0.5, (36e5 / 864e5) * 100 - 0.6)}%;height:${(w / mw) * 45}%"></i>`) : x.active.map((q) => html`<s class=${q.g} style="left:${X(q.a)}%;width:${Math.max(0.3, X(q.b) - X(q.a))}%"></s>`)}<svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon
            class="ar"
            points="${X(x.temp[0][0]).toFixed(2)},100 ${x.temp.map((p) => `${X(p[0]).toFixed(2)},${Y(p[1]).toFixed(1)}`).join(" ")} ${X(x.temp.at(-1)[0]).toFixed(2)},100"
          />
          <polyline class="ml" points=${T.join(" ")} />
          <polyline class="tp" points=${x.temp.map((p) => `${X(p[0]).toFixed(2)},${Y(p[1]).toFixed(1)}`).join(" ")} /></svg
        >${reading ? html`<b class="kv1" style="left:${f * 100}%"></b>${reading.n ? html`<b class="kpt" style="left:${f * 100}%;top:${Y(reading.n[1])}%"></b>` : nothing}` : nothing}
      </div>
      <div class="kx">
        ${reading ? html`<p style="left:${f * 100}%;transform:translateX(${-f * 100}%)">${text.map((q, i) => html`<span class=${i === 1 && reading.n ? "t" : ""}>${q}</span>`)}</p>` : M.map(([l, t]) => html`<span style="left:${l}%">${t}</span>`)}
      </div>
    </div>`;
  }
  heatLegend() {
    const D = this._heatDay ?? 0,
      step = (n) => () => {
        this._heatDay = Math.min(9, Math.max(0, D + n));
        this._heatCursor = null;
        this.requestUpdate();
      },
      dt = new Date(Date.now() - D * 864e5);
    const per = D
      ? msg(
          "24 hours to {0} {1}",
          dt
            .toLocaleDateString(locale(), { weekday: "short", day: "numeric", month: "short" })
            .replace(/\./g, "")
            .replace(/^(\S+) (\d+)/, "$1 $2."),
          formatHour(dt.getHours()),
        )
      : msg("Last 24 hours");
    return html`<div class="kl">
      <span class="tp"><i></i>${msg("Temperature")}</span><span class="ml"><i></i>${msg("Target")}</span
      ><span class="wt2"><i></i>${msg("Power or running")}</span>
      <div class="kd">
        <button aria-label="${msg("Previous day")}" ?disabled=${D >= 9} @click=${step(1)}>${this.ic("mdi:chevron-left")}</button
        ><em aria-live="polite">${per}</em
        ><button aria-label="${msg("Next 24 hours")}" ?disabled=${!D} @click=${step(-1)}>${this.ic("mdi:chevron-right")}</button>
      </div>
    </div>`;
  }
  // The numbers below the buttons: current temperature, plus usage, runtime and outdoor temperature when available
  _heatFacts(e) {
    const x = this._heatHistory?.[this._heatKey(e)],
      main = e === this._c.main_climate,
      outdoor = main ? this._outTemp() : null,
      price = this.val(this._c.electricity_price) != null ? this.priceNow()?.v : null,
      d = this._heatDay ? msg("This day") : msg("Last 24 h");
    const runtime = x && !x.watt.length ? x.active.reduce((q, y) => q + y.b - y.a, 0) / 6e4 : 0,
      T = main || this._size !== "l" ? arr(x?.temp).map((p) => p[1]) : [];
    return [
      outdoor != null && [msg("Outside"), `${num(outdoor, 0)}°`],
      T.length > 1 && [msg("Low and high"), `${num(Math.min(...T))}° / ${num(Math.max(...T))}°`],
      runtime >= 1 && [msg("Runtime"), runtime >= 60 ? msg("{0} hours", num(runtime / 60, 1)) : msg("{0} min", num(runtime, 0))],
      x?.kwh != null && [d, `${num(x.kwh, 1)} kWh`],
      x?.kwh != null && price != null && !this._heatDay && [msg("Approx."), msg("{0} {cur}", num(x.kwh * price, x.kwh * price < 10 ? 2 : 0))],
    ].filter(Boolean);
  }
  _heatNumbers(e, F) {
    const t = this.st(e)?.attributes.current_temperature;
    return html`<div class="kn"><strong>${t == null ? "–" : num(t) + "°"}</strong>${F.map(([n, v]) => html`<div><b>${v}</b><span>${n}</span></div>`)}</div>`;
  }
  // Phone: tapping a heater or a blind opens its details right below
  _toggleExpanded(k) {
    this._expanded = this._expanded === k ? null : k;
    this._heatCursor = null;
    this.requestUpdate();
  }
  _heatExpanded(e) {
    if (this._size === "l" || this._expanded !== "v" + e) return nothing;
    this._loadHeat([e]);
    return html`<div class="expanded">
      <div class="kn">${this._heatFacts(e).map(([n, v]) => html`<div><b>${v}</b><span>${n}</span></div>`)}</div>
      ${this.heatChart(e, this._heatHistory?.[this._heatKey(e)])}${this.heatLegend()}<button class="link" @click=${() => this.info(e)}>
        ${msg("More settings")} ${this.ic("mdi:chevron-right")}
      </button>
    </div>`;
  }
  _chevron(k) {
    return this._size === "l" ? nothing : this._turn(this._expanded === k);
  }
  // Points down when closed and up when open. Drawn here, since the position inside ha-icon varies
  _turn(open) {
    return html`<svg class="pil ${open ? "flipped" : ""}" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg>`;
  }
  heatCard(e, name, type) {
    const s = this.ok(e);
    if (!s) return nothing;
    const a = s.attributes,
      off = s.state === "off",
      main = e === this._c.main_climate,
      act = { heating: msg("Heating|action"), preheating: msg("Heating|action"), cooling: msg("Cooling"), defrosting: msg("Defrosting") }[a.hvac_action],
      x = this._heatHistory?.[this._heatKey(e)],
      w = this.val(this._watt(e)),
      t = this._temp[e] ?? a.temperature;
    const F = this._heatFacts(e);
    const V = {
        Auto: msg("Auto"),
        Low: msg("Low"),
        LowMid: msg("Medium low"),
        Mid: msg("Medium"),
        HighMid: msg("Medium high"),
        High: msg("High"),
        none: msg("Normal"),
        quiet: msg("Quiet"),
        powerful: msg("Powerful"),
        heat_8_15: msg("Frost protection"),
        eco: msg("Eco"),
        boost: msg("Powerful"),
        away: msg("Away"),
        auto: msg("Auto"),
        low: msg("Low"),
        medium: msg("Medium"),
        high: msg("High"),
      },
      picker2 = (n, l, cur, svc, k, i) =>
        l.length > 1 && cur != null
          ? html`<label title=${n}
              >${this.ic(i)}<select aria-label="${n}, ${name}" @change=${(q) => this.call("climate", svc, { [k]: q.target.value }, e)}>
                ${l.map((o) => html`<option value=${o} ?selected=${o === cur}>${V[o] ?? o}</option>`)}
              </select></label
            >`
          : nothing;
    const modeList = main
      ? [...arr(this._c.heat_pump_modes ?? ["off", "heat_cool", "auto", "heat", "cool"]), s.state].filter(
          (m, i, l) => MODES[m] && l.indexOf(m) === i && (arr(a.hvac_modes).includes(m) || m === s.state),
        )
      : [];
    return html`<section class="card vkk ${main ? "main" : ""}">
      <div class="vs">
        <div class="row">
          <button
            class="ri ${act === msg("Heating|action") ? "hot" : act === msg("Cooling") ? "cold" : ""}"
            aria-label="${msg("{0} in Home Assistant", this.name(e))}"
            @click=${() => this.info(e)}
          >
            ${this.ic(act === msg("Heating|action") ? "mdi:fire" : act === msg("Cooling") ? "mdi:snowflake" : main ? "mdi:heat-pump-outline" : /varmekab|gulvvarme|floor heating|heating cable/i.test(`${type} ${name}`) ? "mdi:heating-coil" : "mdi:radiator")}</button
          ><button class="grow" @click=${() => this.info(e)}>
            <b>${name}</b
            ><span class=${act === msg("Heating|action") ? "hot" : ""}
              >${off ? msg("Off") : (act ?? msg("Idle|heating"))}${w >= 1 ? `, ${num(w, 0)} W` : ""}</span
            >
          </button>
          ${off || t == null ? html`<button class="pill" @click=${() => this.call("climate", "turn_on", {}, e)}>${this.ic("mdi:power")}${msg("Turn on")}</button>` : html`<div class="step"><button aria-label="${msg("Lower temperature, {0}", name)}" @click=${() => this.setTemp(e, -1)}>${this.ic("mdi:minus")}</button><b>${num(t, t % 1 ? 1 : 0)}°</b><button aria-label="${msg("Raise temperature, {0}", name)}" @click=${() => this.setTemp(e, 1)}>${this.ic("mdi:plus")}</button></div>`}
        </div>
        ${
          main
            ? html`<div class="kv">
                <div class="km" role="group" aria-label="${msg("Operating mode")}">
                  ${modeList.map((m) => html`<button aria-pressed=${s.state === m} aria-label=${MODES[m][0]} title=${MODES[m][0]} @click=${() => this.call("climate", "set_hvac_mode", { hvac_mode: m }, e)}>${this.ic(MODES[m][1])}<span>${MODES[m][0]}</span></button>`)}
                </div>
                ${picker2(msg("Fan"), arr(a.fan_modes), a.fan_mode, "set_fan_mode", "fan_mode", "mdi:fan")}${picker2(msg("Program"), arr(a.preset_modes), a.preset_mode, "set_preset_mode", "preset_mode", "mdi:tune-variant")}
              </div>`
            : nothing
        }
        ${this._heatNumbers(e, F)}
      </div>
      <div class="vg">${this.heatChart(e, x)}</div>
    </section>`;
  }
  heater(e, cable, label) {
    const s = this.st(e),
      a = s.attributes,
      off = s.state === "off",
      hot = a.hvac_action === "heating";
    return html`<div class="row">
        <button class="ri ${hot ? "hot" : ""}" aria-label="${msg("{0} in Home Assistant", this.name(e))}" @click=${() => this.info(e)}>
          ${this.ic(this._ownIcon(e) ?? (hot ? "mdi:fire" : cable ? "mdi:heating-coil" : off ? "mdi:radiator-off" : "mdi:radiator"))}</button
        ><button
          class="grow"
          aria-expanded=${this._size === "l" ? nothing : this._expanded === "v" + e}
          @click=${() => (this._size === "l" ? this.info(e) : this._toggleExpanded("v" + e))}
        >
          <b>${label ?? (cable ? this.cableName(e) : this.heaterName(e))}</b
          ><span class=${hot ? "hot" : ""}
            >${off ? msg("Off") : hot ? msg("Heating|action") : (MODES[s.state]?.[0] ?? s.state)}${a.current_temperature != null ? msg(", now {0}°", num(a.current_temperature)) : ""}${this._chevron("v" + e)}</span
          >
        </button>
        ${off || a.temperature == null ? html`<button class="pill" @click=${() => this.call("climate", "turn_on", {}, e)}>${this.ic("mdi:power")}${msg("Turn on")}</button>` : html`<div class="step"><button aria-label="${msg("Lower temperature")}" @click=${() => this.setTemp(e, -1)}>${this.ic("mdi:minus")}</button><b>${num(this._temp[e] ?? a.temperature, (this._temp[e] ?? a.temperature) % 1 ? 1 : 0)}°</b><button aria-label="${msg("Raise temperature")}" @click=${() => this.setTemp(e, 1)}>${this.ic("mdi:plus")}</button></div>`}
      </div>
      ${this._heatExpanded(e)}`;
  }
  dial(e) {
    const s = this.ok(e);
    if (!s) return nothing;
    const a = s.attributes,
      off = s.state === "off",
      t = this._temp[e] ?? a.temperature,
      act = { heating: msg("Heating|action"), preheating: msg("Heating|action"), cooling: msg("Cooling"), defrosting: msg("Defrosting") }[a.hvac_action],
      hot = act === msg("Heating|action"),
      cold = act === msg("Cooling");
    const list = [...arr(this._c.heat_pump_modes ?? ["off", "heat_cool", "auto", "heat", "cool"]), s.state].filter(
      (m, i, l) => MODES[m] && l.indexOf(m) === i && (arr(a.hvac_modes).includes(m) || m === s.state),
    );
    return html`<section class="card hp">
      <div class="row">
        <button class="ri ${hot ? "hot" : cold ? "cold" : ""}" aria-label="${msg("{0} in Home Assistant", this.name(e))}" @click=${() => this.info(e)}>
          ${this.ic(this._ownIcon(e) ?? (hot ? "mdi:fire" : cold ? "mdi:snowflake" : "mdi:heat-pump-outline"))}</button
        ><button
          class="grow"
          aria-expanded=${this._size === "l" ? nothing : this._expanded === "v" + e}
          @click=${() => (this._size === "l" ? this.info(e) : this._toggleExpanded("v" + e))}
        >
          <b>${this.name(e)}</b
          ><span class=${hot ? "hot" : ""}
            >${off ? msg("Off") : (act ?? msg("Idle|heating"))}${a.current_temperature != null ? msg(", now {0}°", num(a.current_temperature)) : ""}${this._chevron("v" + e)}</span
          >
        </button>
        ${off || t == null ? nothing : html`<div class="step"><button aria-label="${msg("Lower temperature")}" @click=${() => this.setTemp(e, -1)}>${this.ic("mdi:minus")}</button><b>${num(t, t % 1 ? 1 : 0)}°</b><button aria-label="${msg("Raise temperature")}" @click=${() => this.setTemp(e, 1)}>${this.ic("mdi:plus")}</button></div>`}
      </div>
      <div class="hpm" role="group" aria-label="${msg("Operating mode")}">
        ${list.map((m) => html`<button aria-pressed=${s.state === m} @click=${() => this.call("climate", "set_hvac_mode", { hvac_mode: m }, e)}>${this.ic(MODES[m][1])}${MODES[m][0]}</button>`)}
      </div>
      ${this._heatExpanded(e)}
    </section>`;
  }
  spark(e, cls = "") {
    const d = this._hist[e];
    if (!d || d.length < 3) return nothing;
    const t0 = Date.now() - 864e5,
      ys = d.map((p) => p[1]),
      lo = Math.min(...ys),
      hi = Math.max(...ys),
      r = Math.max(hi - lo, 1),
      step = Math.ceil(d.length / 60);
    const pts = d
      .filter((_, i) => i % step === 0 || i === d.length - 1)
      .map(([t, y]) => `${Math.max(0, ((t - t0) / 864e5) * 100).toFixed(1)},${(26 - ((y - lo) / r) * 22).toFixed(1)}`);
    return html`<svg class="spark ${cls}" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points=${pts.join(" ")} /></svg>`;
  }

  // Temperature (solid) and humidity (dashed) in one small chart
  spark2(r) {
    const line = (e, cls) => {
      const d = this._hist[e];
      if (!d || d.length < 3) return nothing;
      const t0 = Date.now() - 864e5,
        ys = d.map((p) => p[1]),
        lo = Math.min(...ys),
        q = Math.max(Math.max(...ys) - lo, 1),
        n = Math.ceil(d.length / 60);
      return svg`<polyline class=${cls} points=${d
        .filter((_, i) => i % n === 0 || i === d.length - 1)
        .map(([t, y]) => `${Math.max(0, ((t - t0) / 864e5) * 100).toFixed(1)},${(32 - ((y - lo) / q) * 28).toFixed(1)}`)
        .join(" ")} />`;
    };
    return html`<svg class="spark duo2" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
      ${line(r.humidity, "hum")}${line(r.temperature, "tmp")}
    </svg>`;
  }

  // Electricity price: Nord Pool can deliver hours or quarters. Merged into hourly averages.
  hours(key) {
    const raw = this.ok(this._c.electricity_price)?.attributes[key];
    if (!Array.isArray(raw)) return [];
    const m = new Map();
    raw.forEach((r) => {
      if (typeof r.value !== "number") return;
      const h = new Date(r.start).getHours();
      m.set(h, [...(m.get(h) ?? []), r.value]);
    });
    return [...m].sort((a, b) => a[0] - b[0]).map(([h, v]) => ({ h, v: v.reduce((x, y) => x + y, 0) / v.length }));
  }
  cheapest(hs, n = 3) {
    let best;
    for (let i = 0; i + n <= hs.length; i++) {
      const w = hs.slice(i, i + n);
      if (w[n - 1].h - w[0].h !== n - 1) continue;
      const s = w.reduce((a, b) => a + b.v, 0) / n;
      if (!best || s < best.s) best = { s, a: w[0].h, b: w[n - 1].h + 1 };
    }
    return best;
  }
  bars(hs, today, compact) {
    const top = Math.max(...hs.map((x) => x.v)),
      peak = Math.max(...hs.map((x) => x.v + (x.g ?? 0))),
      flat = top - Math.min(...hs.map((x) => x.v)) < 0.005,
      low = Math.min(...hs.map((x) => x.v)),
      step = [0.1, 0.2, 0.25, 0.5, 1, 2, 5, 10].find((q) => Math.max(peak, 0.05) / q <= 4) ?? 20,
      max = Math.max(step, Math.ceil(peak / step - 1e-9) * step);
    const now = new Date().getHours(),
      c = flat ? null : this.cheapest(today ? hs.filter((x) => x.h >= now) : hs),
      k = today ? "t" : "m",
      hi = hs.find((x) => x.v === top),
      lo = hs.find((x) => x.v === low);
    const sel = hs.find((x) => this._sel?.k === k && x.h === this._sel.h) ?? (today ? hs.find((x) => x.h === now) : hi) ?? hs[0];
    const pick = (ev) => {
      const b = ev.currentTarget.getBoundingClientRect(),
        i = Math.min(hs.length - 1, Math.max(0, Math.floor(((ev.clientX - b.left) / b.width) * hs.length)));
      this._sel = { k, h: hs[i].h };
    };
    const key = (ev) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[ev.key],
        i = hs.indexOf(sel) + (d ?? 0);
      if (d && hs[i]) {
        ev.preventDefault();
        this._sel = { k, h: hs[i].h };
      }
    };
    const ticks = Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step);
    // Home: numbers at the top, bars in full width and one line of explanation below
    if (compact) {
      const selected = this._sel?.k === k,
        covered = peak > top + 0.005 ? (this.scheme() === "norgespris" ? msg("Norgespris") : msg("electricity support")) : null,
        na = hs.find((x) => x.h === now) ?? sel;
      const F = selected
        ? [
            [msg("{0} to {1}", formatHour(sel.h), formatHour(sel.h + 1)), msg("{0} {cur}", num(sel.v, 2))],
            [msg("Spot price"), msg("{0} {cur}", num(sel.spot, 2))],
          ]
        : flat
          ? [[msg("Spot price now"), msg("{0} {cur}", num(na.spot, 2))], covered && [msg("{0} covers", covered), msg("{0} {cur}", num(na.g, 2))]]
          : [
              [msg("Lowest, {0}", formatHour(lo.h)), msg("{0} {cur}", num(low, 2))],
              [msg("Highest, {0}", formatHour(hi.h)), msg("{0} {cur}", num(top, 2))],
            ];
      return html`<div class="mt">
          ${compact}
          <div class="mf" aria-live="polite">${F.filter(Boolean).map(([n, v]) => html`<div><span>${n}</span><b>${v}</b></div>`)}</div>
        </div>
        <div class="mb">
          <div
            class="bars"
            role="slider"
            tabindex="0"
            aria-label="${msg("Electricity price per hour")}"
            aria-valuemin=${hs[0].h}
            aria-valuemax=${hs.at(-1).h}
            aria-valuenow=${sel.h}
            aria-valuetext="${msg("{0}: {1} {cur}", formatHour(sel.h), num(sel.v, 2))}"
            @keydown=${key}
            @pointerdown=${pick}
            @pointermove=${(ev) => (ev.buttons || ev.pointerType === "mouse") && pick(ev)}
            @pointerleave=${(ev) => {
              if (ev.pointerType === "mouse") this._sel = null;
            }}
          >
            ${hs.map((x) => html`<i class="${x.h < now ? "past" : ""} ${c && x.h >= c.a && x.h < c.b ? "cheap" : ""} ${x === sel ? "sel" : ""}">${x.g ? html`<s style="height:${(x.g / peak) * 100}%"></s>` : nothing}<u style="height:${Math.max(3, (x.v / peak) * 100)}%"></u></i>`)}
          </div>
          <div class="axis">${hs.map((x) => html`<span>${x.h % 6 === 0 ? tickHour(x.h) : ""}</span>`)}</div>
        </div>
        <div class="mn">
          ${c ? html`<p><i class="dot"></i>${msg("Cheapest {0} to {1}, {2} {cur}", formatHour(c.a), formatHour(c.b), num(c.s, 2))}</p>` : flat ? html`<p>${msg("Same price all day")}</p>` : nothing}${covered ? html`<p><i class="dot gh"></i>${msg("Covered by")} ${covered}</p>` : nothing}
        </div>`;
    }
    return html`<div class="read" aria-live="polite">
        <span>${today && sel.h === now ? msg("Now, ") : ""}${msg("from {0} to", formatHour(sel.h))} ${formatHour(sel.h + 1)}</span
        ><b>${sel.g ? html`<em>${msg("spot")} ${num(sel.spot, 2)}</em>` : nothing}${amount(num(sel.v, 2))}</b>
      </div>
      <div class="plot">
        <div class="grid">
          ${ticks.map((t) => html`<span style="bottom:${(t / max) * 100}%"><em>${num(t, step === 0.25 ? 2 : step < 1 ? 1 : 0)}</em></span>`)}
        </div>
        <div
          class="bars"
          role="slider"
          tabindex="0"
          aria-label="${msg("Electricity price per hour")}"
          aria-valuemin=${hs[0].h}
          aria-valuemax=${hs.at(-1).h}
          aria-valuenow=${sel.h}
          aria-valuetext="${msg("{0}: {1} {cur}", formatHour(sel.h), num(sel.v, 2))}"
          @keydown=${key}
          @pointerdown=${pick}
          @pointermove=${(ev) => (ev.buttons || ev.pointerType === "mouse") && pick(ev)}
        >
          ${hs.map((x) => html`<i class="${today && x.h < now ? "past" : ""} ${c && x.h >= c.a && x.h < c.b ? "cheap" : ""} ${x === sel ? "sel" : ""}">${x.g ? html`<s style="height:${(x.g / max) * 100}%"></s>` : nothing}<u style="height:${Math.max(2, (x.v / max) * 100)}%"></u></i>`)}
        </div>
      </div>
      <div class="axis">${hs.map((x) => html`<span>${x.h % 6 === 0 ? tickHour(x.h) : ""}</span>`)}</div>
      ${
        flat
          ? nothing
          : html`<div class="facts">
              <div><span>${msg("Lowest")}</span><b>${amount(num(low, 2))}</b><em>${msg("at")} ${formatHour(lo.h)}</em></div>
              <div><span>${msg("Highest")}</span><b>${amount(num(top, 2))}</b><em>${msg("at")} ${formatHour(hi.h)}</em></div>
              <div><span>${msg("Average")}</span><b>${amount(num(hs.reduce((a, b) => a + b.v, 0) / hs.length, 2))}</b></div>
            </div>`
      }
      ${c ? html`<p class="note"><i class="dot"></i>${msg("Cheapest{0} {1} to {2}, {3} {cur} on average", today ? msg(" ahead") : "", formatHour(c.a), formatHour(c.b), num(c.s, 2))}</p>` : flat ? html`<p class="note">${msg("Same price all day with Norgespris.")}</p>` : nothing}${peak > top + 0.005 ? html`<p class="note"><i class="dot gh"></i>${msg("Covered by")} ${this.scheme() === "norgespris" ? msg("Norgespris") : msg("electricity support")}</p>` : nothing}`;
  }
  power(link) {
    const x = this.priceNow(),
      w = this._w(this._c.power),
      hs = this.mine("raw_today"),
      o = this.scheme();
    if (!x && w == null) return nothing;
    const L =
      x &&
      [
        [msg("Spot price"), x.spot],
        [o === "norgespris" ? msg("Norgespris, adjustment") : msg("Electricity support"), x.adj],
        [msg("Grid tariff"), x.gridCost],
        [msg("Markup"), x.markup],
      ].filter(([, v]) => Math.abs(v) >= 0.0005);
    const more = link ? html`<button class="link" @click=${() => this._go("energy")}>${msg("Details")} ${this.ic("mdi:chevron-right")}</button>` : nothing,
      large = this._size === "l";
    const numbers = html`<div class="nums">
      ${w == null ? nothing : html`<button @click=${() => this.info(this._c.power)}><strong>${num(w, 0)}</strong><span>W</span></button>`}${!x ? nothing : html`<button @click=${() => this.info(this._c.electricity_price)}><strong>${num(x.v, 2)}</strong><span>${currency()}/kWh</span></button>`}
    </div>`;
    if (link)
      return html`${large ? this.head(msg("Power now"), more, "mdi:lightning-bolt") : nothing}
        <section class="hero mini">
          ${large ? nothing : html`<div class="heroTop"><span>${msg("Power now")}</span>${more}</div>`}${hs.length ? this.bars(hs, true, numbers) : numbers}
        </section>`;
    return html`${large ? this.head(msg("Power now"), more, "mdi:lightning-bolt") : nothing}
      <section class="hero">
        ${large ? nothing : html`<div class="heroTop"><span>${msg("Power now")}</span>${more}</div>`}
        <div class="nums">
          ${w == null ? nothing : html`<button @click=${() => this.info(this._c.power)}><strong>${num(w, 0)}</strong><span>W</span></button>`}${!x ? nothing : html`<button @click=${() => this.info(this._c.electricity_price)}><strong>${num(x.v, 2)}</strong><span>${currency()}/kWh</span></button>`}
        </div>
        ${x && !link ? html`<div class="brk">${L.map(([n, v]) => html`<div><span>${n}</span><b class=${v < 0 ? "minus" : ""}>${v < 0 ? "−" : ""}${amount(num(Math.abs(v), 2))}</b></div>`)}</div>` : nothing}
        ${hs.length ? this.bars(hs, true) : nothing}
      </section>`;
  }

  // Alerts: only what matters right now
  // The electricity contract is saved with the rest of the preferences
  get _norway() {
    return this._hass?.config?.country === "NO";
  }
  // Electricity contracts, newest first. Each one applies from its date until the next. Without a date it applies from the beginning,
  // which is also how the contract was stored before it had dates.
  contracts() {
    const u = this._pref?.energy ?? {},
      l = Array.isArray(u.contracts) ? u.contracts : [{ from: "", scheme: u.scheme, markup: u.markup, fixed: u.fixed }];
    return l.map((x) => ({ ...x, from: x.from ?? "", scheme: x.scheme ?? "support" })).sort((a, b) => (a.from < b.from ? 1 : -1));
  }
  contractAt(d = day(new Date())) {
    return this.contracts().find((x) => d >= x.from);
  }
  rate(d) {
    const l = this.rates();
    return l.find((x) => d >= x.from) ?? l.at(-1);
  }
  // Public rates, newest first. Those entered in the dashboard win over the ones in Husly with the same start date,
  // and take what cannot be entered (share of support, average per month) from the one before.
  rates() {
    const own = this._pref?.energy?.rates;
    if (!arr(own).length) return RATES;
    if (this._ratesOf !== own) {
      this._ratesOf = own;
      this._ratesL = [
        ...own.map((x) => ({ ...RATES.find((r) => x.from >= r.from), ...x, own: true })),
        ...RATES.filter((r) => !own.some((x) => x.from === r.from)),
      ].sort((a, b) => (a.from < b.from ? 1 : -1));
    }
    return this._ratesL;
  }
  // The scheme that applied on a date. Norgespris means support before it existed, and support nothing before it existed
  scheme(d = day(new Date())) {
    if (!this._norway) return "none";
    const o = this.contractAt(d)?.scheme ?? "support",
      t = this.rate(d);
    return o === "none" || (o === "norgespris" && t.norgespris) ? o : t.threshold ? "support" : "none";
  }
  _setEnergy(v) {
    this._setPref({ energy: { ...this._pref?.energy, ...v } });
  }
  // All grid tariffs, newest first. Tariffs added in the dashboard win over configured ones with the same start date.
  tariffs() {
    const own = arr(this._pref?.energy?.grid_tariffs);
    return [...own, ...arr(this._c.grid_tariffs).filter((x) => !own.some((o) => o.from === x.from))]
      .map((x) => ({ ...x, from: x.from ?? "", energy: x.energy ?? 0, tiers: arr(x.tiers) }))
      .sort((a, b) => (a.from < b.from ? 1 : -1));
  }
  grid(d) {
    return this.tariffs().find((x) => d >= x.from);
  }
  // The last day before the next entry starts, or nothing for the newest one. The list is newest first
  _until(l, x) {
    const n = l[l.findIndex((q) => q.from === x.from) - 1];
    return n ? day(new Date(+n.from.slice(0, 4), +n.from.slice(5, 7) - 1, +n.from.slice(8) - 1)) : null;
  }
  // When a contract or grid tariff applies, as text
  _period(l, x) {
    const dt = (d) => d.split("-").reverse().join("."),
      now = day(new Date()),
      to = this._until(l, x),
      later = x.from > now;
    if (!x.from) return to ? msg("Until {0}", dt(to)) : msg("Current");
    if (later && !to) return msg("From {0}", dt(x.from));
    return msg("{0} to {1}|dates", dt(x.from), to ? dt(to) : msg("now"));
  }
  // The energy charge with taxes. They can change while a grid tariff applies, so it may be a range
  _withTax(l, x) {
    if (!this._norway) return "";
    const now = day(new Date()),
      to = this._until(l, x),
      current = now >= x.from && (!to || now <= to),
      D = current
        ? [now]
        : [
            x.from || to,
            ...this.rates()
              .map((r) => r.from)
              .filter((d) => d > x.from && to && d <= to),
          ],
      V = D.map((d) => this.kwh(0, d).gridCost * 100),
      a = num(Math.min(...V), 2),
      b = num(Math.max(...V), 2);
    return a === b ? msg("{0} {sub} with taxes", a) : msg("{0} to {1} {sub} with taxes", a, b);
  }
  // Read-only rows in the form: the taxes in the period, and the sum with the energy charge that is being entered
  _taxRows(f, l) {
    const now = day(new Date()),
      from = f.from || now,
      next = l.filter((x) => x.from > from && x.from !== f.was).at(-1)?.from,
      end = next ?? (from > now ? from : now),
      L = [this.rate(from), ...this.rates().filter((r) => r.from > from && (next ? r.from < end : r.from <= end))],
      T = L.map((r) => r.tax * 100),
      E = L.map((r) => (r.fee ?? ENOVA) * 100),
      e = this._num2(f.energy),
      range = (V) => {
        const a = num(Math.min(...V), 2),
          b = num(Math.max(...V), 2);
        return a === b ? a : `${a}–${b}`;
      },
      row = (n, v, sub) =>
        html`<div class="row">
          <span class="grow"><b>${n}</b>${sub ? html`<span>${sub}</span>` : nothing}</span
          ><span class="inn"><output aria-label=${n}>${v}</output><em>${msg("{sub}/kWh")}</em></span>
        </div>`;
    return html`${row(msg("Electricity tax"), range(T), new Set(T).size > 1 ? msg("Changed during the period") : "")}${row(msg("Energy fund (Enova)"), range(E))}${
      e == null || Number.isNaN(e) ? nothing : row(msg("Sum with taxes"), range(T.map((t, i) => t + E[i] + e)))
    }`;
  }
  _newTariff(old) {
    const n = old ?? this.tariffs()[0] ?? { energy: 0, tiers: this._norway ? [5, 10, 15, 20, 25].map((g) => [g, 0]) : [] },
      q = (v) => (isLang("nb") ? v.toFixed(2).replace(".", ",") : v.toFixed(2));
    this._tariffDraft = {
      from: old?.from ?? "",
      was: old?.from,
      name: n.name,
      energy: q(n.energy * 100),
      tiers: n.tiers.slice(0, 5).map(([g, v]) => [g, q(v)]),
    };
    this.requestUpdate();
  }
  _saveTariff() {
    const f = this._tariffDraft,
      n = this.tariffs().find((x) => x.from === f.was) ?? this.tariffs()[0] ?? { name: msg("Grid tariff"), tiers: [] },
      t = (v) => {
        const x = String(v).replace(/\s/g, "").replace(",", ".");
        return x !== "" && +x >= 0 ? +x : NaN;
      },
      e = t(f.energy),
      tr = f.tiers.map(([g, v]) => [g, t(v)]);
    if (!/^\d{4}-\d\d-\d\d$/.test(f.from)) return this._toast(msg("Choose the date the price is valid from"));
    if ([e, ...tr.map((x) => x[1])].some(Number.isNaN)) return this._toast(msg("All prices must be numbers"));
    this._setEnergy({
      grid_tariffs: [
        ...arr(this._pref?.energy?.grid_tariffs).filter((x) => x.from !== f.from && x.from !== f.was),
        { from: f.from, name: n.name, energy: e / 100, tiers: [...tr, ...n.tiers.slice(5)] },
      ],
    });
    this._tariffDraft = null;
    this._toast(msg("Grid tariff saved"));
  }
  _num2(v) {
    const x = String(v ?? "")
      .replace(/\s/g, "")
      .replace(",", ".");
    return x === "" ? null : +x >= 0 ? +x : NaN;
  }
  _editContract(old) {
    const q = (v) => (v == null ? "" : String(v).replace(".", isLang("nb") ? "," : ".")),
      n = old ?? this.contracts()[0];
    this._contractDraft = { was: old?.from, from: old?.from ?? "", scheme: n.scheme, supplier: old?.supplier ?? "", markup: q(n.markup), fixed: q(n.fixed) };
  }
  _saveContract() {
    const f = this._contractDraft,
      markup = this._num2(f.markup),
      fixed = this._num2(f.fixed);
    if (!f.from && f.was !== "") return this._toast(msg("Choose the date the contract is valid from"));
    if (Number.isNaN(markup) || Number.isNaN(fixed)) return this._toast(msg("All prices must be numbers"));
    this._setEnergy({
      contracts: [
        ...this.contracts().filter((x) => x.from !== f.from && x.from !== f.was),
        { from: f.from, scheme: f.scheme, ...(f.supplier.trim() && { supplier: f.supplier.trim() }), markup, fixed },
      ],
    });
    this._contractDraft = null;
    this._toast(msg("Contract saved"));
  }
  _editRate(old) {
    const n = old ?? this.rates()[0],
      q = (v) => (v ? (v * 100).toFixed(2).replace(".", isLang("nb") ? "," : ".") : "");
    this._rateDraft = {
      from: old?.from ?? "",
      orig: old?.from,
      was: old?.own ? old.from : undefined,
      tax: q(n.tax),
      fee: q(n.fee ?? ENOVA),
      threshold: q(n.threshold),
      norgespris: q(n.norgespris),
    };
  }
  _saveRate() {
    const f = this._rateDraft,
      v = Object.fromEntries(["tax", "fee", "threshold", "norgespris"].map((k) => [k, this._num2(f[k])]));
    if (!/^\d{4}-\d\d-\d\d$/.test(f.from)) return this._toast(msg("Choose the date the rates are valid from"));
    if (Object.values(v).some(Number.isNaN) || v.tax == null || v.fee == null) return this._toast(msg("All prices must be numbers"));
    const kr = (x) => (x == null ? null : Math.round(x * 100) / 1e4);
    this._setEnergy({
      rates: [
        ...arr(this._pref?.energy?.rates).filter((x) => x.from !== f.from && x.from !== f.was),
        { from: f.from, tax: kr(v.tax), fee: kr(v.fee), threshold: kr(v.threshold), norgespris: kr(v.norgespris) },
      ],
    });
    this._rateDraft = null;
    this._toast(msg("Rates saved"));
  }
  // Norway: electricity tax, Enova fee, and the terms of support and Norgespris
  ratesView() {
    const now = day(new Date()),
      L = this.rates(),
      f = this._rateDraft,
      cur = this.rate(now),
      shown = L.filter((x) => (this._allRates || x.own || x.from >= cur.from) && (!f?.orig || x.from !== f.orig)),
      dt = (d) => d.split("-").reverse().join("."),
      ore = (v) => num(v * 100, 2),
      old = cur.from.slice(0, 4) < now.slice(0, 4) && !L.some((x) => x.from > now),
      set = (v) => (this._rateDraft = { ...this._rateDraft, ...v }),
      field = (k, l, sub) =>
        html`<label class="row"
          ><span class="grow"><b>${l}</b>${sub ? html`<span>${sub}</span>` : nothing}</span
          ><span class="inn"
            ><input type="text" inputmode="decimal" .value=${f[k]} aria-label=${l} @input=${(e) => set({ [k]: e.target.value })} /><em
              >${msg("{sub}/kWh")}</em
            ></span
          ></label
        >`;
    return html`${this.head(
        msg("Public rates"),
        this.admin && !f ? html`<button class="pill" @click=${() => this._editRate()}>${this.ic("mdi:plus")}${msg("New rates")}</button>` : undefined,
        "mdi:bank-outline",
      )}
      <div class="card contract">
        ${old ? html`<p class="hint warnt">${msg("These rates are from {0}. Check if they have changed.", cur.from.slice(0, 4))}</p>` : nothing}
        <div class="list">
          ${shown.map(
            (x) =>
              html`<div class="row">
                <span class="grow"
                  ><b>${this._period(L, x)}</b><span>${msg("Electricity tax {0}, Enova {1}", ore(x.tax), ore(x.fee ?? ENOVA))}</span
                  ><span
                    >${[x.threshold && msg("Support above {0}", ore(x.threshold)), x.norgespris && msg("Norgespris {0}", ore(x.norgespris))]
                      .filter(Boolean)
                      .join(", ")
                      .replace(/ (?=\d)/g, "\u00a0")}</span
                  >${x.own ? html`<span>${msg("Entered by you")}</span>` : nothing}</span
                >${this.admin && !f ? html`<button class="rnd" aria-label="${msg("Change rates from {0}", dt(x.from))}" @click=${() => this._editRate(x)}>${this.ic("mdi:pencil-outline")}</button>` : nothing}${
                  this.admin && !f && x.own
                    ? html`<button
                        class="rnd"
                        aria-label="${msg("Delete rates from {0}", dt(x.from))}"
                        @click=${() =>
                          this.ask(msg("Delete the rates valid from {0}?", dt(x.from)), msg("Delete"), () =>
                            this._setEnergy({ rates: arr(this._pref?.energy?.rates).filter((q) => q.from !== x.from) }),
                          )}
                      >
                        ${this.ic("mdi:trash-can-outline")}
                      </button>`
                    : nothing
                }
              </div>`,
          )}
        </div>
        ${
          f
            ? html`<div class="newtariff">
                <p class="hint">${msg("Enter the rates including VAT. Some sources show them without, and then you multiply by 1.25.")}</p>
                <div class="list">
                  <label class="row"
                    ><span class="grow"><b>${msg("Valid from")}</b></span
                    ><span class="inn dw ${f.from ? "" : "blank"}"
                      ><input
                        class="dateinput"
                        type="date"
                        .value=${f.from}
                        aria-label="${msg("Valid from")}"
                        @input=${(e) => set({ from: e.target.value })} /></span></label
                  >${field("tax", msg("Electricity tax"))}${field("fee", msg("Energy fund (Enova)"))}${field("threshold", msg("Support above"), msg("Covers 90% above this"))}${field("norgespris", msg("Norgespris"))}
                </div>
                <div class="both">
                  <button class="pill" @click=${() => (this._rateDraft = null)}>${msg("Cancel")}</button
                  ><button class="pill pri" @click=${() => this._saveRate()}>${msg("Save")}</button>
                </div>
              </div>`
            : html`<button class="link" aria-expanded=${!!this._allRates} @click=${() => (this._allRates = !this._allRates)}>
                ${this._allRates ? msg("Hide earlier rates") : msg("Show earlier rates")}${this._turn(!!this._allRates)}
              </button>`
        }
      </div>
      <p class="src">
        ${msg("In øre per kWh including VAT. New rates come with updates of Husly, or you can enter them yourself.")} ${msg("Sources:")}
        <a class="lnk" href="https://www.skatteetaten.no/satser/elektrisk-kraft/" target="_blank" rel="noopener">Skatteetaten</a>,
        <a class="lnk" href="https://www.regjeringen.no/no/tema/energi/strom/regjeringens-stromtiltak/id2900232/" target="_blank" rel="noopener"
          >regjeringen.no</a
        >
      </p>`;
  }
  gridTariffView() {
    const now = day(new Date()),
      n = this.grid(now),
      f = this._tariffDraft,
      dt = (x) => x.split("-").reverse().join("."),
      own = arr(this._pref?.energy?.grid_tariffs);
    const set = (k, v) => {
        this._tariffDraft = { ...this._tariffDraft, [k]: v };
        this.requestUpdate();
      },
      field = (l, v, unit, on) =>
        html`<label class="row"
          ><span class="grow"><b>${l}</b></span
          ><span class="inn"
            ><input type="text" inputmode="decimal" .value=${v} aria-label="${l}, ${unit}" @input=${(e) => on(e.target.value)} /><em>${unit}</em></span
          ></label
        >`;
    const all = this.tariffs();
    const line = (x) =>
      html`<div class="row">
        <span class="grow"
          ><b>${num(x.energy * 100, 2)} ${msg("{sub}/kWh")}</b
          ><span>${[this._period(all, x), x.name !== msg("Grid tariff") && x.name].filter(Boolean).join(", ")}</span
          >${this._norway ? html`<span>${this._withTax(all, x)}</span>` : nothing}</span
        >${this.admin && !f ? html`<button class="rnd" aria-label="${msg("Change grid tariff from {0}", dt(x.from))}" @click=${() => this._newTariff(x)}>${this.ic("mdi:pencil-outline")}</button>` : nothing}${this.admin && own.some((o) => o.from === x.from) ? html`<button class="rnd" aria-label="${msg("Delete grid tariff from {0}", dt(x.from))}" @click=${() => this.ask(msg("Delete the grid tariff valid from {0}?", dt(x.from)), msg("Delete"), () => this._setEnergy({ grid_tariffs: own.filter((o) => o.from !== x.from) }))}>${this.ic("mdi:trash-can-outline")}</button>` : nothing}
      </div>`;
    return html`${this.head(msg("Grid tariff"), this.admin && !f ? html`<button class="pill" @click=${() => this._newTariff()}>${this.ic("mdi:plus")}${msg("New price")}</button>` : undefined, "mdi:transmission-tower")}
      <div class="card contract">
        <div class="list">
          ${
            n
              ? nothing
              : html`<div class="row">
                  <span class="grow"><b>${msg("No grid tariff added")}</b><span>${msg("Prices are shown without grid tariff.")}</span></span>
                </div>`
          }${all.filter((x) => !f || x.from !== f.was).map((x) => line(x))}
        </div>
        ${
          !f
            ? nothing
            : html`<div class="newtariff">
                <p class="hint">
                  ${this._norway ? msg("Enter the prices from your grid company including VAT, without the public taxes below.") : msg("Enter the prices including VAT.")}
                </p>
                <div class="list">
                  <label class="row"
                    ><span class="grow"><b>${msg("Valid from")}</b></span
                    ><span class="inn dw ${f.from ? "" : "blank"}"
                      ><input
                        class="dateinput"
                        type="date"
                        .value=${f.from}
                        aria-label="${msg("Valid from")}"
                        @input=${(e) => set("from", e.target.value)} /></span></label
                  >${field(msg("Energy charge"), f.energy, msg("{sub}/kWh"), (v) => set("energy", v))}${this._norway ? this._taxRows(f, all) : nothing}${f.tiers.map(
                    ([g, v], i) =>
                      field(msg("Tier {0} to {1} kW", i ? f.tiers[i - 1][0] : 0, g), v, msg("{cur}/month"), (x) =>
                        set(
                          "tiers",
                          this._tariffDraft.tiers.map((q, j) => (j === i ? [g, x] : q)),
                        ),
                      ),
                  )}
                </div>
                ${this._norway ? html`<p class="hint">${msg("Taxes include VAT and come from Public rates below.")}</p>` : nothing}
                <div class="both">
                  <button
                    class="pill"
                    @click=${() => {
                      this._tariffDraft = null;
                      this.requestUpdate();
                    }}
                  >
                    ${msg("Cancel")}</button
                  ><button class="pill pri" @click=${() => this._saveTariff()}>${msg("Save")}</button>
                </div>
              </div>`
        }
      </div>`;
  }
  // What one kWh costs: spot, government scheme, grid tariff and markup. usedKwh is the usage so far this month (capped at 5000).
  kwh(spot, d = day(new Date()), ord = this.scheme(d), usedKwh = 0, average = spot) {
    const t = this.rate(d),
      n = this.grid(d),
      over = usedKwh >= SUPPORT_CAP,
      adj =
        over || ord === "none" || !t.threshold
          ? 0
          : ord === "norgespris" && t.norgespris
            ? t.norgespris - spot
            : -(t.support ?? 0.9) * Math.max(0, (t.monthly ? average : spot) - t.threshold);
    const gridCost = n ? n.energy + (this._norway ? t.tax + (t.fee ?? ENOVA) : 0) : 0,
      markup = (this.contractAt(d)?.markup ?? 0) / 100;
    return { spot, adj, gridCost, markup, sum: spot + adj + gridCost + markup };
  }
  mine(key, n = 0) {
    const d = day(new Date(), n),
      b = this._c.meter ? (this.val(`${this._c.meter}_monthuse`) ?? 0) : 0;
    return this.hours(key).map((x) => {
      const k = this.kwh(x.v, d, undefined, b);
      return { ...k, h: x.h, v: k.sum, g: Math.max(0, -k.adj) };
    });
  }
  priceNow() {
    const h = new Date().getHours(),
      x = this.mine("raw_today").find((q) => q.h === h),
      p = this.val(this._c.electricity_price);
    return (
      x ??
      (p == null
        ? null
        : (() => {
            const k = this.kwh(p);
            return { ...k, v: k.sum, g: Math.max(0, -k.adj) };
          })())
    );
  }
  // Hourly usage and price for one month, from the statistics in Home Assistant
  _monthKey(ago = 0) {
    const n = new Date();
    return day(new Date(n.getFullYear(), n.getMonth() - ago, 1)).slice(0, 7);
  }
  _hourly2(W, x) {
    return (this._isEnergy(W) ? Math.max(0, x.change ?? 0) : (x.mean ?? 0)) * (/^(W|Wh)$/.test(this.st(W)?.attributes.unit_of_measurement) ? 0.001 : 1);
  }
  _isEnergy(e) {
    return /Wh$/.test(this.st(e)?.attributes.unit_of_measurement ?? "");
  }
  get _usageStat() {
    return this._c.power ?? this._gridEnergy;
  }
  async _loadMonth(key) {
    const P = this._c.electricity_price,
      W = this._usageStat,
      M = (this._months ??= new Map()),
      old = M.get(key),
      now = key === this._monthKey();
    if (!W || old?.busy || (old && (!now || Date.now() - old.at < 6e5) && old.W === W && old.P === P)) return;
    M.set(key, { ...old, busy: true, at: Date.now(), W, P });
    const [y, m] = key.split("-").map(Number),
      a = new Date(y, m - 1, 1),
      b = new Date(y, m, 1),
      ms = (x) => (typeof x === "number" ? x : +new Date(x));
    let t = null;
    try {
      const R = await this._hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: a.toISOString(),
          end_time: b.toISOString(),
          statistic_ids: [P, W].filter(Boolean),
          period: "hour",
          types: ["mean", "state", "change"],
        }),
        pr = new Map(arr(R[P]).map((x) => [ms(x.start), x.state ?? x.mean]));
      t = arr(R[W])
        .filter((x) => ms(x.start) >= +a && ms(x.start) < +b)
        .map((x) => ({ d: new Date(ms(x.start)), q: this._hourly2(W, x), p: pr.get(ms(x.start)) ?? null }));
    } catch (e) {
      console.warn("husly: could not load hourly usage", e);
    }
    M.set(key, { t, at: Date.now(), W, P, hours: Math.round((Math.min(+b, Date.now()) - a) / 36e5) });
    this.requestUpdate();
  }
  // Usage per month as far back as there are statistics, for the overview
  async _loadYears() {
    const W = this._usageStat;
    if (!W || this._years?.W === W) return;
    this._years = { W, m: new Map() };
    try {
      const a = new Date();
      a.setFullYear(a.getFullYear() - 5);
      const R = await this._hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: a.toISOString(),
          statistic_ids: [W],
          period: "day",
          types: ["mean", "change"],
        }),
        m = new Map();
      for (const x of arr(R[W])) {
        const k = day(new Date(typeof x.start === "number" ? x.start : +new Date(x.start))).slice(0, 7),
          o = m.get(k) ?? { q: 0, n: 0 };
        o.q += this._hourly2(W, x) * (this._isEnergy(W) ? 1 : 24);
        o.n++;
        m.set(k, o);
      }
      this._years = { W, m };
    } catch (e) {
      console.warn("husly: could not load monthly usage", e);
    }
    this.requestUpdate();
  }
  // What the usage has cost. With "only", for one day of the month.
  bill(ord, only, key = this._monthKey()) {
    const T = this._months?.get(key)?.t,
      now = key === this._monthKey(),
      x0 = now && this.priceNow();
    if (!T) return null;
    const o = { estimated: 0, hours: 0, kwh: 0, spot: 0, adj: 0, grid: 0, markup: 0, by: {} };
    let b = 0;
    const priced = T.filter((x) => x.p != null),
      average = priced.length ? priced.reduce((a, x) => a + x.p, 0) / priced.length : undefined;
    // An hour without a price still has a grid tariff, and with Norgespris the price per kWh is known anyway. So it gets the
    // average price of the month, which Norgespris evens out. Without any prices only Norgespris can be calculated.
    const price = (d) => average ?? (b < SUPPORT_CAP && (ord ?? this.scheme(d)) === "norgespris" ? this.rate(d).norgespris : undefined);
    const add = (q, k, d) => {
      o.hours++;
      const by = ord ?? this.scheme(d);
      o.by[by] = (o.by[by] ?? 0) + q * k.adj;
      o.kwh += q;
      o.spot += q * k.spot;
      o.adj += q * k.adj;
      o.grid += q * k.gridCost;
      o.markup += q * k.markup;
    };
    for (const x of T) {
      const d = day(x.d);
      if (!only || d === only) {
        const p = x.p ?? price(d);
        if (p != null) add(x.q, this.kwh(p, d, ord, b, average), d);
        if (x.p == null && p != null) o.estimated++;
      }
      b += x.q;
    }
    // The current hour is not in the statistics yet
    const today = day(new Date()),
      ny = Math.max(0, (this.val(`${this._c.meter}_dayuse`) ?? 0) - T.filter((x) => day(x.d) === today).reduce((a, x) => a + x.q, 0));
    if (x0 && ny < 15 && (!only || only === today)) add(ny, this.kwh(x0.spot, today, ord, b), today);
    if (!o.hours) return null;
    o.average = average;
    o.sum = o.spot + o.adj + o.grid + o.markup;
    return o;
  }
  // The fixed fee for a month. A contract that starts or ends during the month only counts for its days
  _fixed(key) {
    const n = new Date(+key.slice(0, 4), +key.slice(5), 0).getDate();
    return Array.from({ length: n }, (_, i) => this.contractAt(`${key}-${String(i + 1).padStart(2, "0")}`)?.fixed ?? 0).reduce((a, v) => a + v, 0) / n;
  }
  // The highest hour of each of the three days with the highest peaks
  _peaksOf(key) {
    const m = new Map();
    for (const x of arr(this._months?.get(key)?.t)) m.set(day(x.d), Math.max(m.get(day(x.d)) ?? 0, x.q));
    return [...m].sort((a, b) => b[1] - a[1]).slice(0, 3);
  }
  // Columns that can be tapped: one for each day or month. x = {k, v, l: label below, t: name, off}
  columns(l, sel, pick, label, hover) {
    const top = Math.max(...l.map((x) => x.v ?? 0), 0.1),
      step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000, 10000].find((q) => top / q <= 4) ?? 20000,
      max = Math.ceil(top / step - 1e-9) * step,
      at = l.findIndex((x) => x.k === sel),
      choose = (x) => x?.v != null && x.k !== sel && pick(x.k),
      point = (ev) => {
        const b = ev.currentTarget.getBoundingClientRect();
        choose(l[Math.min(l.length - 1, Math.max(0, Math.floor(((ev.clientX - b.left) / b.width) * l.length)))]);
      },
      key = (ev) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
        if (!d) return;
        ev.preventDefault();
        choose(d > 0 ? l.find((x, i) => i > at && x.v != null) : l.findLast((x, i) => i < at && x.v != null));
      };
    return html`<div class="plot">
        <div class="grid">
          ${Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step).map((t) => html`<span style="bottom:${(t / max) * 100}%"><em>${num(t, 0)}</em></span>`)}
        </div>
        <div
          class="bars"
          role="slider"
          tabindex="0"
          aria-label=${label}
          aria-valuemin="1"
          aria-valuemax=${l.length}
          aria-valuenow=${at + 1}
          aria-valuetext="${l[at]?.t}, ${num(l[at]?.v ?? 0, 0)} kWh"
          @keydown=${key}
          @pointerdown=${point}
          @pointermove=${(ev) => (ev.buttons || (hover && ev.pointerType === "mouse")) && point(ev)}
        >
          ${l.map((x) => html`<i class=${x.k === sel ? "sel" : ""}><u style="height:${x.v == null ? 0 : Math.max(1.5, (x.v / max) * 100)}%"></u></i>`)}
        </div>
      </div>
      <div class="axis">${l.map((x) => html`<span>${x.l}</span>`)}</div>`;
  }
  // The capacity tier that applies with these daily peaks
  _tier(at, peaks) {
    const n = this.grid(at),
      P = peaks.filter((v) => v > 0),
      average = P.length ? P.reduce((a, b) => a + b, 0) / P.length : null,
      ti = average == null || !n ? -1 : n.tiers.findIndex(([g]) => average < g);
    return { n, average, ti, T: n?.tiers[ti], N: n?.tiers[ti + 1] };
  }
  // The whole bill for a month: usage, capacity and fixed fee
  _monthSum(key) {
    const B = this.bill(undefined, undefined, key),
      at = `${key}-${new Date(+key.slice(0, 4), +key.slice(5), 0).getDate()}`,
      { T } = this._tier(
        at,
        this._peaksOf(key).map((x) => x[1]),
      );
    return B && B.sum + (T?.[1] ?? 0) + this._fixed(key);
  }
  _openMonth(k) {
    this._month = k === this._monthKey() ? null : k;
    this._daySel = this._monthSel = null;
  }
  monthDialog() {
    if (!this._yearPick) return nothing;
    const shut = () => (this._yearPick = null),
      Y = this._years?.m ?? new Map(),
      cur = this._monthKey(),
      years = [...new Set([...Y.keys(), cur].map((k) => k.slice(0, 4)))].sort();
    return html`<div class="scrim" @click=${shut} @keydown=${(k) => k.key === "Escape" && shut()}>
      <div class="dlg pick" role="dialog" aria-modal="true" aria-label="${msg("Choose month")}" @click=${(e) => e.stopPropagation()}>
        <header>
          <p>${msg("Choose month")}</p>
          <button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <div class="filter years" role="group" aria-label="${msg("Year")}">
          ${years.map((y) => html`<button aria-pressed=${y === this._yearPick} @click=${() => (this._yearPick = y)}>${y}</button>`)}
        </div>
        <div class="months">
          ${Array.from({ length: 12 }, (_, i) => `${this._yearPick}-${String(i + 1).padStart(2, "0")}`).map(
            (k, i) =>
              html`<button
                aria-pressed=${k === (this._month ?? cur)}
                ?disabled=${!Y.has(k) && k !== cur}
                @click=${() => {
                  this._openMonth(k);
                  shut();
                }}
              >
                ${new Date(2026, i, 1).toLocaleDateString(locale(), { month: "long" }).replace(/^./, (z) => z.toUpperCase())}
              </button>`,
          )}
        </div>
      </div>
    </div>`;
  }
  contract() {
    const f = this._contractDraft,
      L = this.contracts(),
      sub = (x) =>
        [
          x.supplier && this._norway ? SCHEME[x.scheme] : null,
          x.markup ? msg("markup {0} {sub}/kWh", num(x.markup, 2)) : null,
          x.fixed ? msg("fixed fee {0} {cur}/month", num(x.fixed, 0)) : null,
        ]
          .filter(Boolean)
          .join(", ")
          .replace(/^./, (z) => z.toUpperCase()),
      set = (v) => (this._contractDraft = { ...this._contractDraft, ...v }),
      field = (k, l, unit) =>
        html`<label class="row"
          ><span class="grow"><b>${l}</b></span
          ><span class="inn"
            ><input
              type="text"
              inputmode="decimal"
              placeholder="0"
              .value=${f[k]}
              aria-label="${l}, ${unit}"
              @input=${(e) => set({ [k]: e.target.value })}
            /><em>${unit}</em></span
          ></label
        >`;
    return html`${this.head(
        msg("Your electricity contract"),
        this.admin && !f ? html`<button class="pill" @click=${() => this._editContract()}>${this.ic("mdi:plus")}${msg("New contract")}</button>` : undefined,
        "mdi:file-document-outline",
      )}
      <div class="card contract">
        <div class="list">
          ${L.filter((x) => !f || x.from !== f.was).map((x) => {
            const name = x.supplier || (this._norway ? SCHEME[x.scheme] : msg("Contract")),
              when = x.from || msg("the beginning");
            return html`<div class="row">
              <span class="grow"><b>${name}</b><span>${this._period(L, x)}</span>${sub(x) ? html`<span>${sub(x)}</span>` : nothing}</span
              >${this.admin && !f ? html`<button class="rnd" aria-label="${msg("Change contract from {0}", when)}" @click=${() => this._editContract(x)}>${this.ic("mdi:pencil-outline")}</button>` : nothing}${
                this.admin && !f && L.length > 1
                  ? html`<button
                      class="rnd"
                      aria-label="${msg("Delete contract from {0}", when)}"
                      @click=${() => this.ask(msg("Delete the contract {0}, valid from {1}?", name, when), msg("Delete"), () => this._setEnergy({ contracts: L.filter((q) => q !== x) }))}
                    >
                      ${this.ic("mdi:trash-can-outline")}
                    </button>`
                  : nothing
              }
            </div>`;
          })}
        </div>
        ${
          f
            ? html`<div class="newtariff">
                ${
                  this._norway
                    ? html`<div class="filter mini3" role="group" aria-label="${msg("Government scheme")}">
                        ${Object.entries(SCHEME).map(([k, l]) => html`<button aria-pressed=${f.scheme === k} @click=${() => set({ scheme: k })}>${l}</button>`)}
                      </div>`
                    : nothing
                }
                <div class="list">
                  <label class="row"
                    ><span class="grow"
                      ><b>${msg("Valid from")}</b>${f.was === "" ? html`<span>${msg("Empty means from the beginning.")}</span>` : nothing}</span
                    ><span class="inn dw ${f.from ? "" : "blank"}"
                      ><input
                        class="dateinput"
                        type="date"
                        .value=${f.from}
                        aria-label="${msg("Valid from")}"
                        @input=${(e) => set({ from: e.target.value })} /></span></label
                  ><label class="row"
                    ><span class="grow"><b>${msg("Supplier")}</b><span>${msg("Optional")}</span></span
                    ><span class="inn supplier"
                      ><input
                        type="text"
                        autocomplete="off"
                        .value=${f.supplier}
                        aria-label="${msg("Supplier")}"
                        @input=${(e) => set({ supplier: e.target.value })} /></span></label
                  >${field("markup", msg("Markup"), msg("{sub}/kWh"))}${field("fixed", msg("Fixed fee"), msg("{cur}/month"))}
                </div>
                <div class="both">
                  <button class="pill" @click=${() => (this._contractDraft = null)}>${msg("Cancel")}</button
                  ><button class="pill pri" @click=${() => this._saveContract()}>${msg("Save")}</button>
                </div>
              </div>`
            : nothing
        }
      </div>
      <p class="src">${msg("Contracts and grid tariffs apply from their date until the next one, so earlier months are calculated with what you had then.")}</p>
      ${this.gridTariffView()}${this._norway ? this.ratesView() : nothing}`;
  }
  // The price now against today's average. Within 10% counts as normal.
  priceLevel() {
    const h = this.mine("raw_today"),
      p = this.priceNow()?.v;
    if (p == null || h.length < 2) return null;
    const m = h.reduce((q, x) => q + x.v, 0) / h.length,
      d = 0.1 * Math.abs(m);
    return p <= m - d
      ? ["low", msg("cheap compared to the rest of the day")]
      : p >= m + d
        ? ["high", msg("expensive compared to the rest of the day")]
        : ["mid", msg("about the same as today's average")];
  }
  // Collections today and tomorrow. Min Renovasjon has date and symbol on the sensor, otherwise "pickups" is used.
  pickups(n = 0) {
    const c = this._c,
      S = this._hass.states,
      iso = day(new Date(), n),
      nd = iso.split("-").reverse().join("."),
      hit1 = (a, st) => (Array.isArray(a.pickup_days) ? a.pickup_days.some((x) => String(x).startsWith(iso)) : (a.formatted_date ?? st) === nd);
    const icon = (n) =>
      /mat|food|organic|bio/i.test(n)
        ? "mdi:food-apple"
        : /papp|papir|paper|cardboard/i.test(n)
          ? "mdi:package-variant"
          : /plast/i.test(n)
            ? "mdi:bottle-soda-outline"
            : /glass|metal/i.test(n)
              ? "mdi:bottle-wine-outline"
              : "mdi:trash-can-outline";
    const mr = Object.keys(S).filter((e) => e.startsWith("sensor.") && S[e].attributes.fraction_id != null);
    if (mr.length)
      return mr
        .filter((e) => hit1(S[e].attributes, S[e].state))
        .sort((a, b) => this._wasteRank(a) - this._wasteRank(b))
        .map((e) => {
          const n = c.names?.[e] ?? S[e].attributes.fraction_name ?? this.name(e);
          return { e, name: n, picture: S[e].attributes.entity_picture ?? S[e].attributes.fraction_icon, icon: icon(n) };
        });
    return c.pickups && !n
      ? this.byDomain("binary_sensor", (s) => s.state === "on", c.pickups).map((e) => {
          const n = (c.names?.[e] ?? this.name(e)).replace(/^pickup[\s:_-]*/i, "");
          return { e, name: n, icon: icon(n) };
        })
      : [];
  }
  _when(iso) {
    const n = Math.round((new Date(iso + "T12:00") - new Date(day(new Date()) + "T12:00")) / 864e5);
    return n === 0
      ? msg("Today")
      : n === 1
        ? msg("Tomorrow")
        : n > 1 && n < 7
          ? new Date(iso + "T12:00").toLocaleDateString(locale(), { weekday: "long" }).replace(/^./, (x) => x.toUpperCase())
          : new Date(iso + "T12:00").toLocaleDateString(locale(), { day: "numeric", month: "short" }).replace(/\.$/, "");
  }
  // Next collection. After 18:00 today's is considered done.
  wimg(x) {
    return x.picture && !this._noImg?.has(x.picture)
      ? html`<span class="rd"
          ><img
            src=${x.picture}
            alt=""
            @error=${() => {
              (this._noImg ??= new Set()).add(x.picture);
              this.requestUpdate();
            }}
        /></span>`
      : this.ic(x.icon);
  }
  // Fixed order when several are collected the same day: residual, food, paper, plastic, glass
  _wasteRank(e) {
    const n = `${e} ${this.st(e)?.attributes.fraction_name ?? ""}`,
      i = [/rest|residual|general/i, /mat|food|organic|bio/i, /papp|papir|paper|cardboard/i, /plast/i, /glass|metal/i].findIndex((t) => t.test(n));
    return i < 0 ? 9 : i;
  }
  // All waste types with their next collection days, nearest first
  waste() {
    const S = this._hass.states,
      from = day(new Date(), new Date().getHours() >= 18 ? 1 : 0);
    return Object.keys(S)
      .filter((e) => e.startsWith("sensor.") && S[e].attributes.fraction_id != null)
      .map((e) => {
        const a = S[e].attributes,
          d = (
            Array.isArray(a.pickup_days)
              ? a.pickup_days.map((x) => String(x).slice(0, 10))
              : [
                  String(a.formatted_date ?? S[e].state)
                    .split(".")
                    .reverse()
                    .join("-"),
                ]
          )
            .filter((x) => /^\d{4}-\d\d-\d\d$/.test(x) && x >= from)
            .sort(),
          n = this._c.names?.[e] ?? a.fraction_name ?? this.name(e);
        return { e, name: n, days: d, picture: a.entity_picture ?? a.fraction_icon, icon: "mdi:trash-can-outline" };
      })
      .sort((a, b) => (a.days[0] ?? "9").localeCompare(b.days[0] ?? "9") || this._wasteRank(a.e) - this._wasteRank(b.e));
  }
  wasteDialog() {
    if (!this._wasteOpen) return nothing;
    const shut = () => {
        this._wasteOpen = false;
      },
      F = (x, o) => new Date(x + "T12:00").toLocaleDateString(locale(), o),
      large = (t) => t.replace(/^./, (c) => c.toUpperCase());
    return html`<div class="scrim" @click=${shut} @keydown=${(k) => k.key === "Escape" && shut()}>
      <div class="dlg pick sop" role="dialog" aria-modal="true" aria-label="${msg("Waste collection")}" @click=${(e) => e.stopPropagation()}>
        <header>
          <p>${msg("Waste collection")}</p>
          <button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <div class="res">
          ${this.waste().map((x) => {
            const d = x.days[0],
              n = d ? Math.round((new Date(d + "T12:00") - new Date(day(new Date()) + "T12:00")) / 864e5) : null;
            return html`<div class="row">
              <span class="tic">${this.wimg(x)}</span>
              <div class="grow"><b>${x.name}</b><span>${d ? large(F(d, { weekday: "long", day: "numeric", month: "long" })) : msg("No date")}</span></div>
              ${n == null ? nothing : html`<span class="when ${n < 2 ? "near" : ""}">${n === 0 ? msg("Today") : n === 1 ? msg("Tomorrow") : msg("In {0} days", n)}</span>`}
            </div>`;
          })}
        </div>
      </div>
    </div>`;
  }
  nextPickup() {
    for (let n = new Date().getHours() >= 18 ? 1 : 0; n < 60; n++) {
      const P = this.pickups(n);
      if (P.length) return { iso: day(new Date(), n), P };
    }
    return null;
  }
  // Energy, mail and waste: the same place every day, right below the weather
  // The delivery days are a list in the main sensor of the Posten integration
  mailDays() {
    const b = String(this._c.mail ?? "").replace(/_next_relative$|_relative$|_next$/, ""),
      td = day(new Date()),
      S = [b, b + "_next"].map((e) => this.ok(e)).filter(Boolean);
    return [...new Set(S.flatMap((x) => JSON.stringify([x.state, x.attributes]).match(/\b20\d\d-\d\d-\d\d\b/g) ?? []))]
      .filter((d) => d >= td)
      .sort()
      .slice(0, 10);
  }
  mailDialog() {
    if (!this._mailOpen) return nothing;
    const shut = () => {
      this._mailOpen = false;
    };
    return html`<div class="scrim" @click=${shut} @keydown=${(k) => k.key === "Escape" && shut()}>
      <div class="dlg pick sop" role="dialog" aria-modal="true" aria-label="${msg("Mail delivery")}" @click=${(e) => e.stopPropagation()}>
        <header>
          <p>${msg("Mail delivery")}</p>
          <button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <div class="res">
          ${this.mailDays().map((d) => {
            const x = new Date(d + "T12:00"),
              n = Math.round((x - new Date(day(new Date()) + "T12:00")) / 864e5);
            return html`<div class="row">
              <span class="ri ${n < 2 ? "act" : ""}">${this.ic(n === 0 ? "mdi:email" : "mdi:email-outline")}</span>
              <div class="grow">
                <b>${x.toLocaleDateString(locale(), { weekday: "long" }).replace(/^./, (c) => c.toUpperCase())}</b
                ><span>${x.toLocaleDateString(locale(), { day: "numeric", month: "long" })}</span>
              </div>
              <span class="when ${n < 2 ? "near" : ""}">${n === 0 ? msg("Today") : n === 1 ? msg("Tomorrow") : msg("In {0} days", n)}</span>
            </div>`;
          })}
        </div>
      </div>
    </div>`;
  }
  today() {
    const c = this._c,
      T = [],
      near = (t) => t === msg("Today") || t === msg("Tomorrow"),
      tile = (cls, ic, v, l, aria, go) =>
        T.push(html`<button class="tl ${cls}" aria-label=${aria} @click=${go}><span class="tic">${ic}</span><b>${v}</b></button>`);
    if (this.val(c.electricity_price) != null) {
      const l = this.priceLevel(),
        v = num(this.priceNow().v, 2),
        flat = this.scheme() === "norgespris";
      tile(
        l ? "p-" + l[0] : "",
        this.ic("mdi:lightning-bolt"),
        msg("{0} {cur}", v),
        flat ? msg("Norgespris") : l ? { low: msg("Cheap now"), mid: msg("Normal price"), high: msg("Expensive now") }[l[0]] : msg("Per kWh"),
        msg("Electricity {0} {cur} per kilowatt hour{1}", v, flat ? msg(", Norgespris") : l ? `, ${l[1]}` : ""),
        () => this._go("energy"),
      );
    }
    const po = this.ok(c.mail);
    if (po) {
      const nx = this.ok(String(c.mail).replace(/_relative$/, ""))?.state,
        t = /^\d{4}-\d\d-\d\d/.test(nx ?? "") ? this._when(nx.slice(0, 10)) : po.state;
      tile(near(t) ? "near" : "", this.ic(t === msg("Today") ? "mdi:email" : "mdi:email-outline"), t, msg("Mail"), msg("Next mail: {0}", t), () =>
        this.mailDays().length ? (this._mailOpen = true) : this.info(c.mail),
      );
    }
    const g = this.nextPickup();
    if (g) {
      const t = this._when(g.iso),
        n = g.P.map((x) => x.name.toLowerCase()),
        txt = n.length > 1 ? n.slice(0, -1).join(", ") + msg(" and ") + n.at(-1) : n[0];
      tile(
        `waste ${near(t) ? "near" : ""}`,
        g.P.map((x) => this.wimg(x)),
        t,
        msg("Waste"),
        msg("Waste collection {0}: {1}", t.toLowerCase(), txt),
        () => (this.waste().length ? (this._wasteOpen = true) : this.info(g.P[0].e)),
      );
    }
    const w = this.wx();
    return T.length || w !== nothing ? html`<div class="card now">${w}${T.length ? html`<div class="tls">${T}</div>` : nothing}</div>` : nothing;
  }
  alerts() {
    const c = this._c,
      off = (k) => this._alertOff(k),
      V = off("vacuum") ? [] : this.vacs().filter((e) => !off(e)),
      out = [];
    const add = (cls, icon, text, go) => out.push(html`<button class="chip ${cls}" @click=${go}>${this.ic(icon)}${text}</button>`);
    const alarms = arr(c.alarm).filter((e) => this.ok(e)),
      going = alarms.find((e) => this.st(e).state === "triggered"),
      armed = alarms.filter((e) => this.st(e).state.startsWith("armed"));
    if (!off("triggered") && going) add("bad", "mdi:alarm-light", msg("Alarm triggered"), () => this.info(going));
    const many = (k, cls, icon, text) => {
      const l = this._active(k);
      if (l.length) add(typeof cls === "function" ? cls(l) : cls, typeof icon === "function" ? icon(l) : icon, text(l.length, l), () => (this._alertView = k));
    };
    many(
      "hazards",
      "bad",
      (l) => HAZARD[this.st(l[0]).attributes.device_class][2],
      (n, l) =>
        n === 1 ? `${HAZARD[this.st(l[0]).attributes.device_class][1]}: ${this.areaName(l[0]) ?? this.short(l[0])}` : msg("{0} detectors triggered", n),
    );
    many("locks", "bad", "mdi:lock-open-variant", (n) => msg("{0} unlocked", n));
    many("doors", "bad", "mdi:door-open", (n, l) => {
      const w = l.filter((e) => this.st(e).attributes.device_class === "window").length;
      if (w === n) return n === 1 ? msg("1 window open") : msg("{0} windows open", n);
      return w ? msg("{0} doors or windows open", n) : n === 1 ? msg("1 door open") : msg("{0} doors open", n);
    });
    V.filter((e) => this.st(e).state === "error").forEach((e) =>
      add("bad", "mdi:robot-vacuum-alert", `${this.name(e)}: ${this.vac(e).error ?? msg("needs help")}`, () => this._go(`robot/${e.split(".")[1]}`)),
    );
    V.filter((e) => this.st(e).state === "cleaning").forEach((e) =>
      add("", "mdi:robot-vacuum", msg("{0} is cleaning", this.name(e)), () => this._go(`robot/${e.split(".")[1]}`)),
    );
    many("lights", "warm", "mdi:lightbulb-on", (n) => msg("{0} lights on", n));
    many("blinds", "", "mdi:roller-shade", (n, l) => {
      const o = l.filter((e) => this._outdoor(e)).length;
      if (o === n) return n === 1 ? msg("1 screen open") : msg("{0} screens open", n);
      return o ? msg("{0} blinds and screens open", n) : `${n} ${n === 1 ? msg("blind open") : msg("blinds open")}`;
    });
    many(
      "batteries",
      (l) => (l.some((e) => this.batt(this.val(e)) === "crit") ? "bad" : "warn"),
      "mdi:battery-alert-variant-outline",
      (n) => msg("{0} low battery", n),
    );
    if (!off("armed"))
      for (const e of armed)
        add("", "mdi:shield-check", `${alarms.length > 1 ? this.name(e) + ": " : ""}${ALARM[this.st(e).state] ?? msg("Armed away")}`, () =>
          this._go("security"),
        );
    return out.length ? html`<div class="chips">${out}</div>` : nothing;
  }
  _run(e) {
    this.call(e.split(".")[0], "turn_on", {}, e);
    this._ran = e;
    this.requestUpdate();
    setTimeout(() => {
      this._ran = null;
      this.requestUpdate();
    }, 1500);
  }
  // Scenes and scripts. "from" and "to" are hours and can pass midnight.
  quick() {
    const h = new Date().getHours(),
      l = this._ord("scenes", arr(this._c.quick_actions), (q) => q.entity).filter((q) => {
        const s = this.st(q.entity),
          a = q.from ?? 0,
          b = q.to ?? 24;
        return s && s.state !== "unavailable" && (a <= b ? h >= a && h < b : h >= a || h < b);
      });
    const m = this.modes(),
      sel = m.find((e) => e.startsWith("input_select.")),
      act = m.filter((e) => this.st(e).state === "on");
    const mc = [
      ...(sel
        ? [
            [
              OPTION_ICON.some(([t]) => t.test(this.st(sel).state)) ? optIcon(this.st(sel).state) : "mdi:tune-variant",
              this.st(sel).state,
              `${this.name(sel)}: ${this.st(sel).state}`,
            ],
          ]
        : []),
      ...act.map((e) => [this._ownIcon(e) ?? this.st(e).attributes.icon ?? "mdi:tune-variant", msg("{0} on", this.name(e)), msg("{0} is on", this.name(e))]),
    ].map(([i, t, a]) => html`<button class="chip act" aria-label=${a} @click=${() => this._go("more/mode")}>${this.ic(i)}${t}</button>`);
    const off = h >= this._c.night_from || h < 4 ? this.offBtn("chip", "mdi:weather-night") : nothing;
    return l.length || mc.length || off !== nothing
      ? html`<div class="chips quick">
          ${off}${mc}${l.map((q) => html`<button class="chip ${this._ran === q.entity ? "ran" : ""}" @click=${() => this._run(q.entity)}>${this.ic(this._ran === q.entity ? "mdi:check" : (q.icon ?? "mdi:palette"))}${q.name ?? this.name(q.entity)}</button>`)}
        </div>`
      : nothing;
  }
  // Is anything in the room heating or cooling right now?
  hvac(r) {
    const m = this._c.main_climate,
      l = [...arr(r.climate), ...(m && !arr(r.climate).includes(m) && this.areaName(m) && [r.name, ...arr(r.areas)].includes(this.areaName(m)) ? [m] : [])],
      a = l.map((e) => this.ok(e)?.attributes.hvac_action);
    return a.some((x) => x === "heating" || x === "preheating")
      ? ["heat", "mdi:fire", msg("Heating now")]
      : a.includes("cooling")
        ? ["cool", "mdi:snowflake", msg("Cooling now")]
        : null;
  }
  room(r) {
    const ls = arr(r.lights).filter((e) => this.ok(e)),
      n = this.on(ls).length,
      t = this.val(r.temperature),
      h = this.val(r.humidity);
    const hv = this.hvac(r);
    if (!ls.length && t == null && !arr(r.climate).some((e) => this.ok(e)) && !r.auto?.count) return nothing;
    const level = this._roomLevel(ls),
      pull = this._dragLight?.e === r.name,
      v = pull ? this._dragLight.v : level,
      dims = ls.some((e) => this._dimmable(this.st(e)));
    return html`<div
      class="room ${v || (n && !pull) ? "on" : ""} ${pull ? "drag" : ""}"
      style="--v:${v}%"
      @pointerdown=${(ev) => ls.length && this._downRoom(ev, r.name, ls, level)}
    >
      <button
        class="open"
        aria-label="${msg("Open {0}", r.name)}"
        @click=${() => Date.now() - (this._noClick ?? 0) > 300 && this._go("room-" + r.name)}
      ></button>
      <div class="rt">
        <span class="ri">${this.ic(r.icon ?? "mdi:door")}</span
        >${ls.length ? html`<button class="tog" role="switch" aria-checked=${!!n} aria-label="${msg("Lights in {0}", r.name)}" @click=${() => this.toggleLights(ls)}>${KNOB}</button>` : nothing}
      </div>
      <b class="rn">${r.name}</b>
      <div class="rm">
        ${t == null ? nothing : html`<span class="big-t">${this.ic("mdi:thermometer")}${hv ? html`<ha-icon class="hv ${hv[0]}" .icon=${hv[1]} role="img" aria-label=${hv[2]}></ha-icon>` : nothing}${num(t)}°</span>`}${h == null ? nothing : html`<span class="hu ${h > (this._c.humidity_limit ?? 65) ? "high" : ""}">${this.ic(h > (this._c.humidity_limit ?? 65) ? "mdi:water-alert" : "mdi:water-percent")}${num(h, 0)}${percent()}${h > (this._c.humidity_limit ?? 65) ? msg(" high") : ""}</span>`}${v && dims ? html`<span class="li">${this.ic("mdi:lightbulb-on")}${v}${percent()}</span>` : n && !pull ? html`<span class="li">${this.ic("mdi:lightbulb-on")}${msg("On")}</span>` : ls.length ? html`<span class="li">${this.ic("mdi:lightbulb-off-outline")}${msg("Off")}</span>` : nothing}
      </div>
    </div>`;
  }
  // Room overview with optional floors and a custom order
  rooms() {
    const g = !!this._pref?.grouped,
      fl = this.floors(),
      many = fl.filter((f) => f.name !== msg("Other")).length > 0,
      ed = this._edit;
    const tools = html`<div class="tools">
      ${many ? html`<button class="tb" aria-pressed=${g} @click=${() => this._setPref({ grouped: !g })}>${this.ic("mdi:layers-outline")}${msg("Floors")}</button>` : nothing}
    </div>`;
    const list = (l, k) =>
      ed
        ? this.sorter(
            "room-" + k,
            l.map((r) => ({
              id: r.name,
              name: r.name,
              edit: () => (this._look = { room: r.name, name: r.name, icon: this._pref?.roomIcons?.[r.name] ?? "", from: r.icon }),
            })),
            (n) => this._saveRooms(n),
            (n) => this.eye(n, () => this._hideRoom(n)),
          )
        : html`<div class="rooms">
            ${repeat(
              l,
              (r) => r.name,
              (r) => this.room(r),
            )}
          </div>`;
    return html`${this.head(msg("Rooms"), tools)}${
      g && ed
        ? html`<h3 class="lbl">${msg("Floors")}</h3>
            ${this.sorter(
              "floors",
              fl.map((f) => ({ id: f.name, name: f.name })),
              (n) => this._setPref({ floors: n }),
            )}`
        : nothing
    }${
      g
        ? repeat(
            fl,
            (f) => f.name,
            (f) =>
              html`<div class="floor"><h3>${f.name}</h3></div>
                ${list(f.rooms, f.name)}`,
          )
        : list(this._c.rooms, "all")
    }`;
  }
  media() {
    const m = this.byDomain("media_player", (s) => ["playing", "paused"].includes(s.state), this._c.media);
    if (!m.length) return nothing;
    return html`${this.head(msg("Now playing"))}
      <div class="stack">
        ${m.map((e) => {
          const s = this.st(e),
            a = s.attributes,
            S = (x) => () => this.call("media_player", x, {}, e);
          return html`<div class="card media">
            ${a.entity_picture ? html`<img src=${a.entity_picture} alt="" />` : html`<span class="art">${this.ic("mdi:music")}</span>`}<button
              class="grow"
              @click=${() => this.info(e)}
            >
              <b>${a.media_title ?? this.name(e)}</b><span>${[a.media_artist, this.name(e)].filter(Boolean).join(", ")}</span>
            </button>
            <button class="rnd hide-s" aria-label="${msg("Previous")}" @click=${S("media_previous_track")}>${this.ic("mdi:skip-previous")}</button
            ><button class="rnd pri" aria-label="${msg("Play or pause")}" @click=${S("media_play_pause")}>
              ${this.ic(s.state === "playing" ? "mdi:pause" : "mdi:play")}</button
            ><button class="rnd" aria-label="${msg("Next")}" @click=${S("media_next_track")}>${this.ic("mdi:skip-next")}</button>
          </div>`;
        })}
      </div>`;
  }
  cameras(title = true) {
    const c = this._ord("cameras", this.byDomain("camera", undefined, this._c.cameras));
    if (!c.length) return nothing;
    return html`${title ? this.head(msg("Cameras")) : nothing}
      <div class="cams ${!title && c.length < 3 ? "large" : ""}">
        ${c.map((e) => html`<button class="cam" @click=${() => this.info(e)}><img src=${this.st(e).attributes.entity_picture ?? ""} alt="" loading="lazy" /><span>${this.name(e)}</span></button>`)}
      </div>`;
  }

  sortBy(k, v, o) {
    return html`<label class="sortby"
      ><span>${msg("Sort by")}</span
      ><select aria-label="${msg("Sort by")}" @change=${(e) => this._setUi(k, e.target.value)}>
        ${o.map(([x, n]) => html`<option value=${x} ?selected=${x === v}>${n}</option>`)}
      </select></label
    >`;
  }
  // Subpages are part of the address (#climate/shades), so notifications can link straight to them
  // Large screen: four cards with name, value and detail
  topCards() {
    const c = this._c,
      K = [],
      near = (t) => t === msg("Today") || t === msg("Tomorrow"),
      large = (t) => t.replace(/^./, (x) => x.toUpperCase()),
      card = (cls, ic, l, v, sub, go, aria) =>
        K.push(
          html`<button class="card tk ${cls}" aria-label=${aria ?? `${l}: ${v}`} @click=${go}>
            <span class="tki">${ic}</span><span class="tkt"><span>${l}</span><b>${v}</b><em>${sub}</em></span>
          </button>`,
        );
    const w = this.ok(this.wxE);
    if (w) {
      const t = this._outTemp(),
        o = this.outlook(),
        n = (WEATHER[w.state] ?? [w.state])[0],
        T = o?.tags ?? [];
      card(
        "vr2",
        this.wxi(w.state, new Date()),
        msg("Weather|card"),
        html`${t == null ? "" : `${num(Math.round(t) || 0, 0)}°, `}${n.toLowerCase()}`,
        html`${o ? o.text.replace(msg("around "), "") : ""}${T.map(([i, x]) => html`<i>${this.ic(i)}${x}</i>`)}`,
        () => this._go("weather"),
        msg("Weather, {0}", [t == null ? "" : msg("{0} degrees", num(Math.round(t) || 0, 0)), n, o?.text, ...T.map((x) => x[1])].filter(Boolean).join(", ")),
      );
    }
    if (this.val(c.electricity_price) != null) {
      const l = this.priceLevel(),
        W = this._w(c.power),
        v = num(this.priceNow().v, 2);
      card(
        l ? "p-" + l[0] : "",
        this.ic("mdi:lightning-bolt"),
        msg("Energy"),
        msg("{0} {cur}/kWh", v),
        W == null
          ? this.scheme() === "norgespris"
            ? msg("Norgespris")
            : l
              ? { low: msg("Cheap now"), mid: msg("Normal price"), high: msg("Expensive now") }[l[0]]
              : msg("Per kWh")
          : msg("Using {0} W now", num(W, 0)),
        () => this._go("energy"),
      );
    }
    const po = this.ok(c.mail);
    if (po) {
      const d = this.mailDays()[0],
        t = d ? this._when(d) : po.state;
      card(
        near(t) ? "near" : "",
        this.ic(t === msg("Today") ? "mdi:email" : "mdi:email-outline"),
        msg("Mail"),
        t,
        d ? new Date(d + "T12:00").toLocaleDateString(locale(), { day: "numeric", month: "long" }) : "",
        () => (d ? (this._mailOpen = true) : this.info(c.mail)),
      );
    }
    const g = this.nextPickup();
    if (g) {
      const t = this._when(g.iso),
        n = g.P.map((x) => x.name.toLowerCase()),
        txt = n.length > 1 ? n.slice(0, -1).join(", ") + msg(" and ") + n.at(-1) : n[0];
      card(
        `waste ${near(t) ? "near" : ""}`,
        g.P.map((x) => this.wimg(x)),
        msg("Waste"),
        t,
        large(txt),
        () => (this.waste().length ? (this._wasteOpen = true) : this.info(g.P[0].e)),
        msg("Waste collection {0}: {1}", t.toLowerCase(), txt),
      );
    }
    return K.length ? html`<div class="tkk">${K}</div>` : nothing;
  }
  _tabs() {
    const c = this._c,
      R = arr(c.rooms),
      has = {
        climate: () => this.ok(c.main_climate) || R.some((r) => arr(r.climate).length || arr(r.blinds).length || r.temperature || r.humidity),
        energy: () => this.ok(c.electricity_price) || this.ok(c.power) || c.meter || this._energyDevices().length,
        security: () =>
          arr(c.alarm).length ||
          arr(c.locks).length ||
          arr(c.garage_door).length ||
          this.doors().length ||
          this.dangers().length ||
          this.byDomain("camera", undefined, c.cameras).length,
      };
    return TABS.filter(([k]) => !has[k] || has[k]());
  }
  // Usage for the whole house: chosen in Edit, configured, from a meter reader, or from the Energy settings in Home Assistant
  _house(h, b) {
    const meter =
      b.meter ??
      Object.keys(h.states)
        .find((e) => /^sensor\..+_monthuse$/.test(e) && h.states[e.replace(/_monthuse$/, "_dayuse")] && !h.entities[e]?.hidden)
        ?.replace(/_monthuse$/, "");
    return { meter, power: b.power ?? [meter && `${meter}_w`, this._gridPower].find((e) => e && h.states[e]) };
  }
  async _loadGrid() {
    try {
      const p = await this._hass.callWS({ type: "energy/get_prefs" }),
        grid = arr(p?.energy_sources).filter((x) => x.type === "grid"),
        found = { rate: [], from: [] },
        walk = (x) =>
          x &&
          typeof x === "object" &&
          Object.entries(x).forEach(([k, v]) =>
            typeof v === "string" ? (k === "stat_rate" ? found.rate.push(v) : k === "stat_energy_from" ? found.from.push(v) : 0) : walk(v),
          );
      walk(grid);
      const H = this._hass,
        ids = found.from.map((e) => H.entities?.[e]?.device_id).filter(Boolean),
        kWh = found.from.find((q) => H.states[q]),
        e = found.rate.find((q) => H.states[q]) ?? Object.keys(H.states).find((q) => this._isPower(q) && ids.includes(H.entities?.[q]?.device_id));
      this._gridEnergy = kWh;
      if (!e || e === this._gridPower) return kWh && this.requestUpdate();
      this._gridPower = e;
      this._rebuild();
      this.requestUpdate();
    } catch {
      // The Energy settings have not been set up
    }
  }
  _isPower(e) {
    const a = this._hass.states[e]?.attributes;
    return e.startsWith("sensor.") && (a?.device_class === "power" || a?.device_class === undefined) && ["W", "kW"].includes(a?.unit_of_measurement);
  }
  _w(e) {
    const v = this.val(e);
    return v == null ? undefined : v * (this.st(e).attributes.unit_of_measurement === "kW" ? 1000 : 1);
  }
  // Everything that both measures power and can be controlled: plugs, heaters, heating cables, lights and so on
  _measured() {
    const h = this._hass,
      n = Object.keys(h.states).length,
      M = this._measuredC;
    if (M && M.e === h.entities && M.d === h.devices && M.n === n) return M.l;
    const root = (e) => {
        let d = h.devices?.[h.entities?.[e]?.device_id];
        for (let i = 0; d && h.devices[d.parent_device_id] && i < 5; i++) d = h.devices[d.parent_device_id];
        return d;
      },
      groups = new Map(),
      order = ["climate", "water_heater", "humidifier", "fan", "switch", "light"];
    for (const e of Object.keys(h.states)) {
      const x = h.entities?.[e],
        d = e.split(".")[0];
      if (!x || x.hidden || x.entity_category || (d !== "sensor" && !order.includes(d))) continue;
      const r = root(e);
      if (!r) continue;
      const g = groups.get(r.id) ?? groups.set(r.id, { name: r.name_by_user || r.name, power: [], control: [] }).get(r.id);
      if (this._isPower(e)) g.power.push(e);
      else if (d !== "sensor" && !/child_?lock|barnesikring|_led|indicat|do_not_disturb/.test(e)) g.control.push(e);
    }
    const l = [...groups.values()]
      .filter((g) => g.power.length)
      .map((g) => {
        const rank = (e) => (DEAD.includes(h.states[e].state) ? 10 : 0) + order.indexOf(e.split(".")[0]),
          id = g.control.sort((a, b) => rank(a) - rank(b))[0];
        // A power strip has one sensor for each outlet, and they are kept apart
        const pairs = g.control.filter((c) => c.startsWith("switch.")).map((c) => [c, g.power.find((q) => q.split(".")[1].startsWith(c.split(".")[1] + "_"))]);
        return pairs.length > 1 && pairs.every(([, q]) => q)
          ? pairs.map(([c, q]) => ({ id: c, switch: c, power: q }))
          : [{ id: id ?? g.power[0], switch: id, power: g.power[0], sensors: g.power, name: g.name }];
      })
      .flat();
    this._measuredC = { e: h.entities, d: h.devices, n, l };
    return l;
  }
  // The list under Usage. "devices" in the configuration replaces what is found, and the ones added in Edit come in addition.
  _energyDevices() {
    const c = this._c,
      house = this._hass.entities?.[c.power]?.device_id,
      nice = (x) => {
        const o = this._pref?.overrides?.[x.id] ?? {},
          d = (x.switch ?? x.id).split(".")[0],
          name = o.name || this._base?.names?.[x.id] || x.name || this.short(x.id);
        return {
          ...x,
          name,
          icon:
            this._ownIcon(x.id) ??
            this._hass.states[x.id]?.attributes.icon ??
            appIcon(
              name,
              { climate: "mdi:radiator", light: "mdi:lightbulb-outline", sensor: "mdi:flash", fan: "mdi:fan", water_heater: "mdi:water-boiler" }[d] ??
                "mdi:power-plug",
            ),
        };
      },
      M = this._measured(),
      out = this._base?.devices
        ? arr(c.devices).map((d) => ({ ...d, id: d.switch }))
        : M.filter((x) => x.switch && x.power !== c.power && !(house && this._hass.entities?.[x.power]?.device_id === house)).map(nice);
    for (const e of arr(this._pref?.lister?.["usage-own"])) {
      if (!this._hass.states[e] || out.some((x) => x.id === e || x.power === e)) continue;
      const m = M.find((x) => x.id === e || x.power === e),
        sensor = e.startsWith("sensor.");
      out.push({
        ...nice(m && !out.some((x) => x.id === m.id) ? { ...m, id: e } : { id: e, switch: sensor ? undefined : e, power: sensor ? e : undefined }),
        own: true,
      });
    }
    // A plug that measures another device goes by the name of that device
    const as = (x) => {
      const l = this._isLinked(x.id) && this._pref.belongs[x.id],
        r = l && this._full.rooms.find((q) => [...arr(q.auto?.appliances), ...arr(q.auto?.media)].includes(l.to));
      return l
        ? { ...x, name: r ? this._roomName(r, l.to) : this.name(l.to), switch: l.control ? x.switch : undefined, power: x.power ?? this._link(l.to)?.power }
        : x;
    };
    return out.map(as).filter((x) => !hit(x.id, c.hide) && !(x.power && hit(x.power, c.hide)));
  }
  _addUsage() {
    const have = new Set(this._energyDevices().flatMap((x) => [x.id, x.switch, x.power]));
    this._pick = {
      title: msg("Add to Usage"),
      ids: (q) =>
        Object.keys(this._hass.states).filter(
          (e) =>
            !have.has(e) && e !== this._c.power && (this._isPower(e) || (q && /^(switch|climate|light|fan|water_heater|humidifier|input_boolean)\./.test(e))),
        ),
      hint: msg("Power sensors are listed. Search to find other devices too."),
      run: (e) => {
        have.add(e);
        const H = this._pref?.hidden ?? {},
          m = this._measured().find((x) => x.power === e || x.id === e),
          shown = [e, m?.id].filter((x) => x && H[x]);
        // What was hidden before is shown again instead of being added twice
        if (shown.length) this._setPref({ hidden: { ...H, ...Object.fromEntries(shown.map((x) => [x, false])) } });
        if (!this._energyDevices().some((x) => x.id === e || x.power === e)) this._saveList("usage-own", [...arr(this._pref?.lister?.["usage-own"]), e]);
      },
    };
  }
  subs(title, list) {
    const l = list.filter((x) => x && x[2]),
      cur = l.find((x) => x[0] === this._sub) ?? l[0];
    this._subNow = cur?.[0];
    const ed = this._edit && cur?.[3];
    return html`<header>
        <h1>${title}</h1>
        ${this.corner(!!cur)}
      </header>
      ${l.length > 1 ? html`<div class="filter subs" role="group" aria-label="${msg("Choose view")}">${l.map(([k, n]) => html`<button aria-pressed=${cur[0] === k} @click=${() => this._go(`${this._tab}/${k}`)}>${this.ic(SUBPAGE_ICON[k] ?? "mdi:circle-small")}<span>${n}</span></button>`)}</div>` : nothing}
      ${cur ? html`<div class="subpage">${this.withOwn(this._page(), this._edit ? (ed ? html`<div class="narrow">${cur[3]()}</div>` : nothing) : cur[2]())}</div>` : this.empty(msg("Nothing to show here."))}`;
  }

  // Generic row for any entity
  item(e, conf) {
    const s = this.ok(e),
      d = e.split(".")[0];
    if (!s) return nothing;
    const un = Number.isNaN(Number(s.state)) ? undefined : s.attributes.unit_of_measurement,
      st =
        Number.isNaN(Number(s.state)) || s.state === ""
          ? (this._hass.formatEntityState?.(s) ?? s.state)
          : Number(s.state).toLocaleString(locale(), { maximumFractionDigits: 2 });
    const num2 = d === "input_number" || d === "number",
      field = num2 && this._asField(e),
      by = (k) =>
        num2
          ? this._putNum(e, Math.round((Number(s.state) + k * (s.attributes.step ?? 1)) * 1e6) / 1e6)
          : this.call(d, k > 0 ? "increment" : "decrement", {}, e);
    const svc = !field && (num2 || d === "counter");
    return html`<div class="row">
      <button class="ri" aria-label="${msg("{0} in Home Assistant", this.name(e))}" @click=${() => this.info(e)}>
        ${this.ic(this._ownIcon(e) ?? s.attributes.icon ?? { counter: "mdi:counter", input_number: "mdi:numeric", number: "mdi:numeric", input_select: "mdi:form-select", select: "mdi:form-select", fan: "mdi:fan", media_player: "mdi:speaker", vacuum: "mdi:robot-vacuum", scene: "mdi:palette", script: "mdi:script-text-outline", automation: "mdi:robot", switch: "mdi:toggle-switch-outline", input_boolean: "mdi:toggle-switch-outline" }[d] ?? "mdi:information-outline")}</button
      ><button class="grow" @click=${() => this.info(e)}>
        <b>${this.name(e)}</b
        >${svc || field || d === "input_select" || d === "select" ? nothing : html`<span>${d === "binary_sensor" ? this._text(e) : ({ on: msg("On"), off: msg("Off") }[s.state] ?? st)}${un === "%" ? percent() : un ? " " + un : ""}</span>`}
      </button>
      ${
        field
          ? html`<label class="field"
              ><input
                inputmode="decimal"
                enterkeyhint="done"
                autocomplete="off"
                aria-label=${this.name(e)}
                .value=${live(Number(s.state).toLocaleString(locale(), { maximumFractionDigits: 2 }))}
                @focus=${(x) => x.target.select()}
                @keydown=${(x) => x.key === "Enter" && x.target.blur()}
                @change=${(x) => this._setNum(e, x.target)}
              />${un ? html`<span>${un}</span>` : nothing}</label
            >`
          : svc
            ? html`<div class="step">
                <button aria-label="${msg("Less")}" @click=${() => by(-1)}>${this.ic("mdi:minus")}</button
                ><b>${st}${un ? html`<small>${un === "%" ? percent() : ` ${un}`}</small>` : nothing}</b
                ><button aria-label="${msg("More")}" @click=${() => by(1)}>${this.ic("mdi:plus")}</button>
              </div>`
            : d === "input_select" || d === "select"
              ? html`<select aria-label=${this.name(e)} @change=${(x) => this.call(d, "select_option", { option: x.target.value }, e)}>
                  ${s.attributes.options.map((o) => html`<option ?selected=${o === s.state}>${o}</option>`)}
                </select>`
              : ["scene", "script", "button", "input_button"].includes(d)
                ? html`<button class="pill" @click=${() => this.call(d, d.includes("button") ? "press" : "turn_on", {}, e)}>
                    ${this.ic("mdi:play")}${msg("Run")}
                  </button>`
                : ["switch", "input_boolean", "fan", "humidifier", "siren", "automation", "light"].includes(d)
                  ? html`<button
                      class="tog"
                      role="switch"
                      aria-checked=${s.state === "on"}
                      aria-label=${this.name(e)}
                      @click=${() => {
                        const run = () => this.call("homeassistant", "toggle", {}, e);
                        conf && s.state !== "on" ? this.ask(conf, msg("Turn on"), run) : run();
                      }}
                    >
                      ${KNOB}
                    </button>`
                  : nothing
      }
    </div>`;
  }

  // Rows in the rooms
  _ownName(e) {
    const o = this._pref?.overrides?.[e]?.name;
    if (o || e.startsWith("cover.")) return o ?? this.name(e);
    return this.st(e)?.attributes.friendly_name ?? this.name(e);
  }
  _roomName(r, e) {
    return this._c.names?.[e] ?? r.auto?.name[e] ?? (e.startsWith("binary_sensor.") ? this.short(e) : this.name(e));
  }
  _text(e) {
    const s = this.ok(e);
    if (!s) return;
    const c = s.attributes.device_class,
      u = s.attributes.unit_of_measurement,
      v = Number(s.state);
    if (e.startsWith("binary_sensor."))
      return MOVE.includes(c) ? (s.state === "on" ? msg("Motion") : msg("No motion")) : s.state === "on" ? msg("On") : msg("Off");
    if (s.state === "" || Number.isNaN(v)) return this._hass.formatEntityState?.(s) ?? s.state;
    return c === "temperature" ? `${num(v)}°` : `${num(v, 0)}${u === "%" ? percent() : u ? " " + ({ lx: "lux", mL: "ml" }[u] ?? u) : ""}`;
  }
  safetyRow(r, e) {
    if (!/^(lock|cover|binary_sensor)\./.test(e)) return this.anyRow(e);
    const s = this.ok(e),
      a = s?.attributes,
      n = this._roomName(r, e),
      d = e.split(".")[0],
      important = d !== "lock" || arr(this._c.locks).includes(e);
    let ic = "mdi:help-circle-outline",
      t = msg("Unavailable"),
      bad = !s,
      btn = nothing;
    if (d === "lock") {
      const lk = s?.state === "locked";
      ic = lk ? "mdi:lock" : "mdi:lock-open-variant";
      t = s ? (LOCK[s.state] ?? s.state) : t;
      bad = !s || (important && !lk) || s.state === "jammed";
      if (s)
        btn = html`<button
          class="pill"
          aria-label="${lk ? msg("Unlock") : msg("Lock")} ${n}"
          @click=${() => (lk ? this.ask(msg("Unlock {0}?", n.toLowerCase()), msg("Unlock"), () => this.call("lock", "unlock", {}, e)) : this.call("lock", "lock", {}, e))}
        >
          ${this.ic(lk ? "mdi:lock-open-variant" : "mdi:lock")}${lk ? msg("Unlock") : msg("Lock")}
        </button>`;
    } else if (d === "cover") {
      const cl = s?.state === "closed";
      ic = cl ? "mdi:garage-variant" : "mdi:garage-open-variant";
      t = s ? (COVER[s.state] ?? s.state) : t;
      bad = !cl;
      if (s)
        btn = html`<button
          class="pill"
          aria-label="${cl ? msg("Open|verb") : msg("Close")} ${n}"
          @click=${() => this.ask(cl ? msg("Open {0}?", n.toLowerCase()) : msg("Close {0}?", n.toLowerCase()), cl ? msg("Open|verb") : msg("Close"), () => this.call("cover", cl ? "open_cover" : "close_cover", {}, e))}
        >
          ${this.ic(cl ? "mdi:arrow-up" : "mdi:arrow-down")}${cl ? msg("Open|verb") : msg("Close")}
        </button>`;
    } else if (s) {
      const z = HAZARD[a.device_class];
      bad = s.state === "on";
      ic = z ? z[2] : bad ? "mdi:door-open" : "mdi:door-closed";
      t = z ? z[bad ? 1 : 0] : bad ? msg("Open") : msg("Closed");
    } else ic = HAZARD[this.st(e)?.attributes.device_class]?.[2] ?? "mdi:help-circle-outline";
    const bat = this._batteryOf(e),
      sd = bad && s && !HAZARD[a.device_class] ? this.changedAt(e) : null,
      und = [
        r.name ? null : this.areaName(e),
        btn === nothing ? null : r.name || !this.areaName(e) ? t : t.toLowerCase(),
        sd ? `${btn === nothing && (r.name || !this.areaName(e)) ? msg("Since") : msg("since")} ${sd}` : null,
      ]
        .filter(Boolean)
        .join(", "),
      lowBattery = bat != null && Number(bat) <= (this._c.battery_threshold ?? 20);
    return html`<div class="row ${bad ? "isopen" : ""}">
      <button
        class="ri ${!bad && important && (d === "lock" || d === "cover") ? "safe" : ""}"
        aria-label="${msg("{0} in Home Assistant", this.name(e))}"
        @click=${() => this.info(e)}
      >
        ${this.ic(ic)}</button
      ><button class="grow" @click=${() => this.info(e)}>
        <b>${n}</b
        >${und || lowBattery ? html`<span>${und}${lowBattery ? html`${und ? ", " : ""}<em class="lowbatt">${msg("battery")} ${num(Number(bat), 0)}${percent()}</em>` : nothing}</span>` : nothing}</button
      >${btn === nothing ? html`<span class="tag ${bad ? "bad" : ""}">${t}</span>` : btn}
    </div>`;
  }
  // Device types that are not a plain switch. Each type gets its own status and action.
  type(r, e) {
    const s = this.ok(e),
      d = e.split(".")[0],
      n = this._roomName(r, e),
      a = s?.attributes ?? {},
      st = s?.state,
      K = (l, i, sv, sp) => ({ l, i, go: () => (sp ? this.ask(sp, l, () => this.call(d, sv, {}, e)) : this.call(d, sv, {}, e)) }),
      lower = n.toLowerCase();
    if (d === "valve")
      return {
        icon: st === "closed" ? "mdi:valve-closed" : "mdi:valve-open",
        runtime: st === "open",
        text: { open: msg("Open"), closed: msg("Shut"), opening: msg("Opening"), closing: msg("Shutting") }[st] ?? msg("Unavailable"),
        button: !s
          ? null
          : st === "closed"
            ? K(msg("Open|verb"), "mdi:valve-open", "open_valve", msg("Open {0}?", lower))
            : K(msg("Shut|verb"), "mdi:valve-closed", "close_valve", msg("Shut {0}?", lower)),
      };
    if (d === "lawn_mower")
      return {
        icon: "mdi:robot-mower-outline",
        runtime: st === "mowing",
        text:
          { mowing: msg("Mowing"), docked: msg("Docked"), paused: msg("Paused"), returning: msg("Returning to dock|mower"), error: msg("Error") }[st] ??
          msg("Unavailable"),
        button: !s ? null : st === "mowing" ? K(msg("Dock"), "mdi:home-import-outline", "dock") : K(msg("Start"), "mdi:play", "start_mowing"),
      };
    if (d === "water_heater")
      return {
        icon: "mdi:water-boiler",
        runtime: false,
        text: !s
          ? msg("Unavailable")
          : [
              {
                off: msg("Off"),
                eco: msg("Eco"),
                electric: msg("Electric"),
                gas: msg("Gas"),
                heat_pump: msg("Heat pump"),
                high_demand: msg("High demand"),
                performance: msg("Powerful"),
              }[st] ?? st,
              a.current_temperature != null ? msg("now {0}°", num(a.current_temperature, 0)) : null,
              a.temperature != null ? msg("target {0}°", num(a.temperature, 0)) : null,
            ]
              .filter(Boolean)
              .join(", "),
      };
    if (d === "fan")
      return {
        icon: "mdi:fan",
        runtime: st === "on",
        switch: true,
        text: st === "on" ? (a.percentage ? msg("On, {0}%", num(a.percentage, 0)) : msg("On")) : st === "off" ? msg("Off") : msg("Unavailable"),
      };
    if (d === "humidifier") {
      const av = a.device_class === "dehumidifier";
      return {
        icon: av ? "mdi:air-humidifier-off" : "mdi:air-humidifier",
        runtime: st === "on",
        switch: true,
        text: st === "on" ? (a.humidity ? msg("On, target {0}%", num(a.humidity, 0)) : msg("On")) : st === "off" ? msg("Off") : msg("Unavailable"),
      };
    }
    return null;
  }
  appliance(r, e) {
    if (e.startsWith("vacuum.")) return this.robotRow(e, "room-" + r.name);
    if (/^(valve|lawn_mower|water_heater)\./.test(e)) {
      const y = this.type(r, e),
        n = this._roomName(r, e);
      return html`<div class="row">
        <button class="ri ${y.runtime ? "act" : ""}" aria-label="${msg("{0} in Home Assistant", this.name(e))}" @click=${() => this.info(e)}>
          ${this.ic(this._ownIcon(e) ?? y.icon)}</button
        ><button class="grow" @click=${() => this.info(e)}><b>${n}</b><span>${y.text}${this._linkText(e)}</span></button
        >${y.button ? html`<button class="pill" aria-label="${y.button.l}, ${n}" @click=${y.button.go}>${this.ic(y.button.i)}${y.button.l}</button>` : nothing}
      </div>`;
    }
    const x = r.auto.info[e],
      n = this._roomName(r, e);
    if (!x) return this.item(e);
    const c = x.c,
      b = c?.switch ?? (x.prog ? null : e),
      s = b && this.ok(b),
      on = s?.state === "on",
      w = c && this._w(c.power),
      p = x.prog && this.ok(x.prog),
      P = p?.state,
      act = P === "run" || (w ?? 0) >= 5,
      bits = [];
    if (p) {
      bits.push(RUN_STATE[P] ?? this._hass.formatEntityState?.(p) ?? P);
      if (["run", "pause"].includes(P)) {
        const q = this.val(x.remaining),
          u = this.st(x.remaining)?.attributes.unit_of_measurement,
          min = q == null ? null : Math.round(q * ({ h: 60, min: 1, s: 1 / 60 }[u] ?? 1));
        if (min) bits.push(min >= 60 ? msg("{0} h {1} min left", Math.floor(min / 60), min % 60) : msg("{0} min left", min));
        else if (this.val(x.progress) != null) bits.push(`${num(this.val(x.progress), 0)}${percent()}`);
      }
      if (this.ok(x.door)?.state === "on") bits.push(msg("door is open"));
    } else bits.push(on ? (w == null ? msg("On") : w >= 1 ? `${num(w, 0)} W` : msg("Inactive")) : msg("Off"));
    if (p && w >= 5) bits.push(`${num(w, 0)} W`);
    return html`<div class="row">
      <button class="ri ${act ? "hot" : ""}" aria-label="${msg("{0} in Home Assistant", this.name(e))}" @click=${() => this.info(e)}>
        ${this.ic(this._ownIcon(e) ?? x.icon ?? "mdi:power-plug")}</button
      ><button class="grow" @click=${() => this._showAppliance(r, e)}>
        <b>${n}</b
        ><span>${bits.join(", ")}</span
        >${["run", "pause"].includes(P) && this.val(x.progress) != null ? html`<i class="prog"><u style="width:${this.val(x.progress)}%"></u></i>` : nothing}
      </button>
      ${
        s
          ? html`<button
              class="tog"
              role="switch"
              aria-checked=${on}
              aria-label=${n}
              @click=${() => {
                const run = () => this.call("homeassistant", on ? "turn_off" : "turn_on", {}, b);
                on && c?.confirm ? this.ask(msg("Turn off {0}?", n.toLowerCase()), msg("Turn off"), run) : run();
              }}
            >
              ${KNOB}
            </button>`
          : nothing
      }
    </div>`;
  }
  // Large screen: appliances as tiles, with progress while running and usage for the last 24 hours
  async _loadWatts(ids) {
    const nu = Date.now();
    this._wattLoadedAt ??= {};
    ids = ids.filter((e) => e && nu - (this._wattLoadedAt[e] ?? 0) > 3e5);
    if (!ids.length) return;
    ids.forEach((e) => (this._wattLoadedAt[e] = nu));
    await null;
    try {
      const R = await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(nu - 864e5).toISOString(),
        statistic_ids: ids,
        period: "hour",
        types: ["mean"],
      });
      this._wattHistory = {
        ...this._wattHistory,
        ...Object.fromEntries(
          ids.map((e) => [
            e,
            arr(R?.[e])
              .filter((x) => x.mean != null)
              .map((x) => x.mean),
          ]),
        ),
      };
    } catch (x) {
      console.warn("husly: could not load appliance usage", x);
    }
  }
  // Large screen: one shared tile for everything in the rooms. Icon at the top, something to tap or read on the right, name and status below.
  tile(e, { icon, name, text, right, cls = "", fill, vis }) {
    return html`<div class="fx ${cls}" style=${fill == null ? nothing : `--v:${fill}%`}>
      <button
        class="fo"
        aria-label="${msg(
          "{0}, {1}. Show details",
          name,
          []
            .concat(text ?? [])
            .filter((x) => typeof x === "string")
            .join(", "),
        )}"
        @click=${vis ?? (() => this.info(e))}
      ></button>
      <div class="f1">
        <button class="fi" aria-label="${msg("{0} in Home Assistant", name)}" @click=${() => this.info(e)}>${this.ic(icon)}</button
        ><span class="fh2">${right ?? nothing}</span>
      </div>
      <b>${name}</b><span class="f2">${text}</span>
    </div>`;
  }
  tiles(l, f) {
    return html`<div class="fg">${repeat(l, (e) => e, f)}</div>`;
  }
  applianceTiles(r, l) {
    this._loadWatts(l.map((e) => r.auto.info[e]?.c?.power));
    return this.tiles(l, (e) => (e.startsWith("vacuum.") ? this.robotTile(r, e) : this.applianceTile(r, e)));
  }
  robotTile(r, e) {
    const V = this.vac(e),
      s = this.st(e).state;
    return this.tile(e, {
      icon: s === "error" ? "mdi:robot-vacuum-alert" : "mdi:robot-vacuum",
      name: this.name(e),
      text: this.vacTxt(e, V),
      cls: s === "error" ? "bad" : s === "cleaning" ? "act" : "",
      right: this.vacBtns(e),
      vis: () => {
        this._go(`robot/${e.split(".")[1]}`);
        this._from = "room-" + r.name;
      },
    });
  }
  // Appliance dialog: status, program, what needs refilling, recent runs and usage
  _showAppliance(r, e) {
    this._appliance = { r: r.name, e };
    this._loadAppliance(e, r.auto.info[e]?.c?.power);
    this.requestUpdate();
  }
  async _loadAppliance(e, W) {
    this._applianceHistory ??= {};
    const nu = Date.now(),
      prog = !!this._c.rooms.some((r) => r.auto?.info[e]?.prog);
    if (nu - (this._applianceHistory[e]?.t ?? 0) < 12e4) return;
    const from = new Date(nu - 6 * 864e5);
    from.setHours(0, 0, 0, 0);
    const o = { t: nu };
    const [h, w] = await Promise.all([
      prog
        ? this._hass
            .callWS({
              type: "history/history_during_period",
              start_time: from.toISOString(),
              entity_ids: [e],
              minimal_response: true,
              no_attributes: true,
              significant_changes_only: false,
            })
            .catch(() => null)
        : null,
      W
        ? this._hass
            .callWS({ type: "recorder/statistics_during_period", start_time: from.toISOString(), statistic_ids: [W], period: "hour", types: ["mean"] })
            .catch(() => null)
        : null,
    ]);
    if (h) {
      const K = [];
      let k = null;
      for (const x of arr(h[e])) {
        const st = x.s ?? x.state,
          t = (x.lu ?? x.lc) * 1000 || +new Date(x.last_changed);
        if (st === "run" && !k) k = { a: t };
        else if (k && !["run", "pause", "unavailable", "unknown"].includes(st)) {
          k.b = t;
          K.push(k);
          k = null;
        }
      }
      if (k) K.push(k);
      o.runs = K.filter((x) => !x.b || x.b - x.a > 6e4).reverse();
    }
    if (w) {
      const D = new Map();
      for (let i = 0; i < 7; i++) D.set(day(from, i), 0);
      arr(w[W]).forEach((x) => {
        const d = day(new Date(typeof x.start === "number" ? x.start : +new Date(x.start)));
        if (D.has(d) && x.mean != null) D.set(d, D.get(d) + x.mean / 1000);
      });
      o.days = [...D];
    }
    this._applianceHistory = { ...this._applianceHistory, [e]: o };
    this.requestUpdate();
  }
  applianceDialog() {
    const A = this._appliance,
      r = A && this._c.rooms.find((q) => q.name === A.r),
      e = A?.e;
    if (!r || !this.st(e)) return nothing;
    const shut = () => {
        this._appliance = null;
        this.requestUpdate();
      },
      x = r.auto?.info[e] ?? {},
      n = this._roomName(r, e),
      h = this._hass,
      id = h.entities?.[e]?.device_id,
      c = x.c,
      w = c && this._w(c.power),
      P = x.prog && this.ok(x.prog)?.state,
      running = ["run", "pause"].includes(P),
      b = c?.switch ?? (x.prog ? null : e),
      s = b && this.ok(b),
      on = s?.state === "on";
    const sib = x.prog && id ? Object.keys(h.entities).filter((k) => h.entities[k].device_id === id && this.ok(k)) : [],
      K = (re, d) =>
        sib.find(
          (q) =>
            (!d || q.startsWith(d + ".")) &&
            !/hob_zone|_sone_/.test(`${h.entities[q].translation_key} ${q}`) &&
            re.test(`${h.entities[q].translation_key ?? ""} ${q}`),
        ),
      v = (q) => q && this.ok(q)?.state;
    const card = (q) => {
      const t = String(this.st(q)?.attributes.friendly_name ?? q);
      return t.toLowerCase().startsWith(n.toLowerCase() + " ") ? t.slice(n.length + 1).replace(/^./, (z) => z.toUpperCase()) : t;
    };
    const prg = (q) => {
      const t = v(q);
      if (!t || ["unknown", "none", "unavailable"].includes(t)) return null;
      return PROGRAM[t.split("_").at(-1)] ?? this._hass.formatEntityState?.(this.st(q)) ?? t;
    };
    const duration = (m) => (m >= 60 ? msg("{0} h{1}", Math.floor(m / 60), m % 60 ? ` ${m % 60} min` : "") : msg("{0} min", m)),
      min = (q) => {
        const z = this.val(q);
        return z == null ? 0 : Math.round(z * ({ h: 60, min: 1, s: 1 / 60 }[this.st(q).attributes.unit_of_measurement] ?? 1));
      };
    const remaining = running ? min(x.remaining) : 0,
      progress = running ? this.val(x.progress) : null,
      phase = running && PHASE[String(v(K(/program_phase|programfase/))).toLowerCase()],
      doneAt = new Date(Date.now() + remaining * 6e4);
    const status = x.prog
        ? P
          ? (RUN_STATE[P] ?? P)
          : msg("Unavailable")
        : !s
          ? msg("Unavailable")
          : on
            ? w >= 5
              ? msg("Active|running")
              : msg("On")
            : msg("Off"),
      H = this._applianceHistory?.[e],
      F = [];
    const pr = prg(K(/active_program|aktivt_program/)) ?? (x.prog ? prg(K(/select_program|valgt_program/)) : null);
    if (pr) F.push([running ? msg("Program") : msg("Selected program"), pr]);
    if (this.ok(x.door)) F.push([msg("Door"), v(x.door) === "on" ? msg("Open") : msg("Closed")]);
    const ot = K(/oven_current_temperature|ovn_temperatur$/, "sensor"),
      os = K(/setpoint_temperature|innstilt_temperatur/, "number");
    if (ot) F.push([msg("Temperature"), `${num(this.val(ot), 0)}°${running && this.val(os) != null ? msg(" of {0}°", num(this.val(os), 0)) : ""}`]);
    for (const [re, l] of [
      [/sensor_salt|_salt$/, msg("Salt")],
      [/rinse_aid|glansemiddel/, msg("Rinse aid")],
    ]) {
      const q = v(K(re, "sensor"));
      if (q) F.push([l, { full: msg("Full"), nearly_empty: msg("Nearly empty"), empty: msg("Empty") }[q] ?? q, /empty/.test(q)]);
    }
    if (w != null) F.push([msg("Power now|appliance"), `${num(w, 0)} W`]);
    const weekKwh = H?.days?.reduce((q, y) => q + y[1], 0),
      price = this.val(this._c.electricity_price) != null ? this.priceNow()?.v : null;
    if (weekKwh >= 0.05) {
      F.push([msg("Last 7 days"), `${num(weekKwh, 1)} kWh`]);
      if (price != null) F.push([msg("Approx."), msg("{0} {cur}", num(weekKwh * price, weekKwh * price < 10 ? 2 : 0))]);
    }
    const zones = sib
      .filter((q) => /hob_zone_state|sone_\d+_tilstand/.test(`${h.entities[q].translation_key} ${q}`))
      .map((q) => ({ q, z: q.match(/(\d+)_[a-z]+$/)?.[1], t: v(q) }))
      .filter((q) => ["active", "residuelheat"].includes(q.t));
    const warning = sib.filter((q) => q.startsWith("binary_sensor.") && this.st(q).attributes.device_class === "problem" && v(q) === "on"),
      options = sib.filter(
        (q) => q.startsWith("switch.") && !h.entities[q].entity_category && !/power_state|_av_pa$/.test(`${h.entities[q].translation_key} ${q}`),
      ),
      stopButton =
        running &&
        x.prog &&
        Object.keys(h.entities).find(
          (q) =>
            q.startsWith("button.") &&
            h.entities[q].device_id === id &&
            /abort_program|_avbryt$/.test(`${h.entities[q].translation_key} ${q}`) &&
            h.states[q] &&
            h.states[q].state !== "unavailable",
        );
    const dn = (t) => {
        const d = new Date(t),
          i = Math.round((new Date(day(new Date()) + "T12:00") - new Date(day(d) + "T12:00")) / 864e5);
        return i === 0 ? msg("Today") : i === 1 ? msg("Yesterday") : d.toLocaleDateString(locale(), { weekday: "long" }).replace(/^./, (z) => z.toUpperCase());
      },
      kl = (t) => {
        const d = new Date(t);
        return `${formatTime(d.getHours(), d.getMinutes())}`;
      },
      peakValue = Math.max(0.01, ...arr(H?.days).map((y) => y[1]));
    return html`<div class="scrim" @click=${shut} @keydown=${(k) => k.key === "Escape" && !this._ask && shut()}>
      <section class="dlg appv" role="dialog" aria-modal="true" aria-label=${n} @click=${(k) => k.stopPropagation()}>
        <header>
          <span class="fi ${running || w >= 5 ? "paa" : ""}">${this.ic(x.icon ?? "mdi:power-plug")}</span
          ><span class="an"><b>${n}</b><span>${[status, phase].filter(Boolean).join(", ")}</span></span
          >${
            s
              ? html`<button
                  class="tog"
                  role="switch"
                  aria-checked=${on}
                  aria-label="${msg("{0}, power", n)}"
                  @click=${() => {
                    const run = () => this.call("homeassistant", on ? "turn_off" : "turn_on", {}, b);
                    on && c?.confirm ? this.ask(msg("Turn off {0}?", n.toLowerCase()), msg("Turn off"), run) : run();
                  }}
                >
                  ${KNOB}
                </button>`
              : nothing
          }<button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${
            running
              ? html`<section class="ag">
                  <p>
                    <strong>${remaining ? duration(remaining) : msg("In progress")}</strong
                    >${remaining && P === "run" ? html`<span>${msg("done around")} ${kl(doneAt)}</span>` : nothing}
                  </p>
                  ${progress != null ? html`<i class="prog"><u style="width:${progress}%"></u></i>` : nothing}
                </section>`
              : nothing
          }
          ${warning.map((q) => html`<p class="av">${this.ic("mdi:alert-outline")}${card(q)}</p>`)}
          ${
            F.length
              ? html`<dl>
                  ${F.map(
                    ([l, t, obs]) =>
                      html`<span class=${obs ? "obs" : ""}
                        ><dt>${l}</dt>
                        <dd>${t}</dd></span
                      >`,
                  )}
                </dl>`
              : nothing
          }
          ${
            zones.length
              ? html`<h3>${msg("Zones")}</h3>
                  ${zones.map((q) => html`<p class="al"><b>${msg("Zone")} ${q.z}</b><span>${q.t === "active" ? msg("In use") : msg("Residual heat")}</span></p>`)}`
              : nothing
          }
          ${
            H?.days && weekKwh >= 0.05
              ? html`<h3>${msg("Usage per day")}</h3>
                  <section class="ad">
                    ${H.days.map(([d, k]) => html`<span><em>${k >= 0.05 ? num(k, 1) : ""}</em><i style="height:${Math.max(3, (k / peakValue) * 72)}px"></i><small>${new Date(d + "T12:00").toLocaleDateString(locale(), { weekday: "short" }).replace(".", "")}</small></span>`)}
                  </section>`
              : nothing
          }
          ${
            x.prog
              ? html`<h3>${msg("Recent runs")}</h3>
                  ${!H ? html`<p class="ak">${msg("Loading history.")}</p>` : !H.runs?.length ? html`<p class="ak">${msg("No runs in the last week.")}</p>` : html`${H.runs.slice(0, 5).map((k) => html`<p class="al"><b>${dn(k.a)}</b><span>${msg("at")} ${kl(k.a)}${k.b ? msg(" to {0}", kl(k.b)) : ""}</span><em>${k.b ? duration(Math.max(1, Math.round((k.b - k.a) / 6e4))) : msg("In progress")}</em></p>`)}${H.runs.length > 5 ? html`<p class="ak">${H.runs.length} ${msg("runs in the last week")}</p>` : nothing}`}`
              : nothing
          }
          ${
            options.length
              ? html`<h3>${msg("Settings")}</h3>
                  ${options.map((q) => html`<p class="al"><b>${card(q)}</b><button class="tog" role="switch" aria-checked=${v(q) === "on"} aria-label=${card(q)} @click=${() => this.call("switch", v(q) === "on" ? "turn_off" : "turn_on", {}, q)}>${KNOB}</button></p>`)}`
              : nothing
          }
          ${stopButton ? html`<button class="pill" @click=${() => this.ask(msg("Stop the program on {0}?", n.toLowerCase()), msg("Stop"), () => this.call("button", "press", {}, stopButton))}>${this.ic("mdi:stop")}${msg("Stop the program")}</button>` : nothing}
          <button
            class="link"
            @click=${() => {
              shut();
              this.info(e);
            }}
          >
            ${msg("Show in Home Assistant")} ${this.ic("mdi:chevron-right")}
          </button>
        </section>
      </section>
    </div>`;
  }
  applianceTile(r, e) {
    const y = !r.auto.info[e]?.c && this.type(r, e);
    if (y) {
      const n = this._roomName(r, e),
        on = this.ok(e)?.state === "on";
      return this.tile(e, {
        icon: y.icon,
        name: n,
        text: y.text + this._linkText(e),
        cls: y.runtime ? "act" : "",
        right: y.button
          ? html`<button class="pill" aria-label="${y.button.l}, ${n}" @click=${y.button.go}>${this.ic(y.button.i)}${y.button.l}</button>`
          : y.switch && this.ok(e)
            ? html`<button
                class="tog"
                role="switch"
                aria-checked=${on}
                aria-label=${n}
                @click=${() => this.call("homeassistant", on ? "turn_off" : "turn_on", {}, e)}
              >
                ${KNOB}
              </button>`
            : nothing,
      });
    }
    const x = r.auto.info[e] ?? {},
      n = this._roomName(r, e),
      h = this._hass,
      c = x.c,
      b = c?.switch ?? (x.prog ? null : e),
      s = b && this.ok(b),
      on = s?.state === "on",
      w = c && this._w(c.power),
      p = x.prog && this.ok(x.prog),
      P = p?.state,
      running = ["run", "pause"].includes(P),
      act = P === "run" || (w ?? 0) >= 5,
      L = [],
      id = h.entities?.[e]?.device_id;
    const sib = p && id ? Object.keys(h.entities).filter((k) => h.entities[k].device_id === id && this.ok(k)) : [],
      K = (k) => sib.find((q) => h.entities[q].translation_key === k || q.endsWith("_" + k));
    let t = p
        ? (RUN_STATE[P] ?? this._hass.formatEntityState?.(p) ?? P)
        : on
          ? w == null
            ? msg("On")
            : w >= 5
              ? msg("Active|running")
              : msg("Ready")
          : msg("Off"),
      time = "",
      fill;
    if (running) {
      const u = this.st(x.remaining)?.attributes.unit_of_measurement,
        q = this.val(x.remaining),
        min = q == null ? 0 : Math.round(q * ({ h: 60, min: 1, s: 1 / 60 }[u] ?? 1)),
        f = new Date(Date.now() + min * 6e4),
        d = this.val(x.progress);
      if (d != null) fill = d;
      const raw = this.ok(K("sensor_program_phase") ?? K("programfase"))?.state,
        fa = PHASE[String(raw).toLowerCase()];
      if (fa && P === "run") t = fa;
      if (min) {
        time = min >= 60 ? msg("{0} h {1} min", Math.floor(min / 60), min % 60) : msg("{0} min", min);
        if (P === "run") L.push(msg("done around {0}", formatTime(f.getHours(), f.getMinutes())));
      }
    }
    let warning = null;
    for (const [k, k2, q] of [
      ["sensor_salt", "salt", msg("Refill salt")],
      ["sensor_rinse_aid", "glansemiddel", msg("Refill rinse aid")],
    ])
      if (/empty/.test(this.ok(K(k) ?? K(k2))?.state ?? "")) warning ??= q;
    const W = arr(c && this._wattHistory?.[c.power]),
      kwh = W.reduce((q, y) => q + y, 0) / 1000,
      overridesMap = this.val(
        sib.find((q) => /oven_current_temperature|stekeovn_temperatur|kombiovn_temperatur/.test(`${h.entities[q].translation_key} ${q}`)),
      ),
      so = sib.filter((q) => /hob_zone_power_level/.test(h.entities[q].translation_key ?? "") && !["off", "unknown", "0"].includes(this.st(q).state)).length;
    if (so) L.push(msg("{0} {1} in use", so, so === 1 ? msg("zone") : msg("zones")));
    if (!running) {
      if (this.ok(x.door)?.state === "on") L.push(msg("door is open"));
      if (w >= 5) L.push(`${num(w, 0)} W`);
      else if (kwh >= 0.05) L.push(msg("{0} kWh last 24 hours", num(kwh, 1)));
    }
    const toggle = s
      ? html`<button
          class="tog"
          role="switch"
          aria-checked=${on}
          aria-label=${n}
          @click=${() => {
            const run = () => this.call("homeassistant", on ? "turn_off" : "turn_on", {}, b);
            on && c?.confirm ? this.ask(msg("Turn off {0}?", n.toLowerCase()), msg("Turn off"), run) : run();
          }}
        >
          ${KNOB}
        </button>`
      : nothing;
    return this.tile(e, {
      vis: () => this._showAppliance(r, e),
      icon: x.icon ?? "mdi:power-plug",
      name: n,
      cls: `${act ? "hot" : ""} ${running ? "running" : ""}`,
      fill,
      text: warning ? html`<em class="refill">${warning}</em>` : [t, ...L].join(", "),
      right: html`${time ? html`<strong>${time}</strong>` : overridesMap >= 40 ? html`<strong>${num(overridesMap, 0)}°</strong>` : nothing}${toggle}`,
    });
  }
  _batteryOf(e) {
    const h = this._hass,
      id = h.entities?.[e]?.device_id;
    return (
      this.ok(e)?.attributes.battery_level ??
      this.val(
        id &&
          Object.keys(h.entities).find((x) => h.entities[x].device_id === id && x.startsWith("sensor.") && this.ok(x)?.attributes.device_class === "battery"),
      )
    );
  }
  safetyTile(r, e) {
    if (!/^(lock|cover|binary_sensor)\./.test(e)) return html`<div class="card list">${this.anyRow(e)}</div>`;
    const s = this.ok(e),
      n = this._roomName(r, e),
      d = e.split(".")[0],
      important = d !== "lock" || arr(this._c.locks).includes(e),
      sd = this.changedAt(e),
      bat = this._batteryOf(e);
    let ic = HAZARD[this.st(e)?.attributes.device_class]?.[2] ?? "mdi:help-circle-outline",
      t = msg("Unavailable"),
      bad = !s,
      ok = false,
      btn = nothing;
    const B = (l, i, go) => html`<button class="pill" aria-label="${l} ${n}" @click=${go}>${this.ic(i)}${l}</button>`;
    if (d === "lock" && s) {
      const lk = s.state === "locked";
      ic = lk ? "mdi:lock" : "mdi:lock-open-variant";
      t = LOCK[s.state] ?? s.state;
      bad = (important && !lk) || s.state === "jammed";
      ok = important && lk;
      btn = lk
        ? B(msg("Unlock"), "mdi:lock-open-variant", () =>
            this.ask(msg("Unlock {0}?", n.toLowerCase()), msg("Unlock"), () => this.call("lock", "unlock", {}, e)),
          )
        : B(msg("Lock"), "mdi:lock", () => this.call("lock", "lock", {}, e));
    } else if (d === "cover" && s) {
      const cl = s.state === "closed";
      ic = cl ? "mdi:garage-variant" : "mdi:garage-open-variant";
      t = COVER[s.state] ?? s.state;
      bad = !cl;
      ok = cl;
      btn = B(cl ? msg("Open|verb") : msg("Close"), cl ? "mdi:arrow-up" : "mdi:arrow-down", () =>
        this.ask(`${cl ? msg("Open|verb") : msg("Close|question")} ${n.toLowerCase()}?`, cl ? msg("Open|verb") : msg("Close"), () =>
          this.call("cover", cl ? "open_cover" : "close_cover", {}, e),
        ),
      );
    } else if (s) {
      const z = HAZARD[s.attributes.device_class];
      bad = s.state === "on";
      ok = !bad;
      ic = z ? z[2] : bad ? "mdi:door-open" : "mdi:door-closed";
      t = z ? z[bad ? 1 : 0] : bad ? msg("Open") : msg("Closed");
    }
    return this.tile(e, {
      icon: ic,
      name: n,
      cls: bad ? "bad" : ok ? "ok" : "",
      text: [t, sd && !HAZARD[this.st(e)?.attributes.device_class] ? msg("since {0}", sd) : null].filter(Boolean).join(", "),
      right: btn !== nothing ? btn : bat != null ? html`<small>${this.ic(battery(Number(bat)))}${num(Number(bat), 0)}${percent()}</small>` : nothing,
    });
  }
  sensorTile(r, e) {
    const x = r.auto.info[e],
      cl = (k) => this.st(k)?.attributes.device_class,
      mv = x.s.find((k) => MOVE.includes(cl(k))),
      large = ["carbon_dioxide", "temperature", "volume", "humidity", "pm25"].map((q) => x.s.find((k) => cl(k) === q && this.ok(k))).find(Boolean),
      on = mv && this.ok(mv)?.state === "on",
      h = this._hass,
      id = h.entities?.[e]?.device_id;
    const T = {
        idle: msg("Ready"),
        printing: msg("Printing"),
        stopped: msg("Stopped"),
        in_power_save: msg("Sleep mode"),
        ready: msg("Ready"),
        processing: msg("Processing"),
        tray_empty: msg("Out of paper"),
        off: msg("Off"),
      },
      ink = id
        ? Object.keys(h.entities)
            .filter((k) => h.entities[k].device_id === id && this.ok(k)?.attributes.marker_type)
            .map((k) => this.val(k))
            .filter((v) => v != null)
        : [];
    const L = x.s
      .filter((k) => k !== large)
      .map((k) => (cl(k) === "enum" && this.ok(k) ? T[this.st(k).state] : null) ?? this._text(k))
      .filter(Boolean);
    if (ink.length) L.push(msg("ink {0}%", num(Math.min(...ink), 0)));
    return this.tile(e, {
      icon: x.icon,
      name: this._roomName(r, e),
      cls: on ? "act" : "",
      right: large ? html`<strong>${this._text(large)}</strong>` : nothing,
      text: (L.length
        ? L.map((q, i) => (i && /(bevegelse|motion)$/i.test(q) ? q.toLowerCase() : q))
        : [
            large
              ? ({
                  volume: msg("Water left"),
                  temperature: msg("Temperature"),
                  humidity: msg("Humidity"),
                  carbon_dioxide: msg("CO₂"),
                  pm25: msg("Particulates"),
                }[cl(large)] ?? "")
              : msg("Unavailable"),
          ]
      ).join(", "),
    });
  }
  playerTile(r, e) {
    const s = this.st(e),
      a = s.attributes,
      n = this._roomName(r, e),
      play = s.state === "playing",
      kan = play || s.state === "paused",
      f = a.supported_features ?? 0,
      tv = a.device_class === "tv" || /tv/i.test(e),
      v = a.volume_level == null ? null : Math.round(a.volume_level * 100),
      S = (x) => () => this.call("media_player", x, {}, e);
    const volume =
      v != null && f & 4
        ? html`<label class="vol"
            >${this.ic(a.is_volume_muted ? "mdi:volume-off" : v < 35 ? "mdi:volume-low" : "mdi:volume-high")}<input
              type="range"
              min="0"
              max="100"
              .value=${live(String(v))}
              style="--w:${v}%"
              aria-label="${msg("Volume, {0}", n)}"
              @input=${(q) => q.target.style.setProperty("--w", q.target.value + "%")}
              @change=${(q) => this.call("media_player", "volume_set", { volume_level: Number(q.target.value) / 100 }, e)}
          /></label>`
        : nothing;
    if (!kan)
      return this.tile(e, {
        icon: tv ? "mdi:television" : "mdi:speaker",
        name: n,
        text: ({ off: msg("Off"), standby: msg("Off"), idle: msg("Not in use"), on: msg("On") }[s.state] ?? s.state) + this._linkText(e),
      });
    return html`<div class="fx sp">
      ${a.entity_picture ? html`<img src=${a.entity_picture} alt="" />` : html`<span class="art">${this.ic(tv ? "mdi:television" : "mdi:music")}</span>`}
      <div class="sm">
        <button class="grow" aria-label="${msg("{0}. Show details", n)}" @click=${() => this.info(e)}>
          <small>${n}</small><b>${a.media_title ?? a.source ?? (play ? msg("Playing") : msg("Pause"))}</b
          ><span>${a.media_artist ?? a.app_name ?? (play ? msg("Playing now") : msg("Paused"))}</span>
        </button>
        <div class="sk">
          ${f & 16 ? html`<button class="rnd" aria-label="${msg("Previous, {0}", n)}" @click=${S("media_previous_track")}>${this.ic("mdi:skip-previous")}</button>` : nothing}<button
            class="rnd pri"
            aria-label="${play ? msg("Pause") : msg("Play")}, ${n}"
            @click=${S("media_play_pause")}
          >
            ${this.ic(play ? "mdi:pause" : "mdi:play")}</button
          >${f & 32 ? html`<button class="rnd" aria-label="${msg("Next, {0}", n)}" @click=${S("media_next_track")}>${this.ic("mdi:skip-next")}</button>` : nothing}${volume}
        </div>
      </div>
    </div>`;
  }
  sensorRow(r, e) {
    const x = r.auto.info[e],
      v = x.s.map((k) => this._text(k)).filter(Boolean),
      mv = x.s.some((k) => k.startsWith("binary_") && this.ok(k)?.state === "on");
    return html`<div class="row">
      <button class="ri ${mv ? "act" : ""}" aria-label="${msg("{0} in Home Assistant", this.name(e))}" @click=${() => this.info(e)}>
        ${this.ic(this._ownIcon(e) ?? x.icon)}</button
      ><button class="grow" @click=${() => this.info(e)}>
        <b>${this._roomName(r, e)}</b
        ><span>${v.length ? v.map((q, i) => (i && /(bevegelse|motion)$/i.test(q) ? q.toLowerCase() : q)).join(", ") : msg("Unavailable")}</span>
      </button>
    </div>`;
  }
  player(r, e) {
    const s = this.st(e),
      a = s.attributes,
      p = s.state === "playing",
      kan = p || s.state === "paused";
    return html`<div class="row">
      <button class="ri ${p ? "act" : ""}" aria-label="${msg("{0} in Home Assistant", this.name(e))}" @click=${() => this.info(e)}>
        ${this.ic(this._ownIcon(e) ?? (a.device_class === "tv" || /tv/i.test(e) ? "mdi:television" : "mdi:speaker"))}</button
      ><button class="grow" @click=${() => this.info(e)}>
        <b>${this._roomName(r, e)}</b
        ><span
          >${kan ? [a.media_title, a.media_artist].filter(Boolean).join(", ") || (p ? msg("Playing") : msg("Pause")) : ({ off: msg("Off"), standby: msg("Off"), idle: msg("Not in use"), on: msg("On") }[s.state] ?? s.state)}${this._linkText(e)}</span
        ></button
      >${kan ? html`<button class="rnd" aria-label="${p ? msg("Pause") : msg("Play")} ${this._roomName(r, e)}" @click=${() => this.call("media_player", "media_play_pause", {}, e)}>${this.ic(p ? "mdi:pause" : "mdi:play")}</button>` : nothing}
    </div>`;
  }

  // Modes: switches and selects that automations listen to
  mode(e) {
    const s = this.ok(e);
    if (!s) return nothing;
    const d = e.split(".")[0],
      rel = this._rel[e];
    if (!rel) this._related(e);
    const au = arr(rel?.automation).filter((a) => this.st(a)),
      n = au.length,
      on = s.state === "on",
      use = !rel
        ? msg("Checking automations")
        : n
          ? msg("Used in {0} {1}", n, n === 1 ? msg("automation") : msg("automations"))
          : msg("Not used in any automations");
    const ic = html`<span class="ri ${on ? "act" : ""}"
        >${this.ic(d === "input_select" && /form-/.test(s.attributes.icon ?? "form-") ? "mdi:tune-variant" : (s.attributes.icon ?? "mdi:tune-variant"))}</span
      ><button class="grow" @click=${() => this.info(e)}>
        <b>${this.name(e)}</b><span>${d === "input_select" ? s.state : on ? msg("On") : msg("Off")}</span>
      </button>`;
    return html`<section class="card mode">
      ${
        d === "input_select"
          ? html`<div class="row">${ic}</div>
              <div class="opts" role="group" aria-label=${this.name(e)}>
                ${s.attributes.options.map((o) => html`<button aria-pressed=${o === s.state} @click=${() => this.call(d, "select_option", { option: o }, e)}>${this.ic(optIcon(o))}${o}</button>`)}
              </div>`
          : html`<div class="row">
              ${ic}<button
                class="tog"
                role="switch"
                aria-checked=${on}
                aria-label=${this.name(e)}
                @click=${() => this.ask(`${on ? msg("Turn off") : msg("Turn on")} ${this.name(e)}? ${n ? use + "." : ""}`, on ? msg("Turn off") : msg("Turn on"), () => this.call("homeassistant", on ? "turn_off" : "turn_on", {}, e))}
              >
                ${KNOB}
              </button>
            </div>`
      }
      ${
        n
          ? html`<details>
              <summary>${this.ic("mdi:robot")}${use}</summary>
              ${au.map((a) => {
                const x = this.st(a);
                return html`<button class="auto" @click=${() => this.info(a)}>
                  <span>${this.name(a)}</span><em>${x.state === "on" ? msg("Active") : x.state === "off" ? msg("Disabled") : msg("Unavailable|state")}</em>
                </button>`;
              })}
            </details>`
          : html`<p class="hint">${use}</p>`
      }
    </section>`;
  }
  async _related(e) {
    this._relQ ??= new Set();
    if (this._relQ.has(e)) return;
    this._relQ.add(e);
    let r = {};
    try {
      r = await this._hass.callWS({ type: "search/related", item_type: "entity", item_id: e });
    } catch (x) {
      console.warn("husly: could not load automations", x);
    }
    this._rel = { ...this._rel, [e]: r };
  }
  modes() {
    return [...new Set([...arr(this._c.modes), ...this._tagged(this._lb("mode"))])].filter((e) => this.ok(e));
  }

  // Picker for adding entities
  picker() {
    const p = this._pick;
    if (!p) return nothing;
    const h = this._hass,
      q = (p.q ?? "").trim().toLowerCase(),
      r = p.rooms,
      areaOf = (e) => {
        let x = h.entities[e],
          d = h.devices?.[x?.device_id];
        if (x?.area_id) return x.area_id;
        for (let i = 0; d && i < 5; i++) {
          if (d.area_id) return d.area_id;
          d = h.devices[d.parent_device_id];
        }
        return null;
      };
    const taken = new Set(
      r
        ? [
            ...arr(r.lights),
            ...arr(r.blinds),
            ...arr(r.climate),
            ...arr(r.devices),
            ...["security", "appliances", "sensors", "media", "cameras"].flatMap((k) => arr(r.auto?.[k])),
            r.temperature,
            r.humidity,
          ]
        : p.section
          ? arr(this._pref?.sections?.[p.section]?.items)
          : this._tagged(p.label),
    );
    const add = (e) =>
      p.run
        ? (p.run(e), (this._pick = p.single ? null : { ...this._pick }))
        : r
          ? this._show(e)
          : p.section
            ? this._setSection(p.section, { items: [...arr(this._pref?.sections?.[p.section]?.items), e] })
            : this._label(e, p.label, true);
    const all = (p.ids ? p.ids(q) : Object.keys(p.section ? h.states : h.entities))
      .filter(
        (e) =>
          h.states[e] &&
          !h.entities[e]?.hidden &&
          (p.ids || !taken.has(e)) &&
          (!r || arr(r.areaIds).includes(areaOf(e))) &&
          (q
            ? `${this.name(e)} ${h.states[e].attributes.friendly_name ?? ""} ${this.areaName(e) ?? ""} ${e}`.toLowerCase().includes(q)
            : p.ids || !h.entities[e]?.entity_category),
      )
      .sort((a, b) => this.name(a).localeCompare(this.name(b), locale()));
    const shut = () => (this._pick = null);
    return html`<div class="scrim top" @click=${shut} @keydown=${(k) => k.key === "Escape" && shut()}>
      <div class="dlg pick" role="dialog" aria-modal="true" aria-label="${msg("Add device")}" @click=${(e) => e.stopPropagation()}>
        <header>
          <p>${r ? msg("Add to {0}", r.name) : p.title}</p>
          <button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <label class="search"
          >${this.ic("mdi:magnify")}<input
            type="search"
            placeholder="${msg("Search by name or ID")}"
            aria-label="${msg("Search by name or ID")}"
            .value=${p.q ?? ""}
            @input=${(e) => (this._pick = { ...p, q: e.target.value })}
        /></label>
        <div class="res">
          ${p.hint && !q ? html`<p class="hint">${p.hint}</p>` : nothing}
          ${all.slice(0, 60).map(
            (e) =>
              html`<div class="row">
                <div class="grow">
                  <b>${this.name(e)}</b
                  ><span>${[this.areaName(e), p.ids && (this._isPower(e) ? `${num(this._w(e) ?? 0, 0)} W` : p.value?.(e)), e].filter(Boolean).join(", ")}</span>
                </div>
                <button class="pill" aria-label="${p.single ? msg("Choose {0}", this.name(e)) : msg("Add {0}", this.name(e))}" @click=${() => add(e)}>
                  ${p.single ? msg("Choose") : html`${this.ic("mdi:plus")}${msg("Add")}`}
                </button>
              </div>`,
          )}${all.length > 60 ? html`<p class="hint">${msg("Showing 60 of {0}. Search to find more.", all.length)}</p>` : all.length ? nothing : this.empty(q ? msg("No matches.") : p.ids ? msg("Nothing more was found.") : msg("Everything in this room is already shown."))}
        </div>
      </div>
    </div>`;
  }

  // Pages
  _night(d) {
    const a = this.st("sun.sun")?.attributes,
      m = (x) => {
        const q = new Date(x);
        return q.getHours() * 60 + q.getMinutes();
      };
    if (!a?.next_rising) return d.getHours() < 7 || d.getHours() >= 20;
    const t = m(d);
    return t < m(a.next_rising) || t >= m(a.next_setting);
  }
  wxi(c, d) {
    const w = WEATHER[c] ?? [c, "mdi:weather-cloudy"];
    const n = d && this._night(d);
    return html`<ha-icon
      class="wi ${n && c === "partlycloudy" ? "" : (w[2] ?? "")}"
      .icon=${n && c === "partlycloudy" ? "mdi:weather-night-partly-cloudy" : n && c === "sunny" ? "mdi:weather-night" : w[1]}
    ></ha-icon>`;
  }
  _hourly() {
    const t = Date.now() - 36e5;
    return arr(this._wx?.hourly)
      .map((x) => ({ ...x, d: new Date(x.datetime) }))
      .filter((x) => x.d > t);
  }
  // A short sentence about what is coming: the rest of the day, or through tomorrow in the evening
  outlook() {
    const now = new Date(),
      eve = now.getHours() >= 18,
      td = day(now),
      tm = day(now, 1),
      H = this._hourly().filter((x) => day(x.d) === td || (eve && day(x.d) === tm));
    if (!H.length) return null;
    const wet = (x) => (x.precipitation ?? 0) >= 0.1 || (x.precipitation == null && WEATHER[x.condition]?.[2] === "wet"),
      i = H.findIndex(wet),
      base = eve ? H.filter((x) => day(x.d) === tm) : H,
      T = (base.length ? base : H).map((x) => x.temperature),
      n0 = (v) => num(Math.round(v) || 0, 0);
    const span = msg("{0}° to {1}°", n0(Math.min(...T)), n0(Math.max(...T))),
      ice = H.some((x, k) => wet(x) && H.slice(Math.max(0, k - 3), k + 4).some((y) => y.temperature <= 0.5)),
      gust = Math.max(0, ...H.map((x) => x.wind_gust_speed ?? 0)) / (this._ms() ?? 3.6);
    const tags = [ice && ["mdi:snowflake-alert", msg("May be slippery")], gust >= 15 && ["mdi:weather-windy", msg("Gusts {0} m/s", num(gust, 0))]].filter(
      Boolean,
    );
    if (i < 0) return { text: msg("Dry {0}", eve ? msg("through tomorrow") : msg("for the rest of the day")), span, eve, tags };
    let j = i;
    for (let k = i; k < H.length && k - j <= 3; k++) if (wet(H[k])) j = k;
    const run = H.slice(i, j + 1).filter(wet),
      types = [
        ...new Set(run.map((x) => (WEATHER[x.condition]?.[2] === "wet" ? WEATHER[x.condition][0] : x.temperature <= 0 ? msg("Snow") : msg("Precipitation")))),
      ]
        .filter((x, _, l) => x !== msg("Rain") || !l.includes(msg("Heavy rain")))
        .slice(0, 2),
      what = types.length > 1 ? msg("{0} and {1}", types[0], types[1].toLowerCase()) : types[0],
      mm = run.reduce((q, x) => q + (x.precipitation ?? 0), 0);
    const at = (d, plus = 0) => {
      const q = new Date(+d + plus * 36e5);
      return msg("{0}{1}", formatHour(q.getHours()), eve && day(d) === tm ? msg(" tomorrow") : "");
    };
    const text =
      i === 0
        ? j >= H.length - 1
          ? `${what} ${eve ? msg("through tomorrow") : msg("for the rest of the day")}`
          : msg("{0} until around {1}", what, at(H[j].d, 1))
        : msg("{0} from around {1}", what, at(H[i].d));
    return { text, span, eve, tags, mm };
  }
  _ms() {
    const u = this.st(this.wxE)?.attributes.wind_speed_unit;
    return { "km/h": 3.6, "m/s": 1, mph: 2.237, kn: 1.944 }[u];
  }
  // One line: temperature now and what is coming. The rest is on the weather page.
  wx() {
    const e = this.wxE,
      s = this.ok(e);
    if (!s) return nothing;
    const t = this._outTemp(),
      o = this.outlook(),
      c = (WEATHER[s.state] ?? [s.state])[0],
      txt = o ? o.text.replace(msg("around "), "").replace(/fra (kl\. \d\d) i morgen/, "i morgen $1") : c,
      tag = o?.tags ?? [],
      v = t == null ? "" : `${num(Math.round(t) || 0, 0)}°`;
    return html`<button
      class="wl"
      aria-label="${msg("Weather: {0}", [v, c.toLowerCase(), o?.text, ...tag.map((x) => x[1])].filter(Boolean).join(", "))}"
      @click=${() => this._go("weather")}
    >
      ${this.wxi(s.state, new Date())}${v ? html`<b>${v}</b>` : nothing}<span>${txt}</span>${tag.map(([i]) => html`<ha-icon class="wtag" .icon=${i}></ha-icon>`)}${this.ic("mdi:chevron-right")}
    </button>`;
  }
  // Robot vacuum. Everything comes from the entities on the same device, so nothing is needed in the configuration.
  vacs() {
    return this.byDomain("vacuum", undefined, this._c.vacuum);
  }
  vac(e) {
    const h = this._hass,
      id = h.entities?.[e]?.device_id,
      all = id ? Object.keys(h.entities).filter((x) => h.entities[x].device_id === id && h.states[x]) : [];
    const f = (d, k) =>
        all.find((x) => x.startsWith(d + ".") && h.entities[x].translation_key === k) ?? all.find((x) => x.startsWith(d + ".") && x.endsWith("_" + k)),
      er = this.ok(f("sensor", "vacuum_error"))?.state;
    const bat = all.find((x) => x.startsWith("sensor.") && h.states[x].attributes.device_class === "battery"),
      s = this.st(e);
    return {
      f,
      bat: this.val(bat) ?? s.attributes.battery_level,
      rooms: this.ok(f("sensor", "current_room"))?.state,
      error:
        er && !["none", "unknown", "dock"].includes(er)
          ? (VACUUM_ERROR[er] ?? this._hass.formatEntityState?.(this.st(f("sensor", "vacuum_error"))) ?? er)
          : undefined,
      map: all.find((x) => x.startsWith("image.")),
    };
  }
  vacTxt(e, V) {
    const s = this.st(e).state;
    return [
      s === "error" && V.error ? V.error : s === "docked" && V.bat < 100 ? msg("Charging") : (VACUUM[s] ?? s),
      s === "cleaning" && V.rooms,
      V.bat != null && `${num(V.bat, 0)}${percent()}`,
    ]
      .filter(Boolean)
      .join(", ");
  }
  _vacAll(e) {
    this.ask(msg("Start {0} in the whole house?", this.name(e)), msg("Start"), () => this.call("vacuum", "start", {}, e));
  }
  vacBtns(e, big) {
    const s = this.st(e).state,
      n = this.name(e),
      B = (l, i, svc, pri) =>
        big
          ? html`<button class="pill ${pri ? "pri" : ""}" @click=${() => this.call("vacuum", svc, {}, e)}>${this.ic(i)}${l}</button>`
          : html`<button class="rnd ${pri ? "pri" : ""}" aria-label="${l}, ${n}" @click=${() => this.call("vacuum", svc, {}, e)}>${this.ic(i)}</button>`;
    const home = B(msg("To dock"), "mdi:home-import-outline", "return_to_base");
    if (s === "cleaning") return html`${B(msg("Pause"), "mdi:pause", "pause", 1)}${home}`;
    if (s === "paused") return html`${B(msg("Resume"), "mdi:play", "start", 1)}${home}`;
    if (s === "returning") return B(msg("Stop"), "mdi:stop", "stop");
    return html`<button class="pill ${big ? "pri" : ""}" @click=${() => this._vacAll(e)}>
        ${this.ic("mdi:play")}${big ? msg("Whole house") : msg("Start")}</button
      >${s === "docked" ? nothing : home}`;
  }
  robots(from) {
    const l = this.vacs();
    return l.length
      ? html`${this.head(msg("Vacuum"))}
          <div class="card list">${l.map((e) => this.robotRow(e, from))}</div>`
      : nothing;
  }
  robotRow(e, from) {
    const V = this.vac(e),
      s = this.st(e).state;
    return html`<div class="row ${s === "error" ? "isopen" : ""}">
      <button class="ri ${s === "cleaning" ? "act" : ""}" aria-label="${msg("{0} in Home Assistant", this.name(e))}" @click=${() => this.info(e)}>
        ${this.ic(this._ownIcon(e) ?? (s === "error" ? "mdi:robot-vacuum-alert" : "mdi:robot-vacuum"))}</button
      ><button
        class="grow"
        aria-label="${msg("Open {0}", this.name(e))}"
        @click=${() => {
          this._go(`robot/${e.split(".")[1]}`);
          this._from = from;
        }}
      >
        <b>${this.name(e)}</b><span>${this.vacTxt(e, V)}</span></button
      >${this.vacBtns(e)}
    </div>`;
  }
  // The rooms live in the robot, not in a sensor, and are loaded when the page opens
  async _loadVac(e) {
    if (this._vm?.[e] || this._hass.entities?.[e]?.platform !== "roborock") return;
    this._vm = { ...this._vm, [e]: { rooms: [] } };
    await null;
    try {
      const x = await this._hass.callWS({ type: "call_service", domain: "roborock", service: "get_maps", target: { entity_id: e }, return_response: true });
      this._vm = {
        ...this._vm,
        [e]: {
          rooms: arr(x.response?.[e]?.maps).map((m) => ({
            name: m.name,
            rooms: Object.entries(m.rooms ?? {}).map(([id, n]) => ({ id: Number(id), name: n })),
          })),
        },
      };
    } catch (x) {
      console.warn("husly: could not load rooms from the vacuum", x);
      this._vm = { ...this._vm, [e]: { error: true, rooms: [] } };
    }
    this.requestUpdate();
  }
  // The map has a lot of empty space around it, which is cropped away
  _crop(url) {
    if (!url || this._mapUrl === url) return;
    this._mapUrl = url;
    const im = new Image();
    im.onload = () => {
      try {
        const k = Math.min(1, 460 / im.width),
          c = document.createElement("canvas");
        c.width = Math.round(im.width * k);
        c.height = Math.round(im.height * k);
        const g = c.getContext("2d", { willReadFrequently: true });
        g.drawImage(im, 0, 0, c.width, c.height);
        const d = g.getImageData(0, 0, c.width, c.height).data;
        let x0 = c.width,
          y0 = c.height,
          x1 = 0,
          y1 = 0;
        for (let y = 0; y < c.height; y++)
          for (let x = 0; x < c.width; x++)
            if (d[(y * c.width + x) * 4 + 3] > 20) {
              if (x < x0) x0 = x;
              if (x > x1) x1 = x;
              if (y < y0) y0 = y;
              if (y > y1) y1 = y;
            }
        if (x1 <= x0) return void (this._mapInfo = { src: url });
        const o = document.createElement("canvas"),
          w = (x1 - x0 + 1) / k,
          h = (y1 - y0 + 1) / k;
        o.width = Math.round(w);
        o.height = Math.round(h);
        o.getContext("2d").drawImage(im, x0 / k, y0 / k, w, h, 0, 0, o.width, o.height);
        this._mapInfo = { src: o.toDataURL() };
      } catch {
        this._mapInfo = { src: url };
      }
      this.requestUpdate();
    };
    im.src = url;
  }
  pRobot() {
    const L = this.vacs(),
      e = L.find((x) => x.split(".")[1] === this._sub) ?? L[0],
      back = (n, t) =>
        html`<header class="rh">
          <button
            class="rnd"
            aria-label="${msg("Back")}"
            @click=${() => {
              const f = this._from;
              this._from = null;
              this._go(f ?? "home");
            }}
          >
            ${this.ic("mdi:chevron-left")}
          </button>
          <div class="grow">
            <h1>${n}</h1>
            ${t ? html`<div class="sum"><span>${t}</span></div>` : nothing}
          </div>
          ${e ? html`<button class="tb" @click=${() => this.call("vacuum", "locate", {}, e)}>${this.ic("mdi:map-marker-radius-outline")}${msg("Locate")}</button>` : nothing}${this.corner(false)}
        </header>`;
    if (!e) return html`${back(msg("Vacuum"))}${this.empty(msg("The vacuum is unavailable."))}`;
    this._loadVac(e);
    const V = this.vac(e),
      s = this.st(e),
      a = s.attributes,
      map = this._vm?.[e],
      selected = this.ok(V.f("select", "selected_map"))?.state,
      R = (map?.rooms.find((m) => m.name === selected) ?? map?.rooms[0])?.rooms ?? [],
      sel = (this._vsel ?? []).filter((i) => R.some((x) => x.id === i)),
      g2 = this._vrep === 2,
      n = this.name(e),
      busy = ["cleaning", "returning"].includes(s.state);
    const url = this.st(V.map)?.attributes.entity_picture;
    this._crop(url);
    const start = () =>
      this.ask(
        msg(
          "Vacuum {0}{1}?",
          sel
            .map((i) => R.find((x) => x.id === i).name.toLowerCase())
            .join(", ")
            .replace(/, ([^,]*)$/, msg(" and $1")),
          g2 ? msg(" twice") : "",
        ),
        msg("Start"),
        () => {
          this.call("vacuum", "send_command", { command: "app_segment_clean", params: [{ segments: sel, repeat: g2 ? 2 : 1 }] }, e);
          this._vsel = [];
        },
      );
    const options = (t, ent, o, cur, run) =>
      html`<div class="vset">
        <span>${t}</span>
        <div class="opts" role="group" aria-label=${t}>
          ${o.map((x) => html`<button aria-pressed=${x === cur} @click=${() => run(x)}>${SUCTION[x] ?? x}</button>`)}
        </div>
      </div>`;
    const mop = this.ok(V.f("binary_sensor", "mop_attached"))?.state === "on",
      mi = V.f("select", "mop_intensity"),
      speed = ["quiet", "gentle", "balanced", "turbo", "max"],
      fl = arr(a.fan_speed_list),
      F = [...speed.filter((x) => fl.includes(x)), ...fl.filter((x) => !speed.includes(x) && x !== "off")];
    const sek = (k) => {
        const x = V.f("sensor", k),
          v = this.val(x),
          u = this.st(x)?.attributes.unit_of_measurement;
        return v == null ? null : v * ({ s: 1, min: 60, h: 3600, d: 86400 }[u] ?? 1);
      },
      end = this.ok(V.f("sensor", "last_clean_end"))?.state,
      areal = this.val(V.f("sensor", "cleaning_area")),
      time = sek("cleaning_time");
    const progress = [
      [msg("Filter"), "filter_time_left", 150, msg("Replace soon")],
      [msg("Main brush"), "main_brush_time_left", 300, msg("Replace soon")],
      [msg("Side brush"), "side_brush_time_left", 200, msg("Replace soon")],
      [msg("Sensors"), "sensor_time_left", 30, msg("Clean soon")],
    ]
      .map(([l, k, max, t]) => ({ l, h: sek(k) == null ? null : sek(k) / 3600, max, t }))
      .filter((x) => x.h != null);
    const when = end && new Date(end),
      dn = when ? Math.round((new Date(day(new Date()) + "T12:00") - new Date(day(when) + "T12:00")) / 864e5) : 0;
    return html`${back(n, this.vacTxt(e, V))}
      <div class="narrow mas">
        <section class="u">
          ${
            s.state === "error"
              ? html`<div class="card list">
                  <div class="row isopen">
                    <span class="ri">${this.ic("mdi:robot-vacuum-alert")}</span>
                    <div class="grow"><b>${V.error ?? msg("Needs help")}</b></div>
                  </div>
                </div>`
              : nothing
          }
          <div class="vb">${this.vacBtns(e, true)}</div>
          ${this._mapInfo && url ? html`<button class="card vkart" aria-label="${msg("Map of {0}, open full size", selected ?? msg("the house"))}" @click=${() => this.info(V.map)}><img src=${this._mapInfo.src} alt="" /></button>` : nothing}
        </section>
        ${
          R.length
            ? html`<section class="u">
                ${this.head(msg("Choose rooms"), sel.length ? html`<button class="tb" @click=${() => (this._vsel = [])}>${msg("Clear")}</button>` : nothing, "mdi:floor-plan")}
                <div class="card vr">
                  <div class="opts vrom" role="group" aria-label="${msg("Rooms")}">
                    ${R.map((x) => html`<button aria-pressed=${sel.includes(x.id)} @click=${() => (this._vsel = sel.includes(x.id) ? sel.filter((i) => i !== x.id) : [...sel, x.id])}>${x.name}</button>`)}
                  </div>
                  <div class="vgo">
                    <button class="tb" aria-pressed=${g2} @click=${() => (this._vrep = g2 ? 1 : 2)}>${this.ic("mdi:repeat")}${msg("Twice")}</button
                    ><button class="pill pri" ?disabled=${!sel.length || busy} @click=${start}>
                      ${this.ic("mdi:play")}${busy ? msg("Busy") : sel.length ? msg("Start in {0} rooms", sel.length) : msg("Choose rooms first")}
                    </button>
                  </div>
                </div>
              </section>`
            : map?.error
              ? html`<p class="hint">${msg("Could not load the rooms from")} ${n}.</p>`
              : nothing
        }
        ${
          F.length || (mop && mi)
            ? html`<section class="u">
                ${this.head(msg("Settings"), undefined, "mdi:tune-variant")}
                <div class="card vr">
                  ${F.length ? options(msg("Suction"), e, F, a.fan_speed, (x) => this.call("vacuum", "set_fan_speed", { fan_speed: x }, e)) : nothing}${
                    mop && this.ok(mi)
                      ? options(
                          msg("Mop water"),
                          mi,
                          arr(this.st(mi).attributes.options).filter((x) => x !== "custom_water_flow"),
                          this.st(mi).state,
                          (x) => this.call("select", "select_option", { option: x }, mi),
                        )
                      : nothing
                  }
                </div>
              </section>`
            : nothing
        }
        ${
          when
            ? html`<section class="u">
                ${this.head(msg("Last run"), undefined, "mdi:history")}
                <div class="card list">
                  <div class="row">
                    <div class="grow">
                      <b
                        >${dn === 0 ? msg("Today") : dn === 1 ? msg("Yesterday") : when.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" }).replace(/^./, (c) => c.toUpperCase())}
                        ${msg("at")} ${formatTime(when.getHours(), when.getMinutes())}</b
                      ><span>${[time && msg("{0} min", num(time / 60, 0)), areal && `${num(areal, 0)} m²`].filter(Boolean).join(", ")}</span>
                    </div>
                  </div>
                </div>
              </section>`
            : nothing
        }
        ${
          progress.length
            ? html`<section class="u">
                ${this.head(msg("Maintenance"), undefined, "mdi:wrench-clock")}
                <div class="card list">
                  ${progress.map((x) => {
                    const p = Math.max(0, Math.min(100, (x.h / x.max) * 100)),
                      l = x.h <= 0;
                    return html`<div class="row use ${l || p < 10 ? "warn" : "good"}" style="--w:${p}%">
                      <div class="grow"><b>${x.l}</b><i class="meter"></i></div>
                      <span class="tag">${l ? x.t : msg("{0} hours left", num(x.h, 0))}</span>
                    </div>`;
                  })}
                </div>
              </section>`
            : nothing
        }
      </div>`;
  }
  pWeather() {
    const e = this.wxE,
      s = this.ok(e),
      back = html`<header class="rh">
        <button class="rnd" aria-label="${msg("Back")}" @click=${() => this._go("home")}>${this.ic("mdi:chevron-left")}</button>
        <div class="grow"><h1>${msg("Weather")}</h1></div>
        ${this.corner(false)}
      </header>`;
    if (!s) return html`${back}${this.empty(msg("No weather service found in Home Assistant."))}`;
    const a = s.attributes,
      t = this._outTemp(),
      o = this.outlook(),
      H = this._hourly().slice(0, 24),
      D = arr(this._wx?.daily).map((x) => ({ ...x, d: new Date(x.datetime) })),
      ms = this._ms(),
      sun = this.st("sun.sun")?.attributes,
      hm = (x) => {
        const d = new Date(x);
        return `${formatTime(d.getHours(), d.getMinutes())}`;
      },
      n0 = (v) => num(Math.round(v) || 0, 0);
    const lo = Math.min(...D.map((x) => x.templow ?? x.temperature)),
      hi = Math.max(...D.map((x) => x.temperature)),
      q = Math.max(hi - lo, 1),
      mm = (v) => (v >= 0.1 ? num(v, 1) : "");
    const F = [
      ["mdi:weather-windy", a.wind_speed != null && ms && `${num(a.wind_speed / ms, 0)} m/s`, msg("Wind")],
      ["mdi:water-percent", a.humidity != null && `${num(a.humidity, 0)}${percent()}`, msg("Humidity|short")],
      ["mdi:weather-sunset-up", sun?.next_rising && hm(sun.next_rising), msg("Sunrise")],
      ["mdi:weather-sunset-down", sun?.next_setting && hm(sun.next_setting), msg("Sunset")],
    ].filter((x) => x[1]);
    const card = html`<div class="card wxn">
        ${this.wxi(s.state, new Date())}
        <div class="grow"><strong>${n0(t ?? a.temperature)}°</strong><span>${(WEATHER[s.state] ?? [s.state])[0]}</span></div>
        ${
          o
            ? html`<p>${o.text}, ${o.eve && !o.text.includes(msg("tomorrow ").trim()) ? msg("tomorrow ") : ""}${o.span}.</p>
                ${o.tags.length ? html`<div class="wt">${o.tags.map(([i, x]) => html`<em>${this.ic(i)}${x}</em>`)}</div>` : nothing}`
            : nothing
        }
        <div class="wf">${F.map(([i, v, n]) => html`<div>${this.ic(i)}<b>${v}</b><span>${n}</span></div>`)}</div>
      </div>`,
      source = html`${!H.length && !D.length ? this.empty(msg("Waiting for the forecast.")) : nothing}
        <p class="src">
          ${msg("The numbers below the hours are precipitation in mm.")}${/met\.no/i.test(a.attribution ?? "") ? msg(" Forecast from MET Norway.") : a.attribution ? ` ${a.attribution}` : ""}
        </p>`,
      dag = (x) => {
        const k = day(x.d);
        return k === day(new Date()) ? msg("Today") : k === day(new Date(), 1) ? msg("Tomorrow") : x.d.toLocaleDateString(locale(), { weekday: "long" });
      };
    if (this._size === "l")
      return html`${back}
        <div class="wxl ${H.length > 1 ? "" : "solo"}">${card}${H.length > 1 ? this.wxGraf(H, mm, n0) : nothing}</div>
        ${
          D.length
            ? html`${this.head(msg("Coming days"), undefined, "mdi:calendar-week")}
                <div class="wdl">
                  ${D.map(
                    (x) =>
                      html`<div class="card">
                        <b>${dag(x)}</b>${this.wxi(x.condition)}<span class="tt"
                          ><strong>${n0(x.temperature)}°</strong><i>${n0(x.templow ?? x.temperature)}°</i></span
                        ><em>${x.precipitation >= 0.1 ? html`${this.ic("mdi:water")}${num(x.precipitation, 1)} mm` : msg("Dry|surface")}</em>
                      </div>`,
                  )}
                </div>`
            : nothing
        }${source}`;
    return html`${back}${card}
    ${
      H.length
        ? html`${this.head(msg("Next 24 hours"), undefined, "mdi:clock-outline")}
            <div class="card wh" tabindex="0" role="group" aria-label="${msg("Hour by hour")}">
              ${H.map((x, i) => html`<div><span>${i && x.d.getHours() === 0 ? x.d.toLocaleDateString(locale(), { weekday: "short" }).replace(".", "") : tickHour(x.d.getHours())}</span>${this.wxi(x.condition, x.d)}<b>${n0(x.temperature)}°</b><em>${mm(x.precipitation)}</em></div>`)}
            </div>`
        : nothing
    }
    ${
      D.length
        ? html`${this.head(msg("Coming days"), undefined, "mdi:calendar-week")}
            <div class="card list wd">
              ${D.map((x) => {
                const l = x.templow ?? x.temperature,
                  k = day(x.d);
                return html`<div class="row">
                  <b
                    >${k === day(new Date()) ? msg("Today") : k === day(new Date(), 1) ? msg("Tomorrow") : x.d.toLocaleDateString(locale(), { weekday: "long" })}</b
                  >${this.wxi(x.condition)}<em>${x.precipitation >= 0.1 ? `${num(x.precipitation, 1)} mm` : ""}</em><span>${n0(l)}°</span
                  ><i><u style="left:${((l - lo) / q) * 100}%;right:${((hi - x.temperature) / q) * 100}%"></u></i><b class="hi">${n0(x.temperature)}°</b>
                </div>`;
              })}
            </div>`
        : nothing
    }
    ${source}`;
  }
  // Outdoor and Christmas lights are often on for a reason when it is dark, so "Turn off indoors" leaves them alone.
  // Edit on Lights shows which ones, and each light can be changed there.
  _inside(l) {
    const u = arr(this._c.light_exceptions ?? ["Outdoors", "Outside", "Garden", "Utendørs", "Ute", "Hage", "Christmas", "Jul"]),
      low = (x) =>
        String(x ?? "")
          .trim()
          .toLowerCase(),
      names = u.map(low),
      keep = new Set(u.filter((x) => String(x).startsWith("light.")));
    for (const x of [...arr(this._base.rooms), ...this._c.rooms]) if (names.includes(low(x.name))) for (const e of arr(x.lights)) keep.add(e);
    for (const e of this._tagged(this._lb("christmas"))) keep.add(e);
    if (!this._c.light_exceptions || names.some((n) => ["jul", "christmas"].includes(n)))
      for (const e of Object.keys(this._hass.states)) if (/^light\.(jul|christmas|xmas)/.test(e)) keep.add(e);
    for (const e of [...keep]) for (const m of arr(this.st(e)?.attributes.entity_id)) keep.add(m);
    const own = this._pref?.indoor ?? {};
    for (const [e, on] of Object.entries(own)) keep[on ? "delete" : "add"](e);
    return l.filter(
      (e) => own[e] ?? (!keep.has(e) && !names.includes(low(this.areaName(e))) && !arr(this.st(e)?.attributes.entity_id).some((m) => keep.has(m))),
    );
  }
  offBtn(cls, icon) {
    const l = this._inside(this.on(this.lights()));
    return l.length
      ? html`<button
          class=${cls || "pill"}
          @click=${() => this.ask(msg("Turn off {0} lights? Lights left out under Edit on Lights, such as outdoor lights, stay on.", l.length), msg("Turn off"), () => this.call("light", "turn_off", {}, l))}
        >
          ${this.ic(icon)}${msg("Turn off indoors")}
        </button>`
      : nothing;
  }
  // Temperature curve and precipitation hour by hour
  wxGraf(H, mm, n0) {
    const T = H.map((x) => x.temperature),
      lo = Math.min(...T),
      q = Math.max(Math.max(...T) - lo, 3),
      y = (v) => 88 - ((v - lo) / q) * 58,
      N = H.length,
      X = (i) => ((i + 0.5) / N) * 100,
      top = Math.max(2, ...H.map((x) => x.precipitation ?? 0)),
      P = H.map((x, i) => `${X(i).toFixed(2)},${y(x.temperature).toFixed(1)}`);
    return html`<div class="card wg" role="group" aria-label="${msg("Next 24 hours, hour by hour")}" style="--n:${N}">
      <h2>${this.ic("mdi:clock-outline")}${msg("Next 24 hours")}</h2>
      <div class="wr">
        ${H.map((x, i) => html`<div><span>${i && x.d.getHours() === 0 ? x.d.toLocaleDateString(locale(), { weekday: "short" }).replace(".", "") : tickHour(x.d.getHours())}</span>${this.wxi(x.condition, x.d)}</div>`)}
      </div>
      <div class="wp">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="${X(0)},100 ${P.join(" ")} ${X(N - 1)},100" />
          <polyline points=${P.join(" ")} /></svg
        >${H.map((x, i) => html`<b style="left:${X(i)}%;top:${y(x.temperature)}%">${n0(x.temperature)}°</b>`)}
      </div>
      <div class="wr regn">
        ${H.map((x) => html`<div><i style="height:${((x.precipitation ?? 0) / top) * 100}%"></i><em>${mm(x.precipitation)}</em></div>`)}
      </div>
    </div>`;
  }
  // Profile picture with a menu. The sidebar and notifications open with the same events Home Assistant uses.
  _fire(t) {
    this.dispatchEvent(new CustomEvent(t, { bubbles: true, composed: true, detail: {} }));
  }
  _nav(path) {
    history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }
  // Finds the dashboard the card is in, to open the raw configuration without the header
  get _lovelace() {
    for (let n = this; n; n = n.assignedSlot ?? n.parentNode ?? n.host) if (n !== this && n.lovelace?.enableFullEditMode) return n.lovelace;
    return null;
  }
  _editYaml() {
    const l = this._lovelace;
    if (l?.mode === "storage") l.enableFullEditMode();
    else if (l) this._toast(msg("This dashboard is edited in its YAML file"));
    else this._nav(`${location.pathname}?edit=1&disable_km`);
  }
  _subNt() {
    const C = this._hass?.connection;
    if (!this.isConnected || !C?.subscribeMessage || this._ntSub) return;
    const S = (this._ntSub = {});
    let N = {};
    S.p = C.subscribeMessage(
      (m) => {
        if (m.type === "current") N = { ...m.notifications };
        else if (m.type === "removed") {
          N = { ...N };
          for (const k in m.notifications) delete N[k];
        } else N = { ...N, ...m.notifications };
        this._nt = Object.keys(N).length;
      },
      { type: "persistent_notification/subscribe" },
    );
    S.p.catch((e) => console.warn("husly: could not subscribe to notifications", e));
  }
  _closeMenu(focus) {
    this._menu = false;
    if (focus) this.renderRoot.querySelector(".ava")?.focus();
  }
  async _openMenu() {
    this._menu = true;
    await this.updateComplete;
    this.renderRoot.querySelector(".menu button")?.focus({ preventScroll: true });
  }
  avatar() {
    const u = this._hass.user,
      S = this._hass.states,
      pe = Object.keys(S).find((e) => e.startsWith("person.") && u?.id && S[e].attributes.user_id === u.id),
      pic = pe && S[pe].attributes.entity_picture,
      n = this._nt ?? 0;
    const ini = String(u?.name ?? "?")
        .trim()
        .split(/\s+/)
        .map((x) => x[0])
        .filter((_, i, l) => i === 0 || i === l.length - 1)
        .join("")
        .toUpperCase(),
      img =
        pic && this._picErr !== pic
          ? html`<img
              src=${pic}
              alt=""
              @error=${() => {
                this._picErr = pic;
                this.requestUpdate();
              }}
            />`
          : html`<span>${ini}</span>`;
    const H = this._hiddenList(),
      hidden = H.rooms.length + H.devices.length;
    const updates = this.admin ? Object.keys(S).filter((e) => e.startsWith("update.") && S[e].state === "on").length : 0;
    // Editing the page has its own button next to the picture
    const M = [
      [
        "Home Assistant",
        [
          ["mdi:bell-outline", msg("Notifications"), () => this._fire("hass-show-notifications"), n],
          (this.admin || !this._lovelace?.config?.kiosk_mode?.non_admin_settings?.kiosk) && ["mdi:menu", msg("Sidebar"), () => this._fire("hass-toggle-menu")],
          this.admin && ["mdi:cog-outline", msg("Settings"), () => this._nav("/config")],
          updates && ["mdi:update", msg("Updates"), () => this._nav("/config/updates"), updates, "quiet"],
        ],
      ],
      [msg("Shortcuts"), this._shortcuts().map((x) => x.url && [x.icon, x.name, () => this._openLink(x.url), this._isExternal(x.url) && "↗", "quiet"])],
      [
        "Husly",
        [
          hidden &&
            this._canEdit && [
              "mdi:eye-off-outline",
              msg("Hidden"),
              () => {
                this._msg = null;
                this._hiddenOpen = true;
              },
              hidden,
              "quiet",
            ],
          this.admin && ["mdi:link-variant", msg("Change shortcuts"), () => this._editShortcuts()],
          this.admin && ["mdi:code-braces", msg("Edit YAML"), () => this._editYaml()],
        ],
      ],
    ]
      .map(([t, l]) => [t, l.filter(Boolean)])
      .filter(([, l]) => l.length);
    const key = (e) => {
      const b = [...this.renderRoot.querySelectorAll(".menu button")],
        i = b.indexOf(this.renderRoot.activeElement);
      if (e.key === "Escape") this._closeMenu(true);
      else if (e.key === "Tab") this._closeMenu();
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        b[(i + (e.key === "ArrowDown" ? 1 : b.length - 1)) % b.length].focus();
      }
    };
    return html`<div class="avw">
      <button
        class="ava"
        aria-haspopup="menu"
        aria-expanded=${!!this._menu}
        aria-label="${msg("{0}, menu{1}", u?.name ?? msg("Profile"), n ? `, ${n} ${n === 1 ? msg("notification") : msg("notifications")}` : "")}"
        @click=${() => (this._menu ? this._closeMenu() : this._openMenu())}
      >
        ${img}</button
      >${n ? html`<i class="bdg" aria-hidden="true">${n > 9 ? "9+" : n}</i>` : nothing}
      ${
        this._menu
          ? html`<div class="away" @click=${() => this._closeMenu()}></div>
              <div class="menu" role="menu" aria-label="${msg("Profile menu")}" @keydown=${key}>
                <button
                  class="who"
                  role="menuitem"
                  aria-label="${msg("Profile settings")}"
                  @click=${() => {
                    this._closeMenu();
                    this._nav("/profile");
                  }}
                >
                  <i class="pic">${img}</i><span><b>${u?.name ?? msg("Profile")}</b><small>${msg("Profile settings")}</small></span
                  >${this.ic("mdi:chevron-right")}
                </button>
                ${M.map(
                  ([title, items]) =>
                    html`<div role="group" aria-label=${title}>
                      ${items.map(
                        ([i, t, f, c, cls]) =>
                          html`<button
                            role="menuitem"
                            @click=${() => {
                              this._closeMenu();
                              f();
                            }}
                          >
                            ${this.ic(i)}<span>${t}</span>${c ? html`<em class=${cls ?? ""}>${c}</em>` : nothing}
                          </button>`,
                      )}
                    </div>`,
                )}
              </div>`
          : nothing
      }
    </div>`;
  }
  pHome() {
    const d = new Date(),
      h = d.getHours();
    const hi = h < 5 ? msg("Good night") : h < 10 ? msg("Good morning") : h < 18 ? msg("Hello") : msg("Good evening");
    if (this._edit)
      return html`<header>
          <h1>${msg("Home")}</h1>
          ${this.corner()}
        </header>
        ${this.homeBody()}`;
    return html`<header>
        <div>
          <h1>${hi}${this._hass.user?.name ? ` ${this._hass.user.name.trim().split(/\s+/)[0]}` : ""}</h1>
          <p>
            ${d.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" })}${this.wxE || this._outTemp() == null ? "" : msg(", {0}° outside", num(this._outTemp(), 0))}
          </p>
        </div>
        ${this._size === "l" && !this._homeOff().includes("alerts") ? this.alerts() : nothing}${this.corner()}
      </header>
      ${this._size === "l" && !this._homeOff().includes("now") ? this.topCards() : nothing} ${this.homeBody()}`;
  }
  // The sections on Home in the chosen order. On a large screen the side column is to the right of the rooms.
  homeSections() {
    const S = [
      ["now", msg("Weather, energy, mail and waste"), () => this.today()],
      ["alerts", msg("Alerts"), () => this.alerts()],
      ["quick", msg("Mode and quick actions"), () => this.quick()],
      ["rom", msg("Rooms"), () => this.rooms()],
      ["locks", msg("Alarm and locks"), () => this.locksSection(), 1],
      ["media", msg("Now playing"), () => this.media(), 1],
      ["cameras", msg("Cameras"), () => this.cameras(), 1],
      ["energy", msg("Power now"), () => this.power(true), 1],
      this.ok(this._c.main_climate) && ["heat_pump", msg("Heat pump"), () => this.dial(this._c.main_climate), 1],
      ...this._ownSections("home").map((x) => [x.id, x.name || msg("Section"), () => this.ownSection(x), 0, 1]),
      this.vacs().length && ["robot", msg("Vacuum"), () => this.robots(), 1],
    ].filter(Boolean);
    // Sections added after the order was saved get their default position
    const o = [...arr(this._pref?.lister?.home)],
      ids = S.map((x) => x[0]);
    if (o.length)
      ids.forEach((k, i) => {
        if (!o.includes(k))
          o.splice(
            o.indexOf(
              ids
                .slice(0, i)
                .reverse()
                .find((q) => o.includes(q)),
            ) + 1,
            0,
            k,
          );
      });
    return o.length ? S.sort((x, y) => o.indexOf(x[0]) - o.indexOf(y[0])) : S;
  }
  // The heat pump and the vacuum have their own places in Climate and More, and are off on Home until turned on in Edit
  _homeOff() {
    return this._pref?.lister?.["home-off"] ?? ["heat_pump", "robot"];
  }
  // Alarm on Home: status and the modes the alarm supports
  alarmCard(e) {
    const s = this.ok(e);
    if (!s) return nothing;
    const a = s.attributes,
      f = a.supported_features ?? 0,
      n = this.name(e),
      av = s.state === "disarmed",
      ut = s.state === "triggered",
      M = [
        ["disarmed", msg("Off"), "mdi:shield-off-outline", "alarm_disarm", msg("Disarm the alarm?"), 0],
        ["armed_home", msg("Home|alarm"), "mdi:shield-home", "alarm_arm_home", msg("Arm home?"), 1],
        ["armed_away", msg("Away"), "mdi:shield-lock", "alarm_arm_away", msg("Arm the whole house?"), 2],
        ["armed_night", msg("Night"), "mdi:shield-moon", "alarm_arm_night", msg("Arm for the night?"), 4],
      ].filter((x) => !x[5] || f & x[5]),
      needsCode = (m) => a.code_format && (m === "disarmed" || a.code_arm_required !== false);
    return html`<section class="card hp">
      <div class="row ${ut ? "isopen" : ""}">
        <button class="ri ${!av && !ut ? "safe" : ""}" aria-label="${msg("{0} in Home Assistant", this.name(e))}" @click=${() => this.info(e)}>
          ${this.ic(this._ownIcon(e) ?? (ut ? "mdi:alarm-light" : av ? "mdi:shield-off-outline" : "mdi:shield-check"))}</button
        ><button class="grow" @click=${() => this.info(e)}>
          <b>${n}</b><span>${ALARM[s.state] ?? s.state}${a.changed_by ? `, ${String(a.changed_by).split(" ")[0]}` : ""}</span>
        </button>
      </div>
      <div class="hpm" role="group" aria-label=${n}>
        ${M.map(([k, l, i, svc, q]) => html`<button aria-pressed=${s.state === k} @click=${() => s.state !== k && (needsCode(k) ? this.info(e) : this.ask(q, k === "disarmed" ? msg("Turn off") : msg("Turn on"), () => this.call("alarm_control_panel", svc, {}, e)))}>${this.ic(i)}${l}</button>`)}
      </div>
    </section>`;
  }
  // Alarm, locks and garage door: each its own group, in the order chosen in Edit
  _securityGroups(own = false) {
    const c = this._c,
      G = [
        ["alarm", msg("Alarm"), "mdi:shield-home-outline", arr(c.alarm)],
        ["locks", msg("Locks"), "mdi:lock-outline", [...arr(c.locks), ...this._guards()]],
        ["garage", arr(c.garage_door).length > 1 ? msg("Garage doors and gates") : msg("Garage door"), "mdi:garage-variant", arr(c.garage_door)],
      ]
        .map(([k, n, i, l]) => [
          k,
          n,
          i,
          this._ord(
            "security",
            l.filter((e) => this.ok(e)),
          ),
        ])
        .filter((g) => g[3].length || (g[0] === "locks" && this._edit));
    return own ? this._withOwnGroups("security-groups", "security/status", G) : this._ord("security-groups", G, (g) => g[0]);
  }
  arrows(n, i, len, go) {
    return html`<div class="seg">
      <button aria-label="${msg("Move {0} up", n)}" ?disabled=${i === 0} @click=${() => go(-1)}>${this.ic("mdi:chevron-up")}</button
      ><button aria-label="${msg("Move {0} down", n)}" ?disabled=${i === len - 1} @click=${() => go(1)}>${this.ic("mdi:chevron-down")}</button>
    </div>`;
  }
  // Groups with a heading each: the arrows move the group, and the list sorts what is in it
  groupEdit(key, G, list = (k) => k, extra, after = () => nothing) {
    return G.map(([k, n, i, l, own], x) => {
      const arrows =
        G.length > 1
          ? this.arrows(n, x, G.length, (d) =>
              this._saveList(
                key,
                this._move(
                  G.map((g) => g[0]),
                  x,
                  d,
                ),
              ),
            )
          : undefined;
      return own ? this.ownBlock(own, arrows) : html`${this.head(n, arrows, i)}${this.sortEnt(list(k), l, undefined, extra)}${after(k)}`;
    });
  }
  securityEdit() {
    return this.groupEdit(
      "security-groups",
      this._securityGroups(true),
      () => "security",
      (e) =>
        this._isGuard(e)
          ? html`<button
              class="rnd"
              aria-label="${msg("Remove {0}", this.name(e))}"
              @click=${() =>
                this._saveList(
                  "security-own",
                  arr(this._pref?.lister?.["security-own"]).filter((x) => x !== e),
                )}
            >
              ${this.ic("mdi:close")}
            </button>`
          : nothing,
      (k) =>
        k === "locks" ? html`<button class="pill add wide" @click=${() => this._addGuard()}>${this.ic("mdi:plus")}${msg("Add device")}</button>` : nothing,
    );
  }
  locksSection() {
    const al = arr(this._c.alarm).some((e) => this.ok(e)),
      l = [...arr(this._c.locks), ...this._guards(), ...arr(this._c.garage_door)].filter((e) => this.ok(e));
    return al || l.length
      ? html`${this.head(al ? (l.length ? msg("Alarm and locks") : msg("Alarm")) : msg("Locks and garage"), undefined, al ? "mdi:shield-home-outline" : "mdi:lock-outline")}
          <div class="stack">
            ${this._securityGroups()
              .reduce((q, [k, , , x]) => {
                // Locks and garage door share a card when they are next to each other
                if (k !== "alarm" && q.at(-1)?.[0] === "rows") q.at(-1)[1].push(...x);
                else q.push([k === "alarm" ? "alarm" : "rows", [...x]]);
                return q;
              }, [])
              .map(([k, x]) => (k === "alarm" ? x.map((e) => this.alarmCard(e)) : html`<div class="card list">${x.map((e) => this.safetyRow({}, e))}</div>`))}
          </div>`
      : nothing;
  }
  // Everything hidden in Edit or with a label, with a way back
  // A section that starts closed
  fold(title, icon, body, cls) {
    return html`<section class="u">
      <details class="card fold ${cls ?? ""}">
        <summary>
          ${this.ic(icon)}
          <h2>${title}</h2>
        </summary>
        <div class="list">${body}</div>
      </details>
    </section>`;
  }
  // One switch for each device, for something Husly has suggested
  choices(title, icon, hint, l, on, pref) {
    return this.fold(
      title,
      icon,
      html`<p class="hint">${hint}</p>
        ${l.map((e) => {
          const v = on(e),
            room = this.areaName(e);
          return html`<div class="row">
            <div class="grow"><b>${this.name(e)}</b>${room ? html`<span>${room}</span>` : nothing}</div>
            <button
              class="tog"
              role="switch"
              aria-checked=${v}
              aria-label="${title}: ${[this.name(e), room].filter(Boolean).join(", ")}"
              @click=${() => this._setPref({ [pref]: { ...this._pref?.[pref], [e]: !v } })}
            >
              ${KNOB}
            </button>
          </div>`;
        })}`,
    );
  }
  _show(e, on = true) {
    const H = this._pref?.hidden ?? {};
    this._setPref({ shown: { ...this._pref?.shown, [e]: on }, ...(on && H[e] ? { hidden: { ...H, [e]: false } } : {}) });
    this._toast(on ? msg("{0} was added", this.name(e)) : msg("{0} was removed", this.name(e)), undefined, () => this._show(e, !on));
  }
  // Everything in the room that Husly has left out, by device. Nothing is left out without being listed here.
  notShown(r) {
    const h = this._hass,
      ids = new Set(arr(r.areaIds)),
      names = new Set([...ids].map((a) => h.areas?.[a]?.name)),
      on = new Set([r.temperature, r.humidity, r.lux, this._c.main_climate]);
    for (const k of ["lights", "blinds", "climate", "devices"]) arr(r[k]).forEach((e) => on.add(e));
    for (const k of ["security", "appliances", "sensors", "media", "cameras"]) arr(r.auto?.[k]).forEach((e) => on.add(e));
    for (const i of Object.values(r.auto?.info ?? {})) arr(i.s).forEach((e) => on.add(e));
    for (const [p, v] of Object.entries(this._pref?.belongs ?? {})) if (v && on.has(v.to)) on.add(p);
    const G = new Map();
    for (const e of Object.keys(h.states)) {
      const x = h.entities?.[e];
      if (
        !x ||
        x.hidden ||
        x.entity_category ||
        on.has(e) ||
        this._pref?.hidden?.[e] ||
        hit(e, this._c.hide) ||
        /^(scene|automation|script|event|update)\./.test(e)
      )
        continue;
      const a = this.areaName(e);
      if (!a || !names.has(a)) continue;
      const d = h.devices?.[x.device_id],
        k = d?.name_by_user || d?.name || msg("Without a device");
      (G.get(k) ?? G.set(k, []).get(k)).push(e);
    }
    const n = [...G.values()].reduce((q, l) => q + l.length, 0);
    if (!n) return nothing;
    return this.fold(
      msg("Not shown ({0})", n),
      "mdi:playlist-remove",
      html`<p class="hint">
          ${msg("Husly shows the main thing about each device. The rest is here, and can be shown in the room. Settings and diagnostics are found with Add device.")}
        </p>
        ${[...G]
          .sort((p, q) => p[0].localeCompare(q[0], locale()))
          .map(
            ([k, l]) =>
              html`<details class="sub">
                <summary>${k} (${l.length})</summary>
                ${l.sort((p, q) => this.name(p).localeCompare(this.name(q), locale())).map((e) => this._omittedRow(e, this._stateText(e)))}
              </details>`,
          )}`,
    );
  }
  _stateText(e) {
    const s = this.st(e);
    if (DEAD.includes(s.state)) return msg("Unavailable");
    return this._hass.formatEntityState?.(s) ?? `${s.state} ${s.attributes.unit_of_measurement ?? ""}`.trim();
  }
  _omittedRow(e, sub) {
    return html`<div class="row">
      <div class="grow"><b>${this.name(e)}</b><span>${sub}</span></div>
      <button class="pill" aria-label="${msg("Show")} ${this.name(e)}" @click=${() => this._show(e)}>${this.ic("mdi:eye-outline")}${msg("Show")}</button>
    </div>`;
  }
  doorsNotShown() {
    const l = arr(this._omittedDoors).filter(([e]) => this.st(e) && !this._pref?.hidden?.[e]);
    return l.length
      ? this.fold(
          msg("Not shown ({0})", l.length),
          "mdi:playlist-remove",
          html`<p class="hint">${msg("Sensors that look like doors or windows, but that Husly has left out.")}</p>
            ${l.map(([e, why]) => this._omittedRow(e, why === "device" ? msg("Does not belong to a device") : msg("Shown with the appliance")))}`,
        )
      : nothing;
  }
  // Sources that Husly has found, each with a way to choose another one
  _sources() {
    const H = this._hass,
      sensor = (f) => (e) => e.startsWith("sensor.") && f(H.states[e].attributes, H.states[e].state);
    return [
      ["weather", msg("Weather|card"), this.wxE, (e) => e.startsWith("weather.")],
      [
        "outdoor_temperature",
        msg("Outdoor temperature"),
        this._c.outdoor_temperature,
        (e) => e.startsWith("weather.") || sensor((a) => a.device_class === "temperature")(e),
        0,
        this._outTemp(),
      ],
      ["electricity_price", msg("Electricity price"), this._c.electricity_price, sensor((a) => Array.isArray(a.raw_today)), 1],
      ["power", msg("Whole house, power"), this._c.power, (e) => this._isPower(e)],
      ["main_climate", msg("Main heating"), this._c.main_climate, (e) => e.startsWith("climate.")],
      ["mail", msg("Mail delivery"), this._c.mail, sensor((a, s) => /\b20\d\d-\d\d-\d\d\b/.test(JSON.stringify([s, a]))), 1],
    ];
  }
  _pickSource(k) {
    const [, title, now, ok, format] = this._sources().find((x) => x[0] === k);
    this._pick = {
      title,
      ids: (q) =>
        Object.keys(this._hass.states).filter(
          (e) => e !== now && (ok(e) || (q && !format && k !== "weather" && k !== "main_climate" && e.startsWith("sensor."))),
        ),
      single: true,
      value: (e) => {
        const s = this.st(e),
          t = k === "outdoor_temperature" && (e.startsWith("weather.") ? s.attributes.temperature : this.val(e));
        return typeof t === "number" ? `${num(t)}°` : null;
      },
      hint: format ? msg("Only sensors in a format Husly can read are listed.") : undefined,
      run: (e) => this._setPref({ sources: { ...this._pref?.sources, [k]: e } }),
    };
  }
  // The version of Home Assistant is at least this one. Unknown versions count as new.
  _since(year, month) {
    const [y, m] = String(this._hass.config?.version ?? "")
      .split(".")
      .map(Number);
    return !y || y > year || (y === year && m >= month);
  }
  // The pages in the sidebar of Home Assistant. Their names follow the language of Husly, also when Home Assistant uses another one.
  _panels() {
    const own = {
      calendar: msg("Calendar"),
      climate: msg("Climate"),
      energy: msg("Energy"),
      history: msg("History"),
      home: msg("Overview"),
      light: msg("Lights"),
      logbook: msg("Activity"),
      maintenance: msg("Maintenance"),
      map: msg("Map"),
      marketplace: "Marketplace",
      "media-browser": msg("Media"),
      security: msg("Security"),
      todo: msg("To-do lists"),
    };
    return Object.values(this._hass.panels ?? {})
      .filter((x) => x.title && !["config", "profile"].includes(x.url_path) && !location.pathname.startsWith(`/${x.url_path}/`))
      .map((x) => ({
        id: x.url_path,
        url: "/" + x.url_path,
        name: (!isLang("en") && own[x.url_path]) || this._hass.localize?.(`panel.${x.title}`) || own[x.url_path] || x.title,
        icon: x.icon || "mdi:view-dashboard-outline",
        kind: ["lovelace", "home", "energy", "light", "climate", "security", "maintenance"].includes(x.component_name)
          ? "dashboards"
          : ["app", "custom", "hassio", "iframe", "marketplace"].includes(x.component_name)
            ? "apps"
            : "pages",
      }))
      .sort((a, b) => a.name.localeCompare(b.name, locale()));
  }
  // Everything that can be a shortcut, in groups. Home Assistant does not tell the card which pages its settings have,
  // so they are listed here. The id is what is stored, and stays the same when Home Assistant moves a page.
  _linkGroups() {
    const P = this._panels(),
      has = (c) => arr(this._hass.config?.components).includes(c),
      tools = this._since(2026, 8) ? "config/tools" : this._since(2026, 2) ? "config/developer-tools" : "developer-tools",
      of = (l) => l.filter(Boolean).map(([id, name, icon, path]) => ({ id, name, icon, url: "/" + (path ?? id) }));
    return [
      [msg("Dashboards"), "mdi:view-dashboard-outline", P.filter((x) => x.kind === "dashboards")],
      [msg("Apps and integrations"), "mdi:puzzle-outline", P.filter((x) => x.kind === "apps")],
      [msg("Other pages in the sidebar"), "mdi:dock-left", P.filter((x) => x.kind === "pages")],
      ...(this.admin
        ? [
            [
              msg("Devices and automations"),
              "mdi:devices",
              of([
                ["config/devices", msg("Devices"), "mdi:devices"],
                ["config/entities", msg("Entities"), "mdi:shape"],
                ["config/helpers", msg("Helpers"), "mdi:tools"],
                ["config/integrations", msg("Integrations"), "mdi:puzzle"],
                ["config/automation", msg("Automations"), "mdi:robot"],
                ["config/scene", msg("Scenes"), "mdi:palette"],
                ["config/script", msg("Scripts"), "mdi:script-text"],
                ["config/blueprint", msg("Blueprints"), "mdi:palette-swatch"],
                ["config/areas", msg("Areas"), "mdi:sofa"],
                ["config/labels", msg("Labels"), "mdi:label"],
              ]),
            ],
            [
              msg("System"),
              "mdi:cog-outline",
              of([
                ["config/logs", msg("Logs"), "mdi:text-box-outline"],
                ["config/repairs", msg("Repairs"), "mdi:screwdriver"],
                ["config/updates", msg("Updates"), "mdi:update"],
                ["config/backup", msg("Backups"), "mdi:backup-restore"],
                has("hassio") && ["config/apps", msg("Apps"), "mdi:puzzle", this._since(2026, 2) ? undefined : "hassio/dashboard"],
                ["config/lovelace/dashboards", msg("Dashboards"), "mdi:view-dashboard"],
                ["config/person", msg("People"), "mdi:account"],
                ["config/network", msg("Network"), "mdi:network"],
                ["config/storage", msg("Storage"), "mdi:database"],
                ["config/hardware", msg("Hardware"), "mdi:memory"],
                ["config/system", msg("System"), "mdi:cog"],
                ["config/info", msg("About"), "mdi:information-outline"],
              ]),
            ],
            [
              msg("Developer tools"),
              "mdi:hammer",
              of([
                ["config/tools", msg("Developer tools"), "mdi:hammer", tools],
                ["config/tools/yaml", "YAML", "mdi:code-braces", tools + "/yaml"],
                ["config/tools/state", msg("States"), "mdi:format-list-bulleted", tools + "/state"],
                ["config/tools/action", msg("Actions"), "mdi:play-circle-outline", tools + "/action"],
                ["config/tools/template", msg("Templates"), "mdi:code-tags", tools + "/template"],
                ["config/tools/event", msg("Events"), "mdi:broadcast", tools + "/event"],
                ["config/tools/statistics", msg("Statistics"), "mdi:chart-line", tools + "/statistics"],
              ]),
            ],
            [
              msg("Connections"),
              "mdi:access-point-network",
              of([
                has("bluetooth") && ["config/bluetooth", "Bluetooth", "mdi:bluetooth"],
                has("matter") && ["config/matter", "Matter", "mdi:hexagon-multiple-outline"],
                has("mqtt") && ["config/mqtt", "MQTT", "mdi:transit-connection-variant"],
                has("thread") && ["config/thread", "Thread", "mdi:access-point-network"],
                has("zha") && ["config/zha", "Zigbee", "mdi:zigbee"],
                has("zwave_js") && ["config/zwave_js", "Z-Wave", "mdi:z-wave"],
              ]),
            ],
          ]
        : []),
    ].filter((x) => x[2].length);
  }
  // The chosen shortcuts in order. A stored shortcut is the id of a page, or {id, name, icon, url} for one you have made.
  // Without a url the page does not exist, or this user has no access to it.
  _shortcuts() {
    const all = new Map(this._linkGroups().flatMap(([, , l]) => l.map((x) => [x.id, x])));
    return arr(this._pref?.shortcuts).map((x) => {
      if (!isMap(x)) return all.get(x) ?? { id: x, name: x, icon: "mdi:link-off" };
      const first = x.url.split(/[/?#]/)[1],
        open = this._isExternal(x.url) || first === "profile" || (first === "config" ? this.admin : !this._hass.panels || first in this._hass.panels);
      return { ...x, icon: x.icon || (this._isExternal(x.url) ? "mdi:open-in-new" : "mdi:link-variant"), url: open ? x.url : undefined, own: x };
    });
  }
  _isExternal(url) {
    return !url.startsWith("/");
  }
  _openLink(url) {
    if (this._isExternal(url)) window.open(url, "_blank", "noopener");
    else this._nav(url);
  }
  // Makes an address complete, or returns null when it is not a page that can be opened
  _address(text) {
    const t = text.trim();
    if (!t || /\s/.test(t)) return null;
    try {
      if (t.startsWith("/")) {
        const u = new URL(t, location.origin);
        return u.origin === location.origin ? u.pathname + u.search + u.hash : null;
      }
      // "nas:8080" is a host with a port, and "mailto:me" is not a page
      if (/^[a-z][a-z\d+.-]*:(?!\d)/i.test(t) && !/^https?:\/\//i.test(t)) return null;
      const host = t.split(/[/:?#]/)[0],
        local = !host.includes(".") || /^[\d.]+$/.test(host) || /\.(local|lan|home|internal)$/i.test(host);
      return new URL(/^https?:/i.test(t) ? t : `${local ? "http" : "https"}://${t}`).href;
    } catch {
      return null;
    }
  }
  async _editShortcuts() {
    this._go("more/admin");
    await this.updateComplete;
    const d = this.renderRoot.querySelector("details.shortcuts");
    if (!d) return;
    d.open = true;
    d.scrollIntoView({ block: "start" });
    d.querySelector("summary").focus({ preventScroll: true });
  }
  shortcutsList() {
    const G = this._linkGroups(),
      raw = arr(this._pref?.shortcuts),
      idOf = (x) => (isMap(x) ? x.id : x),
      on = raw.map(idOf),
      save = (l) => this._setPref({ shortcuts: l }),
      names = G.flatMap((g) => g[2].map((x) => x.name)),
      chosen = this._shortcuts().map((x) => ({
        id: x.id,
        name: x.name,
        sub: x.own ? x.own.url : x.url ? G.find((g) => g[2].some((y) => y.id === x.id))[0] : msg("Does not exist in Home Assistant"),
        edit: x.own && (() => (this._linkEdit = { ...x.own })),
      }));
    return this.fold(
      msg("Shortcuts in the menu"),
      "mdi:link-variant",
      html`<p class="hint">${msg("Choose what is shown in the menu under your picture. Each user only sees the pages they have access to.")}</p>
        ${
          chosen.length
            ? this.sorter(
                "shortcuts",
                chosen,
                (ids) => save(ids.map((i) => raw[on.indexOf(i)])),
                (id) =>
                  html`<button
                    class="rnd"
                    aria-label="${msg("Remove {0}", chosen.find((x) => x.id === id).name)}"
                    @click=${() => {
                      save(raw.filter((x) => idOf(x) !== id));
                      this._toast(msg("The shortcut was removed"), undefined, () => save(raw));
                    }}
                  >
                    ${this.ic("mdi:close")}
                  </button>`,
              )
            : nothing
        }
        <button class="pill add wide" @click=${() => (this._linkEdit = { fresh: true, name: "", icon: "", url: "" })}>
          ${this.ic("mdi:plus")}${msg("Add your own shortcut")}
        </button>
        ${G.map(([title, icon, l]) => {
          const n = l.filter((x) => on.includes(x.id)).length;
          return html`<details class="sub links">
            <summary>${this.ic(icon)}<span>${title}</span><em>${n ? msg("{0} of {1}", n, l.length) : l.length}</em></summary>
            ${l.map(
              (x) =>
                html`<div class="row">
                  <span class="ri">${this.ic(x.icon)}</span>
                  <div class="grow"><b>${x.name}</b>${names.filter((y) => y === x.name).length > 1 ? html`<span>${x.url}</span>` : nothing}</div>
                  <button
                    class="tog"
                    role="switch"
                    aria-checked=${on.includes(x.id)}
                    aria-label=${x.name}
                    @click=${() => save(on.includes(x.id) ? raw.filter((q) => idOf(q) !== x.id) : [...raw, x.id])}
                  >
                    ${KNOB}
                  </button>
                </div>`,
            )}
          </details>`;
        })}`,
      "shortcuts",
    );
  }
  // A shortcut to any page, in Home Assistant or elsewhere
  linkDialog() {
    const o = this._linkEdit;
    if (!o) return nothing;
    const shut = () => (this._linkEdit = null),
      set = (v) => (this._linkEdit = { ...this._linkEdit, ...v }),
      url = this._address(o.url),
      ready = !!o.name.trim() && !!url,
      save = () => {
        if (!ready) return;
        const x = { id: o.id ?? "own-" + Date.now().toString(36), name: o.name.trim(), icon: (this._linkEdit.icon ?? "").trim(), url },
          l = arr(this._pref?.shortcuts);
        this._setPref({ shortcuts: o.fresh ? [...l, x] : l.map((y) => (y?.id === x.id ? x : y)) });
        shut();
      },
      title = o.fresh ? msg("New shortcut") : msg("Change shortcut"),
      field = (label, k, more) =>
        html`<label class="fe"
          ><span>${label}</span
          ><input
            type="text"
            autocomplete="off"
            enterkeyhint="done"
            autocapitalize=${k === "url" ? "off" : "sentences"}
            inputmode=${k === "url" ? "url" : "text"}
            placeholder=${more}
            .value=${o[k]}
            @input=${(e) => set({ [k]: e.target.value })}
            @keydown=${(e) => e.key === "Enter" && save()}
        /></label>`;
    return html`<div class="scrim top" @click=${shut} @keydown=${(k) => k.key === "Escape" && shut()}>
      <section class="sheet appv" role="dialog" aria-modal="true" aria-label=${title} @click=${(k) => k.stopPropagation()}>
        <header>
          <span class="an"><b>${title}</b></span
          ><button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <section class="ar">
          ${field(msg("Name"), "name", msg("For example Router"))} ${field(msg("Address"), "url", "/config/devices")}
          <p class="ak">
            ${
              o.url.trim() && !url
                ? msg("This address can not be opened. Use a web address, or a page in Home Assistant that starts with /.")
                : url && url !== o.url.trim()
                  ? msg("Opens {0}", url)
                  : msg("A web address, or a page in Home Assistant that starts with /. Web addresses open in a new tab.")
            }
          </p>
          ${this.iconField(o.icon, url && this._isExternal(url) ? "mdi:open-in-new" : "mdi:link-variant", (v) => set({ icon: v }))}
          <span class="kn2"
            ><button class="pill" @click=${shut}>${msg("Cancel")}</button
            ><button class="pill pri" ?disabled=${!ready} @click=${save}>${msg("Save")}</button></span
          >
        </section>
      </section>
    </div>`;
  }
  sourcesList() {
    const S = this._pref?.sources ?? {};
    return this.fold(
      msg("Sources"),
      "mdi:transit-connection-variant",
      html`<p class="hint">${msg("What Husly has found, or what you have chosen. Everything else is changed with the pencil on each page.")}</p>
        ${this._sources().map(
          ([k, n, e, , , now]) =>
            html`<div class="row">
              <div class="grow">
                <b>${n}</b
                ><span>${e ? (this.st(e) ? this.name(e) : e) : now != null ? msg("From the weather service, {0}°", num(now, 0)) : msg("Not found")}</span>
              </div>
              ${S[k] ? html`<button class="rnd" aria-label="${msg("Find automatically")}: ${n}" @click=${() => this._setPref({ sources: { ...S, [k]: "" } })}>${this.ic("mdi:restore")}</button>` : nothing}
              <button class="pill" aria-label="${e ? msg("Change") : msg("Choose")} ${n}" @click=${() => this._pickSource(k)}>
                ${e ? msg("Change") : msg("Choose")}
              </button>
            </div>`,
        )}`,
    );
  }
  _hiddenRow(e) {
    const n = this.name(e),
      at = this._shownAt(e),
      where = at.map((p) => this._placeName(p, e)).join(", "),
      all = this._places(e);
    return html`<div class="row">
      <div class="grow"><b>${n}</b><span>${at.length ? msg("Only shown on {0}", where) : (this.areaName(e) ?? e)}</span></div>
      <button
        class="pill"
        aria-label="${at.length ? msg("Change") : msg("Show")} ${n}"
        @click=${() => (all.length > 1 ? (this._placesFor = e) : this._hide(e, false))}
      >
        ${this.ic(at.length ? "mdi:tune-variant" : "mdi:eye-outline")}${at.length ? msg("Change") : msg("Show")}
      </button>
    </div>`;
  }
  placesDialog() {
    const e = this._placesFor;
    if (!e) return nothing;
    const at = this._shownAt(e),
      all = this._places(e),
      n = this.name(e),
      shut = () => (this._placesFor = null),
      every = at.length === all.length;
    return html`<div class="scrim" @click=${shut} @keydown=${(ev) => ev.key === "Escape" && shut()}>
      <section class="sheet appv avis" role="dialog" aria-modal="true" aria-label="${msg("Where {0} is shown", n)}" @click=${(ev) => ev.stopPropagation()}>
        <header>
          <span class="an"><b>${n}</b><span>${msg("Choose where it is shown")}</span></span
          ><button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <div class="avl">
          <div class="list">
            ${all.map((p) => {
              const on = at.includes(p),
                t = this._placeName(p, e);
              return html`<div class="row">
                <div class="grow"><b>${t}</b>${p === "room" ? html`<span>${msg("The room page")}</span>` : nothing}</div>
                <button
                  class="tog"
                  role="switch"
                  aria-checked=${on}
                  aria-label="${msg("Show {0} on {1}", n, t)}"
                  @click=${() => this._setShownAt(e, on ? at.filter((x) => x !== p) : [...at, p])}
                >
                  ${KNOB}
                </button>
              </div>`;
            })}
          </div>
        </div>
        <span class="kn2"
          ><button class="pill" @click=${() => this._setShownAt(e, every ? [] : all)}>
            ${this.ic(every ? "mdi:eye-off-outline" : "mdi:eye-outline")}${every ? msg("Hide everywhere") : msg("Show everywhere")}</button
          ><button class="pill pri" @click=${shut}>${msg("Done")}</button></span
        >
      </section>
    </div>`;
  }
  hiddenDialog() {
    if (!this._hiddenOpen) return nothing;
    const { rooms, devices } = this._hiddenList(),
      shut = () => (this._hiddenOpen = false),
      show = (label, run) => html`<button class="pill" aria-label="${msg("Show")} ${label}" @click=${run}>${this.ic("mdi:eye-outline")}${msg("Show")}</button>`;
    return html`<div class="scrim" @click=${shut} @keydown=${(e) => e.key === "Escape" && shut()}>
      <div class="dlg pick" role="dialog" aria-modal="true" aria-label="${msg("Hidden")}" @click=${(e) => e.stopPropagation()}>
        <header>
          <p>${msg("Hidden")}</p>
          <button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <div class="res">
          ${rooms.map(
            (r) =>
              html`<div class="row">
                <div class="grow"><b>${r}</b><span>${msg("Room")}</span></div>
                ${show(r, () => this._hideRoom(r, false))}
              </div>`,
          )}
          ${devices.map((e) => this._hiddenRow(e))} ${rooms.length + devices.length ? nothing : html`<p class="hint">${msg("Nothing is hidden.")}</p>`}
        </div>
      </div>
    </div>`;
  }
  // Which alerts to show on Home, by type and for each device
  _alertKinds() {
    const c = this._c,
      sorted = (l) => [...l].sort((a, b) => `${this.areaName(a) ?? ""} ${this.short(a)}`.localeCompare(`${this.areaName(b) ?? ""} ${this.short(b)}`, locale()));
    return [
      ["locks", msg("Unlocked locks"), sorted([...arr(c.locks), ...this._guards()])],
      ["doors", msg("Open doors and windows"), sorted([...new Set([...this.doors(), ...arr(c.garage_door)])])],
      ["lights", msg("Lights that are on"), sorted(this.lights())],
      ["blinds", msg("Open blinds and screens"), sorted(this.covers())],
      ["batteries", msg("Low battery"), sorted(this.batteries())],
      ["vacuum", msg("Vacuum"), this.vacs()],
      ["armed", msg("Armed alarm"), arr(c.alarm)],
      ["triggered", msg("Alarm triggered"), arr(c.alarm), 1],
      ["hazards", msg("Smoke, water and gas"), sorted(this.dangers()), 1],
    ].filter((x) => x[2].length);
  }
  _alertSwitch(key, n, important) {
    const off = this._alertOff(key),
      run = () => {
        // The garage door used to have a type of its own
        if (off && arr(this._c.garage_door).includes(key) && this._pref?.alertsOff?.garage)
          this._setPref({ alertsOff: { ...this._pref.alertsOff, garage: false, [key]: false } });
        else this._setAlert(key, !off);
      };
    return html`<button
      class="tog"
      role="switch"
      aria-checked=${!off}
      aria-label="${msg("Show alert: {0}", n)}"
      @click=${() => (!off && important ? this.ask(msg("Turn off alerts for {0}? Husly will no longer warn you on Home.", n), msg("Turn off"), run) : run())}
    >
      ${KNOB}
    </button>`;
  }
  _alertDevices(l, important) {
    return l.map((e) => {
      const name = this.short(e),
        a = this.areaName(e);
      return html`<div class="row deep">
        <div class="grow"><b>${name}</b>${a ? html`<span>${a}</span>` : nothing}</div>
        ${this._alertSwitch(e, [name, a].filter(Boolean).join(", "), important)}
      </div>`;
    });
  }
  // Pressing an alert: the devices it is about, with their controls, and which ones it should include
  alertDialog() {
    const k = this._alertView;
    if (!k) return nothing;
    const kind = this._alertKinds().find((x) => x[0] === k),
      l = this._active(k),
      shut = () => ((this._alertView = null), (this._alertPick = false)),
      // One press for all of them. Awnings and screens are left alone, as with "Open all"
      some = k === "blinds" ? l.filter((e) => !this._outdoor(e)) : k === "locks" ? l.filter((e) => e.startsWith("lock.")) : l,
      all = {
        locks: ["mdi:lock", msg("Lock all"), "lock", "lock"],
        lights: ["mdi:lightbulb-off-outline", msg("Turn off all"), "light", "turn_off"],
        blinds: ["mdi:chevron-double-down", msg("Close all blinds"), "cover", "close_cover"],
      }[k],
      go = {
        locks: "security/status",
        doors: "security/doors",
        lights: "lights",
        blinds: "climate/shades",
        batteries: "more/batteries",
        hazards: "security/detectors",
      }[k];
    if (!kind) return nothing;
    return html`<div class="scrim" @click=${shut} @keydown=${(e) => e.key === "Escape" && shut()}>
      <section class="sheet appv avis" role="dialog" aria-modal="true" aria-label=${kind[1]} @click=${(e) => e.stopPropagation()}>
        <header>
          <span class="an"><b>${this._alertPick ? msg("Included in the alert") : kind[1]}</b></span
          ><button class="rnd" aria-label="${msg("Close")}" @click=${shut}>${this.ic("mdi:close")}</button>
        </header>
        <div class="avl">
          ${
            this._alertPick
              ? html`<div class="list">${this._alertDevices(kind[2], kind[3])}</div>`
              : !l.length
                ? html`<p class="ak">${msg("None right now.")}</p>`
                : k === "lights"
                  ? html`<div class="lights">
                      ${repeat(
                        l,
                        (e) => e,
                        (e) => this.light(e, true),
                      )}
                    </div>`
                  : html`<div class="list">
                      ${repeat(
                        l,
                        (e) => e,
                        (e) => this.anyRow(e),
                      )}
                    </div>`
          }
        </div>
        ${
          all && some.length > 1 && !this._alertPick
            ? html`<span class="kn2 alle"
                ><button class="pill pri" @click=${() => this.call(all[2], all[3], {}, some)}>${this.ic(all[0])}${all[1]}</button></span
              >`
            : nothing
        }
        <span class="kn2"
          >${this._canEdit ? html`<button class="pill" @click=${() => (this._alertPick = !this._alertPick)}>${this.ic(this._alertPick ? "mdi:arrow-left" : "mdi:tune-variant")}${this._alertPick ? msg("Back") : msg("Choose devices")}</button>` : nothing}<button
            class="pill"
            @click=${() => {
              shut();
              if (k === "lights") this._filter = "on";
              this._go(go);
            }}
          >
            ${msg("Show all")}${this.ic("mdi:chevron-right")}
          </button></span
        >
      </section>
    </div>`;
  }
  alertsEdit() {
    return html`${this.head(msg("Alerts"), undefined, "mdi:bell-ring-outline")}
      <div class="card list alst">
        ${this._alertKinds().map(([k, n, l, important]) => {
          const off = this._alertOff(k),
            open = this._alertOpen === k && !off,
            many = l.length > 1,
            on = l.filter((e) => !this._alertOff(e)).length,
            sub = off ? msg("Not shown") : many && on < l.length ? msg("{0} of {1} devices", on, l.length) : many ? msg("All {0} devices", l.length) : "";
          return html`<div class="row">
              ${
                many && !off
                  ? html`<button class="grow" aria-expanded=${open} @click=${() => (this._alertOpen = open ? null : k)}>
                      <b>${n}${this._turn(open)}</b><span>${sub}</span>
                    </button>`
                  : html`<div class="grow"><b>${n}</b>${sub ? html`<span>${sub}</span>` : nothing}</div>`
              }
              ${this._alertSwitch(k, n, important)}
            </div>
            ${open ? this._alertDevices(l, important) : nothing}`;
        })}
      </div>
      <p class="hint">${msg("Press a type to choose device by device.")}</p>`;
  }
  _alertOff(k) {
    const o = this._pref?.alertsOff;
    return !!(o?.[k] || (k && arr(this._c.garage_door).includes(k) && o?.garage));
  }
  // The devices behind each alert on Home right now
  _active(k) {
    const c = this._c,
      off = (x) => this._alertOff(x);
    if (off(k)) return [];
    const l = {
      locks: () => [...arr(c.locks), ...this._guards()].filter((e) => this._isOpen(e)),
      doors: () => [
        ...this.openings().filter((e) => !arr(c.garage_door).includes(e)),
        ...arr(c.garage_door).filter((e) => this.ok(e) && !["closed", "off"].includes(this.st(e).state)),
      ],
      lights: () => this.on(this.lights()),
      blinds: () => this.covers().filter((e) => this.ok(e)?.state === "open"),
      batteries: () => this.lowBatteries(),
      hazards: () => this.dangers().filter((e) => this.ok(e)?.state === "on"),
    }[k]();
    return l.filter((e) => !off(e));
  }
  _setAlert(k, off) {
    this._setPref({ alertsOff: { ...this._pref?.alertsOff, [k]: off } });
  }
  homeBody() {
    const A = this.homeSections(),
      av = this._homeOff(),
      S = A.filter((x) => !av.includes(x[0]));
    if (this._edit)
      return html`${this.head(msg("Sections"), undefined, "mdi:view-agenda-outline")}${this.sorter(
          "home",
          A.map(([k, n]) => ({ id: k, name: n, sub: av.includes(k) ? msg("Not shown") : "" })),
          (n) => this._saveList("home", n),
          (k) =>
            k === "rom"
              ? nothing
              : html`<button
                  class="tog"
                  role="switch"
                  aria-checked=${!av.includes(k)}
                  aria-label="${msg("Show {0} on Home", A.find((x) => x[0] === k)[1])}"
                  @click=${() => this._saveList("home-off", av.includes(k) ? av.filter((x) => x !== k) : [...av, k])}
                >
                  ${KNOB}
                </button>`,
        )}
        <p class="hint">
          ${msg("Empty sections, such as “Now playing” when nothing is playing, are not shown.")}${this._size === "l" ? msg(" On large screens, alerts, weather, energy, mail, waste and quick actions are always at the top, some sections are to the right of the rooms, and energy is below.") : ""}
        </p>
        ${av.includes("alerts") ? nothing : this.alertsEdit()}
        ${this.rooms()}${this._ownSections("home").map((x) => this.ownBlock(x))}${this.addSection("home")}`;
    if (this._size !== "l")
      return html`<div class="sec">
        ${repeat(
          S,
          (x) => x[0],
          (x) => html`<div>${x[2]()}</div>`,
        )}
      </div>`;
    return html`${av.includes("quick") ? nothing : this.quick()}
      <div class="cols">
        <div>${this.rooms()}${S.filter((x) => x[4]).map((x) => x[2]())}${S.filter((x) => x[0] === "energy").map((x) => x[2]())}</div>
        <aside>${S.filter((x) => x[3] && x[0] !== "energy").map((x) => html`<div>${x[2]()}</div>`)}</aside>
      </div>`;
  }
  pLights() {
    const all = this.lights().filter((e) => this.ok(e)),
      on = this.on(all),
      f = this._filter,
      show = (e) => this.ok(e) && (f === "all" || (f === "on") === (this.st(e).state === "on"));
    const groups = this._c.rooms.map((r) => [r.name, this._sorted(r, r.lights).filter(show)]).filter((g) => g[1].length);
    const ed = this._edit;
    return html`<header>
        <h1>${msg("Lights")}</h1>
        ${this.corner()}
      </header>
      ${this.withOwn(
        "lights",
        ed
          ? html`<p class="hint lead">${msg("Change the order of the rooms on Home.")}</p>
              ${this._c.rooms
                .filter((x) => arr(x.lights).some((e) => this.ok(e)))
                .map(
                  (x) =>
                    html`${this.head(x.name, undefined, x.icon)}${this.sorter(
                      "lights-" + x.name,
                      this._sorted(
                        x,
                        arr(x.lights).filter((e) => this.ok(e)),
                      ).map((e) => ({ id: e, name: this.name(e) })),
                      (n) => this._saveIn(x, n),
                    )}`,
                )}
              ${this.choices(
                msg("Turn off indoors"),
                "mdi:lightbulb-off-outline",
                msg("The lights that are turned off by “Turn off indoors”."),
                all,
                (e) => this._inside([e]).length > 0,
                "indoor",
              )}`
          : html`<div class="frow">
                <div class="filter" role="group" aria-label="${msg("Filter lights")}">
                  ${[
                    ["on", msg("On"), on.length],
                    ["off", msg("Off"), all.length - on.length],
                    ["all", msg("All"), all.length],
                  ].map(([k, l, n]) => html`<button aria-pressed=${f === k} @click=${() => (this._filter = k)}>${l}<em>${n}</em></button>`)}
                </div>
                ${this.offBtn("", "mdi:lightbulb-off-outline")}
              </div>
              ${
                groups.length && this._size === "l"
                  ? html`<div class="lk">
                      ${repeat(
                        groups,
                        (g) => g[0],
                        ([n, l]) => {
                          const R = this._c.rooms.find((r) => r.name === n),
                            al = arr(R?.lights).filter((e) => this.ok(e)),
                            o = this.on(al);
                          return html`<section class="card ${o.length ? "" : "off"}">
                            <header>
                              <button class="grow" aria-label="${msg("Open {0}", n)}" @click=${() => this._go("room-" + n)}>
                                ${this.ic(R?.icon ?? "mdi:floor-plan")}<b>${n}</b
                                ><span>${o.length ? msg("{0} of {1} on", o.length, al.length) : msg("Off")}</span></button
                              ><button
                                class="tog"
                                role="switch"
                                aria-checked=${o.length > 0}
                                aria-label="${msg("All lights, {0}", n)}"
                                @click=${() => this.call("light", o.length ? "turn_off" : "turn_on", {}, o.length ? o : al)}
                              >
                                ${KNOB}
                              </button>
                            </header>
                            ${repeat(
                              l,
                              (e) => e,
                              (e) => this.light(e),
                            )}
                          </section>`;
                        },
                      )}
                    </div>`
                  : groups.length
                    ? html`<div class="groups">
                        ${repeat(
                          groups,
                          (g) => g[0],
                          ([n, l]) =>
                            html`<section>
                              ${this.head(n, undefined, this._c.rooms.find((r) => r.name === n)?.icon)}
                              <div class="lights">
                                ${repeat(
                                  l,
                                  (e) => e,
                                  (e) => this.light(e),
                                )}
                              </div>
                            </section>`,
                        )}
                      </div>`
                    : this.empty(f === "on" ? msg("All lights are off.") : msg("No lights here."))
              }`,
      )}`;
  }
  pClimate() {
    const c = this._c,
      cs = [...new Set([...c.rooms.flatMap((r) => arr(r.climate)), ...arr(c.climate)])].filter((e) => e !== c.main_climate && this.ok(e)),
      cable = (e) => /kabel|kabler|gulv|floor|heating cable/i.test(`${e} ${this.name(e)}`);
    const H = [
      ["heaters", msg("Heaters"), cs.filter((e) => !cable(e))],
      ["floor_heating", msg("Floor heating"), cs.filter(cable)],
    ].filter((g) => g[2].length);
    const cov = this.covers().filter((e) => this.ok(e)),
      out = cov.filter((e) => this._outdoor(e)),
      inn = cov.filter((e) => !out.includes(e)),
      blind = (e) => this.placed(e, /rullegardin|roller (blind|shade)|blinds?|shades?|curtains?/i);
    const [ownBefore, ownAfter] = this._ownAround(),
      shades = this._withOwnGroups(
        "shade-groups",
        "climate/shades",
        [
          ["outdoor_covers", msg("Outdoor shades"), "mdi:weather-sunny", this._ord("outdoor_covers", out)],
          ["blinds", msg("Blinds"), "mdi:roller-shade", this._ord("blinds", inn)],
        ].filter((g) => g[3].length),
      ),
      builtIn = shades.filter((g) => !g[4]);
    const tr = c.rooms.filter((r) => this.val(r.temperature) != null || this.val(r.humidity) != null),
      lim = c.humidity_limit ?? 65;
    const large = this._size === "l",
      grp = ([k, n, l]) =>
        html`${this.head(n)}
          <div class="card list">${this._ord(k, l).map((e) => this.heater(e, k === "floor_heating"))}</div>`;
    if (large && (!this._sub || this._sub === "heating" || !["indoor", "shades"].includes(this._sub)))
      this._loadHeat([c.main_climate, ...cs].filter((e) => this.ok(e)));
    return this.subs(msg("Climate"), [
      (cs.length || this.ok(c.main_climate)) && [
        "heating",
        msg("Heating"),
        () =>
          large
            ? html`${this.heatLegend()}
                <div class="vk">
                  ${[...(this.ok(c.main_climate) ? [[c.main_climate, this.name(c.main_climate), msg("Main heating")]] : []), ...H.flatMap(([k, n, l]) => this._ord(k, l).map((e) => [e, k === "floor_heating" ? this.cableName(e) : this.heaterName(e), k === "floor_heating" ? msg("Floor heating") : msg("Heater")]))].map((x) => this.heatCard(...x))}
                </div>`
            : html`<div class="duo">
                <div>${this.dial(c.main_climate)}</div>
                <div>${H.map(grp)}</div>
              </div>`,
        (H.length || this.ok(c.main_climate)) &&
          (() => [
            ...(this.ok(c.main_climate)
              ? [html`${this.head(msg("Main heating"), undefined, "mdi:heat-pump-outline")}${this.sortEnt("main_heating", [c.main_climate])}`]
              : []),
            ...H.map(([k, n, l]) => html`${this.head(n)}${this.sortEnt(k, l, (e) => (k === "floor_heating" ? this.cableName(e) : this.heaterName(e)))}`),
          ]),
      ],
      tr.length && [
        "indoor",
        msg("Indoor climate"),
        () =>
          html`<div class="key">
              <span class="tmp"><i></i>${msg("Temperature")}</span><span class="hum"><i></i>${msg("Humidity")}</span><em>${msg("Last 24 hours")}</em>
            </div>
            <div class="temps">
              ${tr.map((r) => {
                const t = this.val(r.temperature),
                  h = this.val(r.humidity),
                  hi = h > lim;
                return html`<button
                  class="card temp"
                  aria-label="${msg("Show indoor climate over time, {0}", r.name)}"
                  @click=${() => {
                    this._climateRoom = r.name;
                    if (this._range === "u") this._setRange("u", [r.temperature, r.humidity]);
                    this.requestUpdate();
                  }}
                >
                  <span>${r.name}</span>
                  <div>
                    ${t == null ? nothing : html`<strong>${num(t)}°</strong>`}${this.hvac(r) ? html`<ha-icon class="hv ${this.hvac(r)[0]}" .icon=${this.hvac(r)[1]} role="img" aria-label=${this.hvac(r)[2]}></ha-icon>` : nothing}${h == null ? nothing : html`<em class=${hi ? "high" : ""}>${this.ic(hi ? "mdi:water-alert" : "mdi:water-percent")}${num(h, 0)}${percent()}${hi ? msg(" high") : ""}</em>`}
                  </div>
                  ${this.spark2(r)}
                </button>`;
              })}
            </div>`,
        () =>
          html`<p class="hint lead">${msg("The same order is used on Home and Lights.")}</p>
            ${this.sorter(
              "room-climate",
              tr.map((r) => ({ id: r.name, name: r.name })),
              (n) => this._saveRooms(n),
            )}`,
      ],
      cov.length && [
        "shades",
        msg("Shades"),
        () =>
          large
            ? html`${ownBefore(shades)}${this.blinds(
                this._ord("outdoor_covers", out),
                this._ord("blinds", inn),
                blind,
                builtIn.length > 1 && builtIn[0][0] === "outdoor_covers" && !!this._pref?.lister?.["shade-groups"],
              )}${ownAfter(shades)}`
            : html`<div class="narrow">
                ${shades.map(([k, n, ic, l, own]) =>
                  own
                    ? this.ownSection(own)
                    : html`${this.head(n, undefined, ic)}${
                          k === "blinds" && l.length > 1
                            ? html`<div class="card grp">
                                <div class="both">
                                  <button
                                    class="pill"
                                    aria-label="${msg("Open all blinds to {0} percent. Tap three times to open fully.", c.blind_partial ?? 75)}"
                                    @click=${() => this._openAll(inn)}
                                  >
                                    ${this.ic("mdi:chevron-double-up")}${msg("Open all")}</button
                                  ><button
                                    class="pill"
                                    aria-label="${msg("Close all blinds")}"
                                    @click=${() => {
                                      this._taps = 0;
                                      this.call("cover", "close_cover", {}, inn);
                                      this._toast(msg("Closing the blinds"));
                                    }}
                                  >
                                    ${this.ic("mdi:chevron-double-down")}${msg("Close all")}
                                  </button>
                                </div>
                                <p>${msg("One tap opens to {0}%, three taps open fully.", c.blind_partial ?? 75)}</p>
                              </div>`
                            : nothing
                        }
                        <div class="card list">${l.map((e) => this.cover(e, undefined, true))}</div>`,
                )}
              </div>`,
        () =>
          html`${this.groupEdit("shade-groups", shades)}${this.choices(
            msg("Outdoors"),
            "mdi:weather-sunny",
            msg("Outdoor shades are a group of their own, and are not part of “Open all” and “Close all”."),
            cov,
            (e) => this._outdoor(e),
            "outdoor",
          )}`,
      ],
    ]);
  }
  pEnergy() {
    const tm = this.mine("raw_tomorrow", 1),
      o = this._c.price_override;
    const dev = this._energyDevices()
        .filter((d) => this.ok(d.switch ?? d.power))
        .map((d) => {
          const s = this.st(d.switch ?? d.power),
            cl = d.switch?.startsWith("climate."),
            act = cl ? s.attributes.hvac_action === "heating" : s.state === "on",
            w = d.power ? this._w(d.power) : undefined;
          return { ...d, s, on: !d.switch || s.state !== "off", known: w != null || !!d.watt, w: w ?? (d.watt && act ? d.watt : 0) };
        }),
      sf = this._ui("usage", "usage"),
      byW = [...dev].sort((a, b) => b.w - a.w || b.on - a.on);
    const list = sf === "name" ? [...dev].sort((a, b) => a.name.localeCompare(b.name, locale())) : sf === "custom" ? this._ord("usage", dev, (d) => d.id) : byW;
    const house = this._w(this._c.power),
      sum = dev.reduce((a, d) => a + d.w, 0);
    const mx = Math.max(...dev.map((d) => d.w), 1),
      A = this._c.meter,
      av = (k) => (A ? this.val(`${A}_${k}`) : undefined);
    const am = [
        [msg("Today"), "dayuse", "kWh", 1],
        [msg("Cost today"), "daycost", currency(), 2],
        [msg("This month"), "monthuse", "kWh", 0],
        [msg("Cost this month"), "monthcost", currency(), 0],
      ].map(([l, k, u, d]) => [l, av(k), u, d, `${A}_${k}`]),
      pk = ["peaks0", "peaks1", "peaks2"].map(av).filter((v) => v > 0),
      tr = av("threshold");
    const L = this._size === "l",
      more = this._canEdit ? html`<button class="pill add wide" @click=${() => this._addUsage()}>${this.ic("mdi:plus")}${msg("Add device")}</button>` : nothing,
      usage = () => {
        const v = html`<div class="narrow live">
          ${
            house != null
              ? html`<div class="card meterbox">
                  <div class="facts three">
                    <button @click=${() => this.info(this._c.power)}><span>${msg("Whole house")}</span><b>${num(house, 0)} W</b></button>
                    <div><span>${msg("Devices")}</span><b>${num(sum, 0)} W</b></div>
                    <div><span>${msg("Everything else")}</span><b>${num(Math.max(0, house - sum), 0)} W</b></div>
                  </div>
                </div>`
              : nothing
          }
          ${this.head(
            house != null ? msg("Devices ({0})", dev.length) : msg("Devices, {0} W", num(sum, 0)),
            this.sortBy("usage", sf, [
              ["usage", msg("Usage")],
              ["name", msg("Name")],
              ["custom", msg("Custom order")],
            ]),
            "mdi:flash",
          )}
          <div class="card list">
            ${list.map(
              (d) =>
                html`<div class="row use" style="--w:${(d.w / mx) * 100}%">
                  <span class="ri ${d.on && d.w >= 5 ? "hot" : ""}">${this.ic(d.icon ?? "mdi:power-plug")}</span
                  ><button class="grow" @click=${() => this.info(d.switch ?? d.power)}>
                    <b>${d.name}</b
                    ><span
                      >${[this.areaName(d.id), !d.on ? msg("Off") : d.w >= 0.5 ? num(d.w, 0) + " W" : d.known ? msg("Inactive") : msg("On")].filter(Boolean).join(", ")}</span
                    ><i class="meter"></i>
                  </button>
                  ${
                    d.switch
                      ? html`<button
                          class="tog"
                          role="switch"
                          aria-checked=${d.on}
                          aria-label=${[d.name, this.areaName(d.id)].filter(Boolean).join(", ")}
                          @click=${() => {
                            const run = () => this.call(d.switch.split(".")[0], d.on ? "turn_off" : "turn_on", {}, d.switch);
                            d.on && d.confirm ? this.ask(msg("Turn off {0}?", d.name.toLowerCase()), msg("Turn off"), run) : run();
                          }}
                        >
                          ${KNOB}
                        </button>`
                      : nothing
                  }
                </div>`,
            )}
          </div>
          ${dev.length ? nothing : html`<p class="hint">${msg("No devices that measure power were found.")}</p>`}${more}
        </div>`;
        return v;
      },
      fSort = () =>
        html`<div class="card list">
            <div class="row">
              <div class="grow">
                <b>${msg("Whole house")}</b
                ><span
                  >${this._c.power ? [this.name(this._c.power), house == null ? null : `${num(house, 0)} W`].filter(Boolean).join(", ") : msg("Not chosen")}</span
                >
              </div>
              <button class="pill" @click=${() => this._pickSource("power")}>${this._c.power ? msg("Change") : msg("Choose")}</button>
            </div>
          </div>
          <p class="hint">${msg("The order is used when you sort by “Custom order”.")}</p>
          ${this.sorter(
            "usage",
            this._ord("usage", dev, (d) => d.id).map((d) => ({ id: d.id, name: d.name, sub: this.areaName(d.id) })),
            (n) => {
              this._setUi("usage", "custom");
              this._saveList("usage", n);
            },
            (id) =>
              dev.find((d) => d.id === id)?.own
                ? html`<button
                    class="rnd"
                    aria-label="${msg("Remove {0}", dev.find((d) => d.id === id).name)}"
                    @click=${() =>
                      this._saveList(
                        "usage-own",
                        arr(this._pref?.lister?.["usage-own"]).filter((x) => x !== id),
                      )}
                  >
                    ${this.ic("mdi:close")}
                  </button>`
                : nothing,
          )}${more}`;
    return this.subs(msg("Energy"), [
      [
        "price",
        L && dev.length ? msg("Price and usage") : msg("Price"),
        () => {
          const mor = html`${
            tm.length
              ? html`${this.head(msg("Tomorrow"))}
                  <div class="card tm">${this.bars(tm, false)}</div>`
              : nothing
          }
          ${
            this.ok(o)
              ? html`<div class="card list">
                  <div class="row">
                    <button class="grow" @click=${() => this.info(o)}>
                      <b>${this.name(o)}</b
                      ><span>${this.st(o).state === "on" ? msg("Controlled by the electricity price") : msg("Overridden, controlled manually")}</span></button
                    ><button
                      class="tog"
                      role="switch"
                      aria-checked=${this.st(o).state === "on"}
                      aria-label=${this.name(o)}
                      @click=${() => this.call("homeassistant", "toggle", {}, o)}
                    >
                      ${KNOB}
                    </button>
                  </div>
                </div>`
              : nothing
          }`;
          return L && dev.length
            ? html`<div class="duo">
                <div>${this.power(false)}${mor}</div>
                ${usage()}
              </div>`
            : html`<div class="duo">
                <div>${this.power(false)}</div>
                <div>${mor}</div>
              </div>`;
        },
        L && fSort,
      ],
      (am.some(([, v]) => v != null) || this._usageStat) && [
        "meter",
        msg("Meter"),
        () => {
          const cur = this._monthKey(),
            key = this._month ?? cur,
            past = key !== cur;
          this._loadMonth(key);
          this._loadYears();
          const M = this._months?.get(key),
            Q = arr(M?.t),
            [yy, mm] = key.split("-").map(Number),
            days = new Date(yy, mm, 0).getDate(),
            today = day(new Date()),
            // The contract and grid tariff at the end of the month, or today
            at = past ? `${key}-${String(days).padStart(2, "0")}` : today,
            o = this.scheme(at),
            C = this.contractAt(at),
            B = this.bill(undefined, undefined, key),
            D = past ? null : this.bill(undefined, today),
            pk2 = past || !pk.length ? this._peaksOf(key) : pk.map((v) => [null, v]),
            pk3 = pk2.map((x) => x[1]).filter((v) => v > 0),
            { n, average, ti, T, N } = this._tier(at, pk3),
            kap = T?.[1] ?? 0,
            fixed = this._fixed(key),
            tot = B && B.sum + kap + fixed;
          const alt = o === "norgespris" ? "support" : "norgespris",
            hasAlt = this._norway && o !== "none" && !!this.rate(at).norgespris,
            A2 = B && hasAlt && this.bill(alt, undefined, key),
            sum2 = A2 && A2.sum + kap + fixed,
            kr = (v) => msg("{0}{1} {cur}", v < 0 ? "−" : "", num(Math.abs(v), 0)),
            lower = T ? (n.tiers[ti - 1]?.[0] ?? 0) : 0,
            top2 = [...pk3].sort((a, b) => b - a).slice(0, 2),
            ny = !past && pk3.length === 3 && T ? 3 * T[0] - top2[0] - top2[1] : null;
          const used = Q.reduce((a, x) => a + x.q, 0),
            usedDay = (d) => Q.filter((x) => day(x.d) === d).reduce((a, x) => a + x.q, 0),
            monthName = (k, opt) => new Date(+k.slice(0, 4), +k.slice(5) - 1, 1).toLocaleDateString(locale(), opt).replace(/^./, (z) => z.toUpperCase()),
            name = monthName(key, { month: "long", year: "numeric" }),
            Y = this._years?.m ?? new Map(),
            first = [...Y.keys()][0] ?? cur,
            step = (d) => this._openMonth(day(new Date(yy, mm - 1 + d, 1)).slice(0, 7)),
            lastYear = `${yy - 1}-${key.slice(5)}`,
            full = (k) => Y.get(k)?.n >= new Date(+k.slice(0, 4), +k.slice(5), 0).getDate(),
            diff = past && full(key) && full(lastYear) ? (Y.get(key).q / Y.get(lastYear).q - 1) * 100 : null;
          const F = (
              past
                ? [
                    [msg("Usage"), Q.length ? used : null, "kWh", 0],
                    [msg("Cost"), tot, currency(), 0],
                    [msg("Per day"), Q.length ? used / Math.max(1, new Set(Q.map((x) => day(x.d))).size) : null, "kWh", 0],
                    [msg("Compared with {0}", new Date(yy - 1, mm - 1, 1).toLocaleDateString(locale(), { month: "short", year: "numeric" })), diff, "%", 0],
                  ]
                : [
                    [msg("Today"), av("dayuse") ?? (Q.length ? usedDay(today) : null), "kWh", 1],
                    [msg("Cost today"), D ? D.sum : null, currency(), D?.sum < 100 ? 2 : 0],
                    [msg("This month"), av("monthuse") ?? (Q.length ? used : null), "kWh", 0],
                    [msg("Cost so far"), tot, currency(), 0],
                  ]
            ).filter(([, v]) => v != null),
            line = (l, v, sub) =>
              html`<div class="row">
                <div class="grow"><b>${l}</b>${sub ? html`<span>${sub}</span>` : nothing}</div>
                <span class="tag ${v < 0 ? "minus" : ""}">${kr(v)}</span>
              </div>`;
          // Day by day
          const DD = Array.from({ length: days }, (_, i) => {
              const k = `${key}-${String(i + 1).padStart(2, "0")}`,
                H = Q.filter((x) => day(x.d) === k);
              return {
                k,
                v: H.length ? H.reduce((a, x) => a + x.q, 0) : null,
                l: i % 7 === 0 ? i + 1 : "",
                t: new Date(yy, mm - 1, i + 1).toLocaleDateString(locale(), { weekday: "short", day: "numeric", month: "long" }),
              };
            }),
            sd = DD.find((x) => x.k === this._daySel) ?? DD.findLast((x) => x.v != null),
            sb = sd && this.bill(undefined, sd.k, key);
          // Twelve months that include the one that is open
          const ago = (k) => (+cur.slice(0, 4) - +k.slice(0, 4)) * 12 + (+cur.slice(5) - +k.slice(5)),
            end = Math.max(0, ago(key) - 11),
            MM = Array.from({ length: 12 }, (_, i) => this._monthKey(end + 11 - i)).map((k) => ({
              k,
              v: Y.get(k)?.q,
              l: monthName(k, { month: "short" }).slice(0, 3),
              t: monthName(k, { month: "long", year: "numeric" }),
            }));
          const sm = MM.find((x) => x.k === this._monthSel) ?? MM.find((x) => x.k === key);
          if (sm.k !== key) this._loadMonth(sm.k);
          const smKr = sm.k === key ? tot : this._monthSum(sm.k);
          const lost = M?.t ? Math.max(0, M.hours - Q.length - (past ? 0 : 1)) : 0,
            unpriced = Q.filter((x) => x.p == null).length,
            even = B && Object.keys(B.by).every((x) => x === "norgespris") && used < SUPPORT_CAP,
            notes = [
              lost > 2 && msg("{0} of {1} hours are missing in the history.", lost, M.hours),
              unpriced > 2 &&
                B &&
                (B.average == null
                  ? even && msg("There are no spot prices in the history for this month. The cost is still right with Norgespris.")
                  : even
                    ? msg("The spot price is missing for {0} hours. That does not change the cost with Norgespris.", unpriced)
                    : msg("The spot price is missing for {0} hours, which are calculated with the average price of the month.", unpriced)),
              past && B && !n && msg("No grid tariff has been added for this month."),
              past && B && this._norway && !C && msg("No contract has been added for this month, so electricity support is used."),
            ].filter(Boolean);
          return html`<div class="narrow mal">
            <div class="mnav">
              <button class="rnd" aria-label="${msg("Previous month")}" ?disabled=${key <= first} @click=${() => step(-1)}>
                ${this.ic("mdi:chevron-left")}
              </button>
              <button class="mname" aria-haspopup="dialog" aria-label="${msg("Choose month, {0}", name)}" @click=${() => (this._yearPick = key.slice(0, 4))}>
                ${name}${this._turn(false)}
              </button>
              <button class="rnd" aria-label="${msg("Next month")}" ?disabled=${!past} @click=${() => step(1)}>${this.ic("mdi:chevron-right")}</button>
            </div>
            ${
              F.length
                ? html`<div class="card meterbox">
                    <div class="facts">
                      ${F.map(([l, v, u, d]) => html`<div><span>${l}</span><b>${u === currency() ? amount(num(v, d)) : u === "%" ? `${v > 0 ? "+" : v < 0 ? "−" : ""}${num(Math.abs(v), d)} %` : `${num(v, d)} ${u}`}</b></div>`)}
                    </div>
                  </div>`
                : html`<p class="src">${M?.busy || !M ? msg("Loading the month.") : msg("There is no usage in the history for this month.")}</p>`
            }
            ${notes.length || (past && B && (!n || !C)) ? html`<p class="src">${notes.join(" ")}${past && B && !n && this.admin ? html` <button class="lnk" @click=${() => this._go("energy/contract")}>${msg("Add it")}</button>` : nothing}</p>` : nothing}
            <div class="mas">
              ${
                sd
                  ? html`<section class="u">
                      ${this.head(msg("Day by day"), undefined, "mdi:chart-bar")}
                      <div class="card tm">
                        <div class="read" aria-live="polite">
                          <span>${sd.t}</span><b>${sb ? html`<em>${amount(num(sb.sum, sb.sum < 100 ? 2 : 0))}</em>` : nothing}${num(sd.v ?? 0, 1)} kWh</b>
                        </div>
                        ${this.columns(DD, sd.k, (k) => (this._daySel = k), msg("Usage per day"), true)}
                      </div>
                    </section>`
                  : nothing
              }
              ${
                Y.size > 1
                  ? html`<section class="u">
                      ${this.head(msg("Month by month"), undefined, "mdi:calendar-month-outline")}
                      <div class="card tm">
                        <div class="read" aria-live="polite">
                          <span
                            >${sm.t}${
                              sm.k === key
                                ? nothing
                                : html`<button class="lnk" aria-label="${msg("Open {0}", sm.t)}" @click=${() => this._openMonth(sm.k)}>
                                    ${msg("Open|month")}
                                  </button>`
                            }</span
                          ><b>${smKr == null ? nothing : html`<em>${amount(num(smKr, 0))}</em>`}${num(sm.v ?? 0, 0)} kWh</b>
                        </div>
                        ${this.columns(MM, sm.k, (k) => (this._monthSel = k), msg("Usage per month"))}
                      </div>
                    </section>`
                  : nothing
              }
              <section class="u">
                ${
                  B
                    ? html`${this.head(past ? msg("The bill") : msg("Your bill so far"), undefined, "mdi:receipt-text-outline")}
                        <div class="card list bill">
                          ${line(B.average == null && even ? msg("Electricity with Norgespris") : msg("Electricity at spot price"), B.spot, msg("{0} kWh, {1} {sub} on average", num(B.kwh, 0), num(B.kwh ? (B.spot / B.kwh) * 100 : 0, 0)))}${Object.entries(B.by).map(([q, v]) => (q === "none" || (B.average == null && even) ? nothing : line(SCHEME[q], v)))}${
                            B.markup + fixed
                              ? line(msg("Markup and fixed fee"), B.markup + fixed)
                              : html`<div class="row">
                                  <div class="grow"><b>${msg("Supplier markup")}</b><span>${msg("Not set")}</span></div>
                                  <button class="pill" @click=${() => this._go("energy/contract")}>${msg("Set")}</button>
                                </div>`
                          }${n ? line(msg("Grid tariff, energy"), B.grid, msg("{0}, {1} {sub}/kWh including taxes", n.name, num(this.kwh(0, at).gridCost * 100, 2))) : nothing}${T ? line(msg("Grid tariff, capacity"), kap, msg("Tier {0} to {1} kW", lower, T[0])) : nothing}
                          <div class="row tot">
                            <div class="grow"><b>${msg("Total")}</b></div>
                            <b>${kr(tot)}</b>
                          </div>
                        </div>
                        <p class="src">
                          ${A2 ? html`${msg("Same usage with")} ${alt === "support" ? msg("electricity support") : msg("Norgespris")}: <b>${kr(sum2)}</b>. ` : nothing}${msg("Calculated from hourly usage and price. Your bill may differ slightly.")}
                        </p>`
                    : M?.busy && F.length
                      ? html`<p class="src">${msg("Calculating the cost.")}</p>`
                      : nothing
                }
              </section>
              ${
                pk3.length
                  ? html`<section class="u">
                      ${this.head(msg("Power peaks"), undefined, "mdi:chart-bell-curve")}
                      <div class="card list">
                        ${pk2
                          .filter((x) => x[1] > 0)
                          .map(
                            ([d, v]) =>
                              html`<div class="row use" style="--w:${(v / Math.max(...pk3)) * 100}%">
                                <div class="grow">
                                  <b>${num(v, 2)} kWh/h</b
                                  >${d ? html`<span>${new Date(d + "T12:00").toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" })}</span>` : nothing}<i
                                    class="meter"
                                  ></i>
                                </div>
                              </div>`,
                          )}
                        ${
                          T
                            ? html`<div class="row">
                                  <div class="grow">
                                    <b>${msg("Average of the three peaks")}</b
                                    ><span>${msg("Tier {0} to {1} kW, {2} {cur}/month", lower, T[0], num(kap, 0))}</span>
                                  </div>
                                  <span class="tag">${num(average, 2)} kW</span>
                                </div>
                                ${
                                  N && ny != null
                                    ? html`<div class="row cap ${T[0] - average < 0.5 ? "near" : ""}">
                                        ${this.ic("mdi:arrow-up-bold-circle-outline")}
                                        <div class="grow">
                                          <b>${T[0] - average < 0.5 ? msg("Close to the next tier") : msg("To the next tier")}</b
                                          ><span>${msg("A new daily peak of {0} kWh/h adds {1} {cur}", num(ny, 2), num(N[1] - kap, 0))}</span>
                                        </div>
                                      </div>`
                                    : nothing
                                }`
                            : tr == null || past
                              ? nothing
                              : html`<div class="row">
                                  <div class="grow"><b>${msg("Capacity tier limit")}</b></div>
                                  <span class="tag">${num(tr, 0)} kW</span>
                                </div>`
                        }
                      </div>
                    </section>`
                  : nothing
              }
            </div>
          </div>`;
        },
      ],
      !L && (dev.length || this._canEdit) && ["usage", msg("Usage"), usage, fSort],
      this.ok(this._c.electricity_price) && ["contract", msg("Contract"), () => html`<div class="narrow">${this.contract()}</div>`],
    ]);
  }
  // When the state last changed. After a restart everything gets the same time, and then it is not shown.
  changedAt(e) {
    const s = this.st(e),
      t = Date.parse(s?.last_changed ?? "");
    if (!t) return null;
    this._rs ??= new Map();
    if (!this._rs.has(t)) this._rs.set(t, Object.values(this._hass.states).filter((x) => Math.abs(Date.parse(x.last_changed) - t) < 15000).length > 100);
    if (this._rs.get(t)) return null;
    const d = new Date(t),
      n = Math.round((new Date(day(new Date()) + "T12:00") - new Date(day(d) + "T12:00")) / 864e5);
    return msg(
      "{0} {1}",
      n === 0 ? msg("today") : n === 1 ? msg("yesterday") : d.toLocaleDateString(locale(), { day: "numeric", month: "long" }),
      formatTime(d.getHours(), d.getMinutes()),
    );
  }
  securityTile(e) {
    if (!/^(lock|cover|alarm_control_panel)\./.test(e)) return html`<section class="card list">${this.anyRow(e)}</section>`;
    const s = this.ok(e);
    if (!s) return nothing;
    const a = s.attributes,
      d = e.split(".")[0],
      h = this._hass,
      id = h.entities?.[e]?.device_id,
      sib = id ? Object.keys(h.entities).filter((x) => x !== e && h.entities[x].device_id === id && this.ok(x)) : [],
      bat = a.battery_level ?? this.val(sib.find((x) => this.st(x).attributes.device_class === "battery" && x.startsWith("sensor."))),
      n = this.name(e),
      sd = this.changedAt(e),
      av = a.changed_by && d !== "cover" ? String(a.changed_by).split(" ")[0] : null;
    const L = [];
    if (sd) L.push(["mdi:clock-outline", msg("Since {0}{1}", sd, av ? `, ${av}` : "")]);
    else if (av) L.push(["mdi:account-outline", msg("Last changed by {0}", av)]);
    let ic,
      t,
      good = true,
      button;
    if (d === "lock") {
      const lk = s.state === "locked",
        dr = sib.find((x) => x.startsWith("binary_sensor.") && DOORS.includes(this.st(x).attributes.device_class));
      good = lk;
      ic = lk ? "mdi:lock" : "mdi:lock-open-variant";
      t = LOCK[s.state] ?? s.state;
      if (dr)
        L.unshift([
          this.st(dr).state === "on" ? "mdi:door-open" : "mdi:door-closed",
          this.st(dr).state === "on" ? msg("The door is open") : msg("The door is closed"),
          this.st(dr).state === "on",
        ]);
      button = html`<button
        class="pill ${lk ? "" : "pri"}"
        @click=${() => (lk ? this.ask(msg("Unlock {0}?", n.toLowerCase()), msg("Unlock"), () => this.call("lock", "unlock", {}, e)) : this.call("lock", "lock", {}, e))}
      >
        ${this.ic(lk ? "mdi:lock-open-variant" : "mdi:lock")}${lk ? msg("Unlock") : msg("Lock")}
      </button>`;
    } else if (d === "cover") {
      const cl = s.state === "closed";
      good = cl;
      ic = cl ? "mdi:garage-variant" : "mdi:garage-open-variant";
      t = COVER[s.state] ?? s.state;
      button = html`<button
        class="pill ${cl ? "" : "pri"}"
        @click=${() => this.ask(cl ? msg("Open the garage door?") : msg("Close the garage door?"), cl ? msg("Open|verb") : msg("Close"), () => this.call("cover", cl ? "open_cover" : "close_cover", {}, e))}
      >
        ${this.ic(cl ? "mdi:garage-open-variant" : "mdi:garage-variant")}${cl ? msg("Open|verb") : msg("Close")}
      </button>`;
    } else {
      const f = a.supported_features ?? 0,
        M = [
          ["disarmed", msg("Off"), "mdi:shield-off-outline", "alarm_disarm", msg("Disarm the alarm?"), 0],
          ["armed_home", msg("Home|alarm"), "mdi:shield-home", "alarm_arm_home", msg("Arm home?"), 1],
          ["armed_away", msg("Away"), "mdi:shield-lock", "alarm_arm_away", msg("Arm the whole house?"), 2],
          ["armed_night", msg("Night"), "mdi:shield-moon", "alarm_arm_night", msg("Arm for the night?"), 4],
        ].filter((x) => !x[5] || f & x[5]),
        needsCode = (m) => a.code_format && (m === "disarmed" || a.code_arm_required !== false);
      good = s.state !== "triggered";
      ic = s.state === "triggered" ? "mdi:alarm-light" : s.state === "disarmed" ? "mdi:shield-off-outline" : "mdi:shield-check";
      t = ALARM[s.state] ?? s.state;
      const openSensors = arr(a.open_sensors && Object.keys(a.open_sensors));
      if (openSensors.length) L.unshift(["mdi:alert-outline", msg("Open: {0}", openSensors.map((x) => this.name(x)).join(", ")), true]);
      button = html`<div class="opts am" role="group" aria-label=${n}>
        ${M.map(([k, l, i, svc, q]) => html`<button aria-pressed=${s.state === k} @click=${() => s.state !== k && (needsCode(k) ? this.info(e) : this.ask(q, k === "disarmed" ? msg("Turn off") : msg("Turn on"), () => this.call("alarm_control_panel", svc, {}, e)))}>${this.ic(i)}${l}</button>`)}
      </div>`;
    }
    return html`<section class="card ff ${good ? "" : "bad"}">
      <button class="ft" aria-label="${msg("{0}, {1}. Show details", n, t)}" @click=${() => this.info(e)}>
        <span class="ri">${this.ic(ic)}</span><span class="fn"><span>${n}</span><strong>${t}</strong></span
        >${bat == null || Number.isNaN(Number(bat)) ? nothing : html`<em class=${this.batt(Number(bat))}>${this.ic(battery(Number(bat)))}${num(Number(bat), 0)}${percent()}</em>`}
      </button>
      <div class="fl">${L.map(([i, x, b]) => html`<span class=${b ? "bad" : ""}>${this.ic(i)}${x}</span>`)}</div>
      ${button}
    </section>`;
  }
  pSecurity() {
    const c = this._c,
      op = this.openings(),
      doors = this.doors(),
      dg = this.dangers();
    const units = [...arr(c.alarm), ...arr(c.locks), ...this._guards(), ...arr(c.garage_door)].filter((e) => this.ok(e)),
      cams = this.byDomain("camera", undefined, c.cameras),
      dOrd = this._ord("doors", doors);
    const doorList = () =>
      html`<div class="card list">
        ${[...dOrd.filter((e) => op.includes(e)), ...dOrd.filter((e) => !op.includes(e))].map(
          (e) =>
            html`<div class="row ${op.includes(e) ? "isopen" : ""}">
              <span class="ri">${this.ic(op.includes(e) ? "mdi:door-open" : this.ok(e) ? "mdi:door-closed" : "mdi:help-circle-outline")}</span
              ><button class="grow" @click=${() => this.info(e)}>
                <b>${this.short(e)}</b>${this.areaName(e) ? html`<span>${this.areaName(e)}</span>` : nothing}</button
              ><span class="tag ${op.includes(e) || !this.ok(e) ? "bad" : ""}"
                >${op.includes(e) ? msg("Open") : this.ok(e) ? msg("Closed") : msg("Unavailable")}</span
              >
            </div>`,
        )}
      </div>`;
    const detectorList = () =>
        html`<div class="card list">
          ${this._ord("detectors", dg).map((e) => {
            const x = this.ok(e),
              h = HAZARD[this.st(e).attributes.device_class],
              bad = x?.state === "on";
            return html`<div class="row ${bad ? "isopen" : ""}">
              <span class="ri">${this.ic(h[2])}</span
              ><button class="grow" @click=${() => this.info(e)}>
                <b>${this.short(e)}</b>${this.areaName(e) ? html`<span>${this.areaName(e)}</span>` : nothing}</button
              ><span class="tag ${bad || !x ? "bad" : ""}">${!x ? msg("Unavailable") : bad ? h[1] : h[0]}</span>
            </div>`;
          })}
        </div>`,
      L = this._size === "l";
    // On large screens the groups share one grid, so own sections are above or below it
    const [ownBefore, ownAfter] = this._ownAround();
    return this.subs(msg("Security"), [
      [
        "status",
        msg("Status"),
        () => {
          return !L
            ? html`<div class="stack narrow">
                ${this._securityGroups(true).map(([k, n, i, l, own]) => (own ? this.ownSection(own) : html`<section>${this.head(n, undefined, i)}${k === "alarm" ? html`<div class="stack">${l.map((e) => this.alarmCard(e))}</div>` : html`<div class="card list">${l.map((e) => this.safetyRow({}, e))}</div>`}</section>`))}
              </div>`
            : html`${ownBefore(this._securityGroups(true))}${
                  units.length
                    ? html`<div class="sf">
                        ${this._securityGroups()
                          .flatMap((g) => g[3])
                          .map((e) => this.securityTile(e))}
                      </div>`
                    : nothing
                }
                <div class="tre s3">
                  ${doors.length ? html`<div>${this.head(msg("Doors"), undefined, "mdi:door")}${doorList()}</div>` : nothing}${dg.length ? html`<div>${this.head(msg("Detectors"), undefined, "mdi:smoke-detector-outline")}${detectorList()}</div>` : nothing}${cams.length ? html`<div>${this.cameras()}</div>` : nothing}
                </div>
                ${ownAfter(this._securityGroups(true))}`;
        },
        (units.length > 0 || L || this._canEdit) &&
          (() =>
            !L
              ? this.securityEdit()
              : html`${this.securityEdit()}${this.doorsNotShown()}${[
                  ["doors", msg("Doors"), doors],
                  ["detectors", msg("Detectors"), dg],
                ]
                  .filter((x) => x[2].length)
                  .map(([k, n, l]) => html`${this.head(n)}${this.sortEnt(k, l, (e) => this.short(e))}`)}`),
      ],
      !L &&
        (doors.length || arr(c.doors).length || this._omittedDoors?.length) && [
          "doors",
          msg("Doors"),
          () => html`<div class="narrow">${doors.length ? doorList() : this.empty(msg("No doors or windows are shown."))}</div>`,
          () =>
            html`<p class="hint lead">${msg("Open doors are always shown first.")}</p>
              ${doors.length ? this.sortEnt("doors", doors, (e) => this.short(e)) : nothing}${this.doorsNotShown()}`,
        ],
      !L &&
        dg.length && [
          "detectors",
          msg("Detectors"),
          () => html`<div class="narrow">${detectorList()}</div>`,
          dg.length > 0 && (() => this.sortEnt("detectors", dg, (e) => this.short(e))),
        ],
      cams.length && ["cameras", msg("Cameras"), () => this.cameras(false), cams.length > 0 && (() => this.sortEnt("cameras", cams))],
    ]);
  }
  // Something done now and then: how long ago, and a button that sets the date to today
  taskRow(e) {
    const days = (s) => {
      const t = Date.parse(s.state.replace(" ", "T"));
      return Number.isNaN(t) ? null : Math.max(0, Math.floor((Date.now() - t) / 864e5));
    };
    const today = () => {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    };
    const done = (e) => {
      const old = this.st(e).state,
        back = () => this.call("input_datetime", "set_datetime", a.has_date === false ? { time: old } : a.has_time ? { datetime: old } : { date: old }, e);
      const a = this.st(e).attributes,
        t = new Date().toTimeString().slice(0, 8);
      this.call("input_datetime", "set_datetime", a.has_date === false ? { time: t } : a.has_time ? { datetime: `${today()} ${t}` } : { date: today() }, e);
      this._toast(msg("{0}: set to today", this.name(e)), null, /^\d/.test(old) ? back : null);
    };
    const n = days(this.st(e));
    return html`<div class="row">
      <span class="ri">${this.ic(this._ownIcon(e) ?? this.st(e).attributes.icon ?? "mdi:calendar-check-outline")}</span
      ><button class="grow" @click=${() => this.info(e)}>
        <b>${this.name(e)}</b
        ><span>${n == null ? msg("Not recorded") : n === 0 ? msg("Today") : n === 1 ? msg("Yesterday") : msg("{0} days ago", n)}</span></button
      ><button class="pill" @click=${() => done(e)}>${this.ic("mdi:check")}${msg("Done|task")}</button>
    </div>`;
  }
  pMore() {
    const c = this._c,
      dead = this.dead(),
      bat = this.byDomain(
        "sensor",
        (s) => s.attributes.device_class === "battery" && s.attributes.unit_of_measurement === "%" && !Number.isNaN(parseFloat(s.state)),
        c.batteries,
      ).sort((a, b) => this.val(a) - this.val(b));
    const gone = Object.keys(this._hass.states).filter(
      (e) =>
        e.startsWith("sensor.") &&
        !hit(e, c.hide) &&
        (!c.batteries || hit(e, c.batteries)) &&
        !this._hass.entities?.[e]?.hidden &&
        this.st(e).attributes.device_class === "battery" &&
        this.st(e).state === "unavailable",
    );
    const taskRow = (e) => this.taskRow(e);
    const vis = arr(c.other)
        .map((g) => ({ ...g, entities: arr(g.entities).filter((e) => this.ok(e)) }))
        .filter((g) => g.entities.length),
      an = this._tagged(this._lb("other")).filter((e) => this.ok(e)),
      md = this.modes(),
      ad = this.admin;
    const sc = [
        ...new Set([...arr(c.quick_actions).map((q) => q.entity), ...Object.keys(this._hass.states).filter((e) => e.startsWith("scene.") && !hit(e, c.hide))]),
      ].filter((e) => this.st(e) && this.st(e).state !== "unavailable"),
      qn = (e) => arr(c.quick_actions).find((q) => q.entity === e);
    const add = (label, title) =>
      ad ? html`<button class="pill add" @click=${() => (this._pick = { label, title })}>${this.ic("mdi:plus")}${msg("Add")}</button>` : nothing;
    const adm = [...new Set([...arr(c.admin), ...this._tagged(this._lb("admin"))])].filter((e) => this.ok(e)),
      hid = this._hiddenList().devices;
    return this.subs(msg("More"), [
      (md.length || sc.length || ad) && [
        "mode",
        msg("Mode"),
        () =>
          html`<div class="narrow mas">
            <section class="u">
              ${this.head(msg("Modes"), add(this._lb("mode"), msg("Add mode")), "mdi:tune-variant")}${md.length ? html`<div class="stack">${this._ord("modes", md).map((e) => this.mode(e))}</div>` : this.empty(msg("No modes added."))}
            </section>
            ${
              sc.length
                ? html`<section class="u">
                    ${this.head(msg("Scenes"), undefined, "mdi:palette-outline")}
                    <div class="scenes">
                      ${this._ord("scenes", sc).map((e) => html`<button class="card ${this._ran === e ? "ran" : ""}" @click=${() => this._run(e)}>${this.ic(this._ran === e ? "mdi:check" : (qn(e)?.icon ?? this._ownIcon(e) ?? this.st(e).attributes.icon ?? "mdi:palette"))}<span>${qn(e)?.name ?? this.name(e)}</span></button>`)}
                    </div>
                  </section>`
                : nothing
            }
          </div>`,
        () =>
          html`${md.length ? html`${this.head(msg("Modes"), undefined, "mdi:tune-variant")}${this.sortEnt("modes", md, undefined, (e) => (this._tagged(this._lb("mode")).includes(e) && ad ? html`<button class="rnd" aria-label="${msg("Remove {0}", this.name(e))}" @click=${() => this._label(e, this._lb("mode"), false)}>${this.ic("mdi:close")}</button>` : nothing))}` : nothing}${
            sc.length
              ? html`${this.head(msg("Scenes"), undefined, "mdi:palette-outline")}
                  <p class="hint lead">${msg("Also sets the order of the quick actions on Home.")}</p>
                  ${this.sortEnt("scenes", sc, (e) => qn(e)?.name ?? this.name(e))}`
              : nothing
          }`,
      ],
      (this.vacs().length || arr(c.maintenance).some((e) => this.st(e))) && [
        "maintenance",
        msg("Upkeep"),
        () =>
          html`<div class="narrow">
            ${this.vacs().length ? html`${this.robots("more/maintenance")}${arr(c.maintenance).some((e) => this.st(e)) ? this.head(msg("Tasks"), undefined, "mdi:calendar-check-outline") : nothing}` : nothing}
            <p class="hint lead" ?hidden=${!arr(c.maintenance).some((e) => this.st(e))}>${msg("“Done” sets the date to today and restarts the count.")}</p>
            <div class="card list" ?hidden=${!arr(c.maintenance).some((e) => this.st(e))}>
              ${this._ord(
                "maintenance",
                arr(c.maintenance).filter((e) => this.st(e)),
              ).map(taskRow)}
            </div>
          </div>`,
        () =>
          html`${
            this.vacs().length
              ? html`${this.head(msg("Vacuum"))}${this.sorter(
                  "vacuums",
                  this.vacs().map((e) => ({ id: e, name: this.name(e), sub: this.areaName(e) })),
                )}`
              : nothing
          }${
            arr(c.maintenance).some((e) => this.st(e))
              ? html`${this.head(msg("Tasks"), undefined, "mdi:calendar-check-outline")}${this.sortEnt(
                  "maintenance",
                  arr(c.maintenance).filter((e) => this.st(e)),
                )}`
              : nothing
          }`,
      ],
      bat.length + gone.length && [
        "batteries",
        msg("Batteries"),
        () => {
          const st = this._ui("batt", "all"),
            so = this._ui("battsort", "level"),
            kind = (e) => (gone.includes(e) ? "gone" : this.batt(this.val(e))),
            all = [...bat, ...gone],
            cnt = (k) => all.filter((e) => k === "all" || kind(e) === k).length;
          const ro = c.rooms.map((r) => r.name),
            rp = (a) => {
              const i = ro.indexOf(a);
              return i < 0 ? 99 : i;
            },
            A = (e) => this.areaName(e) ?? msg("No area"),
            N = (a, b) => this.short(a).localeCompare(this.short(b), locale()),
            L = (a, b) => (this.val(a) ?? -1) - (this.val(b) ?? -1) || N(a, b);
          const l = all
            .filter((e) => st === "all" || kind(e) === st)
            .sort(
              so === "name"
                ? N
                : so === "rom"
                  ? (a, b) => rp(A(a)) - rp(A(b)) || A(a).localeCompare(A(b), locale()) || L(a, b)
                  : so === "high"
                    ? (a, b) => L(b, a)
                    : L,
            );
          const row = (e, sub) => {
            const v = this.val(e),
              k = kind(e);
            return html`<div class="row use ${k}" style="--w:${v ?? 0}%">
              <span class="ri">${this.ic(k === "gone" ? "mdi:battery-unknown" : battery(v))}</span
              ><button class="grow" @click=${() => this.info(e)}>
                <b>${this.short(e)}</b>${sub ? html`<span>${A(e)}</span>` : nothing}<i class="meter"></i></button
              ><span class="tag">${k === "gone" ? msg("Offline") : num(v, 0) + percent()}</span>
            </div>`;
          };
          return html`<div class="narrow bt">
            <div class="filter stat" role="group" aria-label="${msg("Filter by status")}">
              ${[
                ["all", msg("All")],
                ["crit", msg("Critical")],
                ["warn", msg("Low|battery")],
                ["good", msg("OK")],
                ["gone", msg("Offline")],
              ].map(([k, n]) => html`<button class=${k} aria-pressed=${st === k} @click=${() => this._setUi("batt", k)}><em>${cnt(k)}</em>${n}</button>`)}
            </div>
            ${this.head(
              `${l.length} ${l.length === 1 ? msg("battery") : msg("batteries")}`,
              this.sortBy("battsort", so, [
                ["level", msg("Lowest level")],
                ["high", msg("Highest level")],
                ["rom", msg("Rooms")],
                ["name", msg("Name")],
              ]),
              "mdi:battery-outline",
            )}
            ${
              !l.length
                ? this.empty(msg("No batteries with this status."))
                : so === "rom"
                  ? [...new Set(l.map(A))].map(
                      (a) =>
                        html`<h3 class="lbl">${a}</h3>
                          <div class="card list">${l.filter((e) => A(e) === a).map((e) => row(e))}</div>`,
                    )
                  : html`<div class="card list">
                      ${repeat(
                        l,
                        (e) => e,
                        (e) => row(e, true),
                      )}
                    </div>`
            }
          </div>`;
        },
        () =>
          this.sorter(
            "batteries",
            [...bat, ...gone].map((e) => ({ id: e, name: this.short(e), sub: this.areaName(e) })),
          ),
      ],
      (vis.length || an.length || ad) && [
        "other",
        msg("Other"),
        () =>
          html`<div class="narrow mas">
            ${this._ord("other", vis, (g) => g.name).map(
              (g) =>
                html`<section class="u">
                  ${this.head(g.name, undefined, g.icon)}
                  <div class="card list">${this._ord("other-" + g.name, g.entities).map((e) => this.item(e))}</div>
                </section>`,
            )}
            <section class="u">
              ${an.length || ad ? this.head(msg("Added"), add(this._lb("other"), msg("Add to Other")), "mdi:playlist-plus") : nothing}${an.length ? html`<div class="card list">${this._ord("other-own", an).map((e) => this.item(e))}</div>` : ad ? html`<p class="hint">${msg("Nothing added yet. Use Add to show any entity from Home Assistant here.")}</p>` : nothing}
            </section>
          </div>`,
        () =>
          html`${
            vis.length > 0
              ? html`${this.head(msg("Groups"), undefined, "mdi:format-list-group")}${this.sorter(
                  "other",
                  this._ord("other", vis, (g) => g.name).map((g) => ({ id: g.name, name: g.name })),
                  (n) => this._saveList("other", n),
                )}`
              : nothing
          }${this._ord("other", vis, (g) => g.name)
            .filter((g) => g.entities.length > 0)
            .map(
              (g) => html`${this.head(g.name, undefined, g.icon)}${this.sortEnt("other-" + g.name, g.entities)}`,
            )}${an.length ? html`${this.head(msg("Added"), undefined, "mdi:playlist-plus")}${this.sortEnt("other-own", an, undefined, (e) => (ad ? html`<button class="rnd" aria-label="${msg("Remove {0}", this.name(e))}" @click=${() => this._label(e, this._lb("other"), false)}>${this.ic("mdi:close")}</button>` : nothing))}` : nothing}`,
      ],
      ad && [
        "admin",
        msg("Admin"),
        () =>
          html`<div class="narrow mas">
            <section class="u">
              <p class="hint lead">${msg("Only shown to administrators.")}</p>
              ${this.head(msg("Tools"), add(this._lb("admin"), msg("Add to Admin")), "mdi:tools")}${adm.length ? html`<div class="card list">${this._ord("admin", adm).map((e) => this.item(e, msg("Turn on {0}?{1}", this.name(e), /permit_join/.test(e) ? msg(" The Zigbee network will be opened to new devices.") : "")))}</div>` : html`<p class="hint">${msg("Nothing added yet. Use Add to show any entity from Home Assistant here.")}</p>`}
            </section>
            <section class="u over">
              ${this.head(msg("Overview"), undefined, "mdi:clipboard-list-outline")} ${this.sourcesList()}${this.shortcutsList()}
              ${
                dead.length
                  ? this.fold(
                      msg("Unavailable ({0})", dead.length),
                      "mdi:lan-disconnect",
                      dead.map(
                        (e) =>
                          html`<div class="row">
                            <span class="ri">${this.ic("mdi:lan-disconnect")}</span>
                            <div class="grow">
                              <b>${this.st(e) ? this.name(e) : e}</b><span>${this.st(e) ? e : msg("Does not exist in Home Assistant")}</span>
                            </div>
                          </div>`,
                      ),
                    )
                  : nothing
              }
              ${
                hid.length
                  ? this.fold(
                      msg("Hidden devices ({0})", hid.length),
                      "mdi:eye-off-outline",
                      html`<p class="hint">
                          ${msg("Hidden with the eye in Edit. Press Show to choose where a device is shown again. Nothing is hidden in Home Assistant.")}
                        </p>
                        ${hid.map((e) => this._hiddenRow(e))}`,
                    )
                  : nothing
              }
            </section>
          </div>`,
        () =>
          adm.length
            ? html`${this.head(msg("Tools"), undefined, "mdi:tools")}${this.sortEnt("admin", adm, undefined, (e) =>
                this._tagged(this._lb("admin")).includes(e)
                  ? html`<button class="rnd" aria-label="${msg("Remove {0}", this.name(e))}" @click=${() => this._label(e, this._lb("admin"), false)}>
                      ${this.ic("mdi:close")}
                    </button>`
                  : nothing,
              )}`
            : nothing,
      ],
    ]);
  }
  pRoom(r) {
    const live = (l) =>
        this._sorted(
          r,
          arr(l).filter((e) => this.ok(e)),
        ),
      ls = live(r.lights),
      cv = live(r.blinds),
      au = r.auto ?? {},
      hk =
        this.ok(this._c.main_climate) && arr(r.areaIds).some((a) => this._hass.areas?.[a]?.name === this.areaName(this._c.main_climate))
          ? this._c.main_climate
          : null,
      kl = live(r.climate),
      en = live(r.devices),
      t = this.val(r.temperature),
      h = this.val(r.humidity),
      lx = this.val(r.lux),
      ed = this._edit;
    const list = (l, f) => html`<div class="card list">${repeat(l, (e) => e, f)}</div>`;
    const sk = this._sorted(r, au.security),
      ap = live(au.appliances),
      se = this._sorted(r, au.sensors),
      me = live(au.media),
      ka = live(au.cameras);
    const large = this._size === "l";
    const S = {
      lights: ls.length && [
        msg("Lights"),
        ls,
        () =>
          html`<div class="lights ${large ? "rl" : ""}">
            ${repeat(
              ls,
              (e) => e,
              (e) => this.light(e),
            )}
          </div>`,
        () =>
          html`<button
            class="tog"
            role="switch"
            aria-checked=${!!this.on(ls).length}
            aria-label="${msg("All lights in {0}", r.name)}"
            @click=${() => this.toggleLights(ls)}
          >
            ${KNOB}
          </button>`,
      ],
      heating: (kl.length || hk) && [
        msg("Heating"),
        kl,
        () =>
          this._size === "l"
            ? (this._loadHeat([hk, ...kl].filter(Boolean)),
              html`<div class="vk en">
                  ${[hk, ...kl].filter(Boolean).map((e) => this.heatCard(e, this._ownName(e), e === hk ? msg("Main heating") : r.name))}
                </div>
                ${this.heatLegend()}`)
            : html`<div class="stack">
                ${hk ? this.dial(hk) : nothing}${kl.length ? list(kl, (e) => this.heater(e, /varmekab|gulvvarme|floor heating|heating cable/i.test(this._ownName(e)), this._ownName(e))) : nothing}
              </div>`,
      ],
      shades: cv.length && [
        msg("Shades"),
        cv,
        () => (large ? html`<div class="gg rg">${cv.map((e) => this.blindTile(e, this._ownName(e)))}</div>` : list(cv, (e) => this.cover(e))),
      ],
      security: sk.length && [
        msg("Doors and security"),
        sk,
        () => (large ? this.tiles(sk, (e) => this.safetyTile(r, e)) : list(sk, (e) => this.safetyRow(r, e))),
      ],
      appliances: ap.length && [msg("Appliances"), ap, () => (this._size === "l" ? this.applianceTiles(r, ap) : list(ap, (e) => this.appliance(r, e)))],
      sensors: se.length && [msg("Sensors"), se, () => (large ? this.tiles(se, (e) => this.sensorTile(r, e)) : list(se, (e) => this.sensorRow(r, e)))],
      media: me.length && [
        msg("Audio and video"),
        me,
        () =>
          large
            ? this.tiles(me, (e) => this.playerTile(r, e))
            : (() => {
                const sp = me.filter((e) => ["playing", "paused"].includes(this.st(e).state)),
                  ro = me.filter((e) => !sp.includes(e));
                return html`${sp.length ? html`<div class="fg compact">${sp.map((e) => this.playerTile(r, e))}</div>` : nothing}${ro.length ? list(ro, (e) => this.player(r, e)) : nothing}`;
              })(),
      ],
      cameras: ka.length && [
        msg("Camera"),
        ka,
        () =>
          html`<div class="cams">
            ${ka.map((e) => html`<button class="cam" @click=${() => this.info(e)}><img src=${this.st(e).attributes.entity_picture ?? ""} alt="" loading="lazy" /><span>${this.name(e)}</span></button>`)}
          </div>`,
      ],
      devices: en.length && [msg("Devices"), en, () => list(en, (e) => (/^(input_)?select\./.test(e) ? this.choice(e) : this.item(e)))],
      trend: (t != null || h != null) && [
        msg("Trend"),
        [],
        () => this.climate(r),
        () =>
          html`<div class="filter mini" role="group" aria-label="${msg("Period")}">
            ${[
              ["d", msg("24 h")],
              ["u", msg("7 d")],
            ].map(([k, l]) => html`<button aria-pressed=${this._range === k} @click=${() => this._setRange(k, [r.temperature, r.humidity])}>${l}</button>`)}
          </div>`,
      ],
    };
    const own = this._withOwnGroups("", "room-" + r.name, [["main"]]).map((g) => g[4] ?? g[0]);
    for (const x of own) if (x !== "main") S[x.id] = [x.name || msg("Section"), [], () => nothing, null, x];
    const all = own.flatMap((x) => (x === "main" ? Object.keys(S).filter((k) => !S[k]?.[4]) : [x.id])),
      o = arr(this._pref?.roomPrefs?.[r.name]?.sections).filter((k) => all.includes(k)),
      full = [...o];
    all.forEach((k, i) => {
      if (!full.includes(k)) full.splice(i ? full.indexOf(all[i - 1]) + 1 : 0, 0, k);
    });
    const offKeys = arr(this._pref?.roomPrefs?.[r.name]?.off),
      keys = full.filter((k) => S[k] && (ed || !offKeys.includes(k)));
    const arrows = (n, i, len, go) =>
      html`<div class="seg">
        <button aria-label="${msg("Move {0} up", n)}" ?disabled=${i === 0} @click=${() => go(-1)}>${this.ic("mdi:chevron-up")}</button
        ><button aria-label="${msg("Move {0} down", n)}" ?disabled=${i === len - 1} @click=${() => go(1)}>${this.ic("mdi:chevron-down")}</button>
      </div>`;
    const facts = [
      [r.temperature, t, "mdi:thermometer", (v) => num(v) + "°", msg("Temperature")],
      [r.humidity, h, "mdi:water-percent", (v) => num(v, 0) + percent(), msg("Humidity")],
      [r.lux, lx, "mdi:brightness-5", (v) => num(v, 0) + " lux", msg("Brightness outside")],
    ].filter((x) => x[1] != null);
    return html`<header class="rh">
        <button
          class="rnd"
          aria-label="${msg("Back")}"
          @click=${() => {
            this._edit = false;
            this._go(this._tab);
          }}
        >
          ${this.ic("mdi:chevron-left")}
        </button>
        <div class="grow">
          <h1>${r.name}</h1>
          ${facts.length ? html`<div class="sum">${facts.map(([e, v, i, f, n]) => html`<button aria-label="${n} ${f(v)}" @click=${() => this.info(e)}>${this.ic(i)}${f(v)}</button>`)}</div>` : nothing}
        </div>
        ${this.corner()}
      </header>
      ${this.withOwn(
        "room-" + r.name,
        html`<div class=${ed ? "" : "mas"}>
            ${repeat(
              keys,
              (k) => k,
              (k, i) => {
                const [n, l, view, extra, mine] = S[k];
                if (mine && !ed) return this.ownSection(mine);
                const tools =
                  ed &&
                  html`<div class="tools">
                    ${arrows(n, i, keys.length, (d) => this._roomPref(r, { sections: this._move(keys, i, d) }))}<button
                      class="tog"
                      role="switch"
                      aria-checked=${!offKeys.includes(k)}
                      aria-label="${msg("Show {0}", n)}"
                      @click=${() => this._roomPref(r, { off: offKeys.includes(k) ? offKeys.filter((x) => x !== k) : [...offKeys, k] })}
                    >
                      ${KNOB}
                    </button>
                  </div>`;
                if (mine) return this.ownBlock(mine, tools);
                return ed
                  ? html`${this.head(n, tools)}${
                      l.length
                        ? this.sorter(
                            "room-" + r.name + k,
                            l.map((e) => ({ id: e, name: this._roomName(r, e) })),
                            (n) => this._saveIn(r, n),
                            (e) =>
                              k === "devices" && (this._pref?.shown?.[e] || (this.admin && this._tagged(this._lb("show")).includes(e)))
                                ? html`<button
                                    class="rnd"
                                    aria-label="${msg("Remove")} ${this.name(e)}"
                                    @click=${() => (this._pref?.shown?.[e] ? this._show(e, false) : this._label(e, this._lb("show"), false))}
                                  >
                                    ${this.ic("mdi:close")}
                                  </button>`
                                : nothing,
                          )
                        : nothing
                    }`
                  : html`<section class="u">${this.head(n, extra?.())}${view()}</section>`;
              },
            )}
          </div>
          ${ed && arr(r.areaIds).length ? html`${this.notShown(r)}<button class="pill add wide" @click=${() => (this._pick = { rooms: r })}>${this.ic("mdi:plus")}${msg("Add device")}</button>` : nothing}`,
      )}`;
  }
  render() {
    if (!this._hass || !this._c) return nothing;
    this._seen = new Set();
    // The menu follows the whole house, and the page only what is shown there
    this._c = this._full ?? this._c;
    const tabs = this._tabs();
    this._c = this._scope();
    const r = this._room && this._c.rooms.find((x) => x.name === this._room);
    if (this._pick?.rooms && r) this._pick.rooms = r;
    const page = r
      ? this.pRoom(r)
      : {
          weather: () => this.pWeather(),
          robot: () => this.pRobot(),
          home: () => this.pHome(),
          lights: () => this.pLights(),
          climate: () => this.pClimate(),
          energy: () => this.pEnergy(),
          security: () => this.pSecurity(),
          more: () => this.pMore(),
        }[this._tab]();
    return html`<div class="app">
        <nav aria-label="${msg("Main menu")}">
          ${tabs.map(([k, l, i]) => html`<button aria-current=${!r && (["weather", "robot"].includes(this._tab) ? "home" : this._tab) === k ? "page" : nothing} @click=${() => this._go(k)}>${this.ic(i)}<span>${l}</span></button>`)}
        </nav>
        <main>${page}</main>
      </div>
      ${this.applianceDialog()}${this.climateDialog()}${this.overrideDialog()}${this.hiddenDialog()}${this.linkDialog()}${this.placesDialog()}
      ${
        this._ask
          ? html`<div class="scrim" @click=${() => (this._ask = null)}>
              <div class="dlg" role="alertdialog" aria-modal="true" aria-label=${this._ask.text} @click=${(e) => e.stopPropagation()}>
                <p>${this._ask.text}</p>
                <div>
                  <button class="pill" @click=${() => (this._ask = null)}>${msg("Cancel")}</button
                  ><button
                    class="pill pri"
                    @click=${() => {
                      const a = this._ask;
                      this._ask = null;
                      a.run();
                    }}
                  >
                    ${this._ask.label}
                  </button>
                </div>
              </div>
            </div>`
          : nothing
      }${this.picker()}${this.wasteDialog()}${this.mailDialog()}${this.monthDialog()}${this.alertDialog()}${this.lookDialog()}${
        this._msg
          ? html`<div class="toast" role="status">
              ${this._msg}${
                this._more
                  ? html`<button
                      @click=${() => {
                        const run = this._more[1];
                        this._msg = this._undo = this._more = null;
                        run();
                      }}
                    >
                      ${this._more[0]}
                    </button>`
                  : nothing
              }${
                this._undo
                  ? html`<button
                      @click=${() => {
                        const u = this._undo;
                        this._msg = null;
                        this._undo = null;
                        u();
                      }}
                    >
                      ${msg("Undo")}
                    </button>`
                  : nothing
              }
            </div>`
          : nothing
      }`;
  }

  static styles = styles;
}

if (!customElements.get("husly-dashboard")) customElements.define("husly-dashboard", HuslyDashboard);

window.customCards = window.customCards || [];

window.customCards.push({
  type: "husly-dashboard",
  name: "Husly",
  description: "A complete home dashboard that builds itself from your areas",
  documentationURL: "https://github.com/OnlyDrey/husly",
});
