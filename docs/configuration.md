# Configuration

Everything is optional. Start with nothing, and add an option only when what Husly finds is wrong or missing.

```yaml
type: custom:husly-dashboard
main_climate: climate.living_room
power: sensor.house_power
```

"Automatic" below means that Husly finds it when the option is left out. See [what is found automatically](customization.md#what-is-found-automatically).

## General

| Option | Default | Description |
| --- | --- | --- |
| `theme` | `auto` | `auto` follows Home Assistant. `dark` or `light` is fixed |
| `language` | from your profile | `en` or `nb`. Use this if Home Assistant is in another language than you want here |
| `kiosk` | `false` | Hide the header and sidebar of Home Assistant. See [Full screen](#full-screen) |
| `edit` | `all` | `admin` lets only administrators edit. Otherwise other users can change their own view |
| `outdoor_temperature` | none | Sensor or weather entity used for outdoor temperature. The weather entity that is shown is used otherwise |
| `weather` | automatic | Weather entity |
| `night_from` | `21` | Hour from which "Turn off indoors" is shown on Home, until 04:00 |
| `humidity_limit` | `65` | Humidity in percent that is marked as high |
| `battery_threshold` | `20` | Percent that counts as low |
| `battery_critical` | `5` | Percent that counts as critical |

## Full screen

Husly has its own menu, so the header and sidebar of Home Assistant are not needed while it is open. Hiding them is optional, and no other add-on is required.

| Value | Effect |
| --- | --- |
| `false` | Nothing is hidden |
| `true` | The header and the sidebar are hidden |
| `header` | Only the header is hidden |
| `sidebar` | Only the sidebar is hidden |
| `input_boolean.kiosk_mode` | Both are hidden while this entity is on. Any entity that is `on` or `off` works |

```yaml
type: custom:husly-dashboard
kiosk: true
```

This only applies while Husly is open. Press your picture at the top right of Home to open the sidebar, settings or YAML editor. The header comes back while the dashboard is being edited.

Do you use [Kiosk Mode](https://github.com/NemesisRE/kiosk-mode) from HACS? It works together with Husly, but is only needed for things Husly does not do, such as different rules per user.

## Security

| Option | Default | Description |
| --- | --- | --- |
| `alarm` | automatic | Alarm panel. Only the modes it supports are shown |
| `locks` | automatic | List of locks |
| `garage_door` | automatic | Cover for the garage door |
| `doors` | automatic | Doors and windows to always include. Others are still found |
| `cameras` | automatic | Cameras to use, for instance to choose one stream for a device. The other streams from that device are then left out, and other cameras are still found |

If an alarm needs a code, Husly opens the dialog in Home Assistant so you can type it there.

## Climate

| Option | Default | Description |
| --- | --- | --- |
| `main_climate` | automatic | Heat pump or other main heating |
| `heat_pump_modes` | `[off, heat_cool, auto, heat, cool]` | Modes to show, in this order. Modes the device does not have are left out |
| `outdoor_covers` | names with awning, pergola, zipscreen or markise | Covers that are outdoors. They are shown on their own and are not part of "Open all" |
| `blind_partial` | `75` | Percent "Open all" opens to with one tap. Three taps open fully |

## Lights

| Option | Default | Description |
| --- | --- | --- |
| `light_exceptions` | outdoor and Christmas lights | Areas, room names or lights that "Turn off indoors" leaves on. Replaces the default |

## Energy

Explained in [Energy](energy.md).

| Option | Default | Description |
| --- | --- | --- |
| `electricity_price` | automatic | Price sensor |
| `power` | automatic | Power for the whole house, in W or kW |
| `meter` | automatic | Start of the sensor names from a meter reader |
| `devices` | automatic | List of devices with `name`, `icon`, `switch`, `power`, `watt` and `confirm` |
| `grid_tariffs` | none | List with `from`, `name`, `energy` and `tiers` |
| `price_override` | none | Automation that controls devices by price |

## Home and More

| Option | Default | Description |
| --- | --- | --- |
| `quick_actions` | none | Buttons on Home |
| `modes` | none | `input_boolean` and `input_select` that your automations use |
| `maintenance` | none | `input_datetime` with the date something was last done |
| `other` | none | Groups of other entities under More > Other |
| `admin` | none | Entities under More > Admin, for administrators only |
| `mail` | automatic | The sensor ending in `_next_relative` from the Posten integration |
| `pickups` | none | Binary sensors that are on when waste is collected. Not needed with Min Renovasjon |
| `vacuum` | all | Vacuums to include |
| `media` | all | Media players in "Now playing" |
| `batteries` | all | Battery sensors to include |

```yaml
quick_actions:
  - name: Good night
    icon: mdi:weather-night
    entity: script.good_night
    from: 20        # shown from this hour
    to: 2           # until this hour, can pass midnight
other:
  - name: Printer
    icon: mdi:printer
    entities:
      - sensor.printer_black
      - switch.printer
```

## Rooms

| Option | Default | Description |
| --- | --- | --- |
| `auto_rooms` | `true` | Make a room of every area. With `false`, only `rooms` is used |
| `exclude_areas` | none | Areas that should not be rooms |
| `room_order` | by floor and name | Room names in the order you want. Edit does the same |
| `rooms` | none | Rooms you want to change or add |

Each room in `rooms` can have:

| Field | Description |
| --- | --- |
| `name` | Required. If it is the same as an area, the rest of the room is filled in automatically |
| `areas` | Areas that make up the room, when the name is different or several areas belong together |
| `label` | Label whose devices make up the room, across areas |
| `icon` | Icon |
| `temperature`, `humidity`, `lux` | Sensors |
| `lights`, `blinds`, `climate`, `devices` | Lists of entities |
| `months` | Months the room is shown, such as `[12, 1]` |

```yaml
rooms:
  - name: Living room
    temperature: sensor.living_room_temperature
  - name: Basement
    areas: [Basement hall, Storage]
  - name: Christmas
    label: christmas_lights
    icon: mdi:pine-tree
    months: [12, 1]
```

## Names and hiding

| Option | Description |
| --- | --- |
| `names` | Names used only in Husly |
| `hide` | Entities to leave out |
| `number_fields` | Numbers to show as an input field instead of plus and minus. Those with the display mode "input field" in Home Assistant are already, and each one can be changed in Edit |

```yaml
names:
  binary_sensor.contact_12: Kitchen window
hide:
  - sensor.*_test_*
```

Edit does the same without YAML, and wins over it. Icons are set in Edit.

## Labels

Use your own label names instead of `husly_hide` and so on. The values are label IDs.

```yaml
labels:
  hide: dashboard_hide
  show: dashboard_show
```

The names are `hide`, `show`, `door`, `mode`, `other`, `admin` and `christmas`. They are described under [Customize](customization.md#labels).

## Patterns

`doors`, `cameras`, `batteries`, `media`, `vacuum`, `pickups`, `hide`, `outdoor_covers` and `number_fields` accept `*`, as in `binary_sensor.*_door`.
