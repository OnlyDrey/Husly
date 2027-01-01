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
| Doors and windows | Binary sensors with the class door, window, opening or garage door. Contact sensors in locks count too. Doors in appliances are shown with the appliance |
| Alarm, locks, garage doors | All alarm panels, locks, and covers of the class garage, gate or door |
| Smoke, water, gas and carbon monoxide | Binary sensors with those classes |
| Cameras | All camera entities with an area. A camera with several streams, such as one clear and one fluent, shows all of them until you hide the ones you do not need |
| Appliances | Devices that report a program state, such as Home Connect, and switches that measure power |
| Vacuum | Vacuum entities and the settings on the same device |
| Batteries | Sensors with the class battery |
| Weather | The first weather entity |
| Electricity price | The first sensor with hourly prices in the attribute `raw_today` |

Entities that are hidden in Home Assistant, diagnostics and settings are left out.

Anything can be placed among the locks: edit **Security** and press **Add device** under Locks. A helper or a device with several modes, such as a pet door with open, in only, out only and closed, gets a button for each mode. It is also shown in its room. Press its name in Edit to choose which states count as unlocked in the alert on Home. None do until you choose.

Husly suggests, and you decide. Nothing else is left out without being visible in Edit:

| Suggestion | Where to change it |
| --- | --- |
| A room shows the main thing about each device, so motion from a camera or extra switches on a heat pump are left out | Edit the room > **Not shown** |
| Doors in appliances, and sensors without a device, are not doors | Edit **Security > Doors** > **Not shown** |
| Outdoor and Christmas lights are not part of "Turn off indoors" | Edit **Lights** > **Turn off indoors** |
| Awnings and screens are outdoors | Edit **Climate > Shades** > **Outdoors** |
| Which sensors the weather, temperature, price, usage and mail come from | **More > Admin > Sources** |
| Heat pump and vacuum are not on Home | Edit **Home** > **Sections** |

## The level of a room

The level on a room is the average of the lights that can be dimmed, and a light that is off counts as 0%. A room with one light at 100% and one that is off shows 50%. Lamps that can only be on or off do not count. When they are the only ones that are on, the room shows **On**.

Drag the room sideways to dim it. The lights that are on change first. The others are only turned on when those are not enough for the level you chose. Drag all the way down to turn everything off.

## Edit

Press the pencil next to your picture at the top right. It is on every page that can be edited. Nothing you do in Edit changes your devices or their names in Home Assistant.

You can leave Husly while you edit, for example to copy an address. What you have typed is kept on your device for 30 minutes.

![Editing a room](images/edit.png)

| You want to | Do this |
| --- | --- |
| Sort | Drag the handle or use the arrows. Works for rooms, floors, sections and devices |
| Hide a device or a room | Press the crossed-out eye |
| Hide a whole section in a room | Use the switch next to its heading |
| Hide a device on some pages only | Press the crossed-out eye and then **Choose pages** in the message |
| Show it again, everywhere or on some pages | Your picture > **Hidden** > **Show** |
| Change name, icon or room of a device | Press its name |
| Change name or icon of a section | Press the pencil next to the heading |
| Change the icon of a room | Edit Home and press the name of the room. The name itself comes from the area |
| Add a section with any devices | **Add section** at the bottom of the page |
| Choose what is on Home | Edit Home and use the switches under **Sections** |
| Silence a type of alert on Home | Edit Home and use the switches under **Alerts** |
| Choose which devices an alert includes | Press the alert on Home and then **Choose devices**, or press the type under **Alerts** while editing Home |
| Move a group, such as the alarm above the locks or outdoor shades below the blinds | Edit the page and use the arrows next to the heading |

Hidden devices are also listed under **More > Admin**, together with the ones that are only shown on some pages. A device can be shown on Home, on the page for its type and in its room, each on its own. What is hidden on Home is not counted in the alerts there either. Hiding works the same way whether a device was found automatically or is in the YAML configuration. A hidden room is left out everywhere, together with its lights, blinds and heating, also from "Turn off indoors" and "Open all". Its locks, doors and detectors stay on Security until you hide them there.

All alerts can be turned off, also for smoke, water, gas and a triggered alarm. Husly asks first for those, since it will no longer warn you on Home.

### Own sections

Every page except Weather and the vacuum can have your own sections, with any entity from Home Assistant: lights, switches, sensors, locks, scenes, cameras, dates and so on. Each device gets the controls that fit its type. An `input_datetime` with a date becomes a task with a **Done** button.

In rooms, on Home, on Security and among the shades, own sections are moved together with the other groups. On other pages they are placed before or after the rest.

### Numbers

A number is shown as an input field or with plus and minus, the way it is set up in Home Assistant. To change it here, press its name in Edit and choose under **Shown as**.

### A plug that measures an appliance

A dishwasher can be in Home Assistant twice: as the dishwasher, and as the smart plug that measures it. Edit the room, press the name of the plug, and choose the dishwasher under **Measures the power of**. The plug is then shown as part of the dishwasher, which gets its power and usage, and it has the name of the dishwasher under Usage. The switch is left out, so that nobody turns off a running machine by accident, unless you turn on **Show the switch of the plug**.

To separate them again, press the name of the dishwasher and choose **Nothing** under **Power is measured by**. This also works for a TV, a pump or anything else among the appliances or audio and video.

### The menu under your picture

Notifications, the sidebar and settings are always there. Administrators also see **Updates** when there are any.

Administrators choose the shortcuts for everyone with **Change shortcuts** in the menu, which opens **More > Admin > Shortcuts in the menu**:

- **Pages in groups.** Dashboards, apps and integrations, and the other pages in the sidebar are found automatically. Below them are the pages in the settings of Home Assistant, such as Devices, Helpers, Automations, Logs and the developer tools.
- **Your own.** Press **Add your own shortcut** and give it a name, an icon and an address. The address can be a page in Home Assistant, such as `/config/devices/dashboard?domain=mqtt`, or a web address, which opens in a new tab.
- **Order.** Drag the chosen shortcuts, or use the arrows. Press the cross to remove one.

Each user only sees the pages they have access to. Another dashboard is a shortcut like any other, so two dashboards can link to each other.

### Where changes are stored

Changes are stored in Home Assistant, not in the browser. They are the same on all your devices, show up at once on screens that are already open, and are part of the Home Assistant backup (`.storage/frontend.system_data` and `.storage/frontend.user_data_*`).

| Who | What happens |
| --- | --- |
| Administrator | Changes the shared setup for everyone |
| Other users | Change only what they see themselves. Everything they have not changed follows the shared setup |

Set `edit: admin` on the card if only administrators should be able to edit.

Two small choices are remembered per browser: how Usage and Batteries are sorted, and which batteries are shown.

## Labels

Labels are an alternative to Edit, set in Home Assistant on an entity or on a whole device. Husly creates the ones it needs when you use **Add** under More, or **Add device** in a room.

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
