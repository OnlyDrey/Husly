# Customize

Husly decides what to show in this order. The first one that says something wins:

1. What you change in the dashboard with **Edit**
2. The YAML configuration
3. Labels, areas and device types in Home Assistant

## What is found automatically

| Shown | Found by |
| --- | --- |
| Rooms | Areas with at least one device Husly can show |
| Floors | Floors in Home Assistant |
| Temperature and humidity | A device in the room that measures both |
| Lights, blinds, heaters | Domain and area |
| Heat pump | The first climate entity that can also cool |
| Doors and windows | Binary sensors with the class door, window, opening or garage door. Doors in appliances and locks are left out |
| Alarm, locks, garage door | The first alarm panel, all locks with an area, the first cover of the class garage |
| Smoke, water, gas and carbon monoxide | Binary sensors with those classes |
| Cameras | One stream per device |
| Appliances | Devices that report a program state, such as Home Connect, and switches that measure power |
| Vacuum | Vacuum entities and the settings on the same device |
| Batteries | Sensors with the class battery |
| Weather | The first weather entity |
| Electricity price | The first sensor with hourly prices in the attribute `raw_today` |

Hidden entities, diagnostics and settings are left out.

## Edit

Press **Edit** on any page. It only affects this dashboard, never your devices.

![Editing a room](images/edit.png)

- **Order:** drag the handle or use the arrows. Rooms, sections, devices and floors can all be sorted.
- **Name and room:** press the pencil next to a device. Leave the name empty to go back to the automatic one. A device can be moved to another room without changing its area.
- **Hide:** press the eye. Hidden devices are listed under **More > Admin**, where you can show them again.
- **Add device:** at the bottom of a room, to show something Husly skipped.
- **Home:** choose which sections to show and their order. The heat pump and the vacuum are off on Home until you turn them on.

Changes made by an administrator apply to everyone. Other users can sort and choose sections for themselves. From their first change, they keep their own setup.

Hiding and adding use labels in Home Assistant, so only administrators can do that.

## Labels

You can also set these labels yourself in Home Assistant, on an entity or on a whole device. Husly creates them the first time they are needed.

| Label | Effect |
| --- | --- |
| `husly_hide` | Never shown. Also works on an area |
| `husly_show` | Shown in its room even though Husly would skip it |
| `husly_door` | Counts as a door that should be closed |
| `husly_mode` | Shown under More > Mode |
| `husly_other` | Shown under More > Other |
| `husly_admin` | Shown under More > Admin, for administrators only |
| `husly_christmas` | Stays on when you press "Turn off indoors" |

Do you already have labels with other names? Point to them with [`labels`](configuration.md#labels).

## Links to a page

The address follows the page, so a notification can open the right place:

```yaml
action: notify.mobile_app_phone
data:
  message: The kitchen window is open
  data:
    url: /husly-home/home#security/status
    clickAction: /husly-home/home#security/status
```

Pages: `home`, `lights`, `climate/heating`, `climate/indoor`, `climate/shades`, `energy/price`, `energy/usage`, `energy/contract`, `security/status`, `security/doors`, `security/detectors`, `security/cameras`, `more/mode`, `more/maintenance`, `more/batteries`, `more/other`, `more/admin`, `weather`, `robot` and `room-<name>`.
