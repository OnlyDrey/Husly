# AGENTS.md

Instructions for coding agents, and a map of the project for people. User documentation is in `README.md` and `docs/`.

## What Husly is

A dashboard for Home Assistant in one custom card, `custom:husly-dashboard`, written in Lit and shipped as the single file `dist/husly.js` through HACS. It finds rooms and devices on its own. The goal is that nobody needs to build ordinary Lovelace pages when they have Husly.

## Principles

These decide most questions. When a change conflicts with one of them, change the solution, not the principle.

1. **Anyone should be able to use it.** Never build something that only fits one house, brand, language or naming habit. When someone asks for support for a particular device, find the general need behind it. A cat flap with four modes became "anything can be placed among the locks, and you choose which states count as unlocked".
2. **Husly suggests, the person decides.** Automatic choices are starting points. Each one must be visible and possible to change in Edit, without YAML.
3. **No hidden rules.** If the code leaves something out, it must be listed in the interface with a way to show it: **Not shown** in rooms and on Security, **Hidden** under the profile picture, **Sources** under Admin. The only exceptions are what Home Assistant itself marks as hidden, diagnostic or configuration, and those can still be found with **Add device**.
4. **Prefer what Home Assistant knows.** Use domain, `device_class`, `entity_category`, areas, floors, labels and the registries. A name or an entity ID may only affect a suggestion, such as an icon or the initial position of a switch, never whether something can be used.
5. **One way of doing things.** Locks, doors, lights and shades are hidden, moved, renamed and counted in the same way. Extend the shared mechanism before you add a new one.
6. **Phone first, and desktop must not cost anything on the phone.** The reverse also applies.
7. **Never control anything by surprise.** Unlocking, opening doors, disarming, and turning off many things ask first. "All" buttons leave awnings and screens alone, because of wind.
8. **No secrets and no real homes in the repository.** No tokens, addresses, names of people, or entity IDs from a real house, also not in tests, screenshots, commit messages or examples. The demo house is invented.

## Commands

```sh
npm ci
npm run demo         # http://localhost:8098/demo.html, rebuilds when a file changes
npm run lint
npm test             # needs the demo running, and Chromium
npm run build        # writes dist/husly.js
npm run screenshots  # updates docs/images, needs the demo running
npx prettier --write src test dev/demo.js
```

- Set `CHROME=/path/to/chrome` to use a browser that is installed. Set `NO_PROXY=localhost` if the environment has a proxy.
- `test/smoke.mjs` opens 440 pages and takes several minutes. Run `test/actions.mjs` while you work, and both before you push.
- Options for the demo go in the address: `demo.html?theme=dark&lang=nb&guest=1&bare=1#security/status`. `system={json}` sets the shared preferences. All options are in `docs/development.md`.

## Before you push

1. `npx prettier --write src test dev/demo.js` and `npm run lint` without errors.
2. `node test/translations.cjs` prints `missing [] unused []`.
3. New behaviour has a check in `test/actions.mjs`. New kinds of devices are added to `dev/demo.js`.
4. Look at the result in a screenshot at 393 px and at 1440 px, with `lang=nb` too, since Norwegian texts are often longer.
5. `CHANGELOG.md` and `docs/` are updated.
6. `npm run build`, and `dist/husly.js` is in the same commit as the source. CI fails if they differ.

GitHub Actions runs the HACS validation, lint, build and all tests on every push.

## Files

| File | Content |
| --- | --- |
| `src/card.js` | The card: finding devices, preferences, pages and dialogs |
| `src/draft.js` | Keeps what is being edited when the page is loaded again. The same file as in Havn. New dialogs are added to the list of fields in the constructor of the card |
| `src/tables.js` | Names, icons, device classes, patterns, the `hit` and `arr` helpers, and Norwegian rates |
| `src/styles.js` | All CSS. Later rules win, so look for an existing rule before you add one |
| `src/i18n/index.js` | `msg`, language, currency and clock |
| `src/i18n/nb.js` | Norwegian. The English text is the key |
| `dev/demo.js` | The demo house and a small replacement for Home Assistant. `callService` only records the call, it does not change the state |
| `test/actions.mjs` | Taps through the demo and checks service calls and stored preferences |
| `test/smoke.mjs` | All pages in several sizes, themes and languages |

## How it works

**From Home Assistant to a page**

1. `setConfig` stores the YAML as `_base`.
2. `_withSources` adds the sources chosen under Admin, and `_visible` removes what is hidden everywhere.
3. `_resolve` finds rooms and devices and fills in what the configuration lacks. `_auto` sorts what is left in each room. The result is `_full`.
4. `render` sets `_c` to `_scope()`, which is `_full` without what is hidden on the open page. **Read from `_c` in pages, and from `_full` when the whole house matters.**

`_rebuild` runs the chain again. `_mergePref` decides which preferences trigger it. A new preference that changes what is found must be added there.

Order of precedence: Edit, then YAML, then what is found.

**Preferences**

Everything done in Edit is stored in Home Assistant with `frontend/set_system_data` for administrators, and `frontend/set_user_data` for others, who only store what they have made different. The key is `husly`. Read `this._pref` and write with `this._setPref({ key: value })`. Open screens are updated at once.

| Key | Content |
| --- | --- |
| `overrides` | `{entity: {name, icon, room}}` |
| `energy` | `{contracts: [{from, scheme, supplier, markup, fixed}], grid_tariffs: [{from, name, energy, tiers}], rates: [{from, tax, fee, threshold, norgespris}]}`. Everything with a price is looked up by date (`contractAt(d)`, `grid(d)`, `rate(d)`), never only the newest. The old `scheme`, `markup` and `fixed` directly under `energy` are read as a contract without a date |
| `hidden` | `{entity: true}` everywhere, or a list of places: `home`, `lights`, `climate`, `energy`, `security`, `more`, `room` |
| `shown` | `{entity: true}` for something Husly would leave out |
| `hiddenRooms`, `roomIcons`, `roomPrefs` | Rooms: hidden, icons, sections and order |
| `rooms`, `lister` | Order of rooms, and of lists by name. Names ending in `-own` are devices that were added |
| `sections`, `headings` | Own sections, and changed names and icons of headings |
| `alertsOff` | Alert types and devices that are left out on Home |
| `counts` | `{entity: [states]}` that count as unlocked |
| `indoor`, `outdoor` | `{entity: bool}` for "Turn off indoors" and outdoor shades |
| `numbers` | `{entity: "field" or "step"}` |
| `belongs` | `{plug: {to: entity, control: bool}}` for a plug that measures another device. Read it with `_link(e)` and `_isLinked(e)` |
| `sources` | `{key: entity}` for weather, temperature, price, usage, main heating and mail |
| `shortcuts` | What is shown in the menu, in order: the id of a page in `_linkGroups()`, or `{id, name, icon, url}` for an own shortcut. Read them with `_shortcuts()` |

People have these stored. Never change the meaning of a key without reading the old form too.

**Building blocks to reuse**

| Need | Use |
| --- | --- |
| One row for any entity | `anyRow(e)` |
| A select as buttons | `choice(e)` |
| Name, name without the room, room | `name(e)`, `short(e)`, `areaName(e)` |
| State if available, number, watts | `ok(e)`, `val(e)`, `_w(e)` |
| A list that can be sorted and hidden | `sortEnt(key, list)`, and `_ord(key, list)` to read the order |
| Several groups that can be moved | `groupEdit`, with own sections included through `_withOwnGroups`. Add the page to `_isGrouped` |
| A closed section, a switch for each device | `fold`, `choices` |
| Choose an entity | `this._pick = { title, ids, run, single, hint }` |
| Ask first, tell what happened | `ask(text, label, run)`, `_toast(text, error, undo)` |
| Call a service | `call(domain, service, data, entity)` |

## Conventions

- Everything in the repository is in English: code, comments, configuration keys, documentation and commit messages.
- Plain language in the interface: say what happens, not how it is built. Sentence case, no exclamation marks.
- Every text goes through `msg("Text {0}", value)`, also `aria-label`. Use whole sentences with placeholders, never put sentences together from parts. `Open|verb` separates two meanings of the same English word.
- `{sub}` is a unit, such as øre, and must stand alone in a text.
- Every button has a name for screen readers, touch targets are at least 40 px, and state is never shown with color alone.
- A device is shown as its name with the room below. When the room is given by the page, leave it out.
- Dialogs with a text field use `class="scrim top"`, so the keyboard on a phone does not cover them.
- Comments explain why, not what.
- No new dependencies in the shipped file without a very good reason. It works without an internet connection.

## Things that have gone wrong before

- `_hass.states` can lack the registry entry, and `entities[e]` can lack a device. Helpers and YAML entities often have neither.
- `hass.entities[e].hidden` is Home Assistant's own hiding, and `this._pref.hidden` is Husly's. Both apply.
- Devices can be unavailable when Home Assistant starts, so do not decide once and for all from a state.
- Several devices often have the same name in different rooms. Always show the room.
- One device can have several entities of the same kind, such as camera streams, outlets or locks. Do not pick the first one silently.
- Power is measured in both W and kW. Use `_w(e)`.
- One appliance can be two devices, itself and the plug it is connected to. Let the person link them instead of matching names.
- `ha-icon` has another baseline in Home Assistant than in the demo. Align an icon in a line of text with `vertical-align: middle`.
- `position: fixed` and the keyboard: see `_onView`, which measures the part of the screen that is free.
- Kiosk mode must be undone when the card is removed, or other dashboards lose their header.

## Testing in a real Home Assistant

The demo does not cover preferences on a server, live updates between screens, users without administrator rights, kiosk mode or Home Assistant's icon picker. When a change touches these, run an instance:

```sh
python3 -m venv ha && ha/bin/pip install homeassistant
mkdir -p config/www && cp dist/husly.js config/www/
ha/bin/hass -c config
```

Add `/local/husly.js` as a JavaScript module under **Settings > Dashboards > Resources**, and a dashboard with `type: custom:husly-dashboard`. Keep the instance outside the repository.

## Releases

HACS shows the latest GitHub release, and follows `main` as long as there are none. Versions follow semantic versioning, and the steps are in `docs/development.md`. A release is made by the owner of the repository. Do not publish one, or change tags, without being asked.
