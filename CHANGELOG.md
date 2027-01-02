# Changelog

## 1.1.0

- Own sections on every page, with any entity from Home Assistant.
- Hide anything in Edit, also rooms, locks and other devices that were found automatically. Your picture > Hidden shows them again.
- Change icons on devices, rooms and sections, and the names of sections.
- Alerts on Home are counted by type, such as "2 doors open". Press one to see and control exactly those devices, and to choose which devices it should include.
- Security is divided into alarm, locks and garage door, and each group can be moved.
- Blinds and outdoor shades are groups that can be moved, and show which room they are in.
- Contact sensors in locks are included among the doors, and doors and locks show which room they are in.
- Your picture with the menu is in the same place on every page. The pencil next to it edits the page. The menu starts with your profile, followed by Home Assistant and Husly. Administrators see how many updates are waiting.
- Shortcuts in the menu under your picture, chosen under **More > Admin > Shortcuts in the menu** or with **Change shortcuts** in the menu. Pages are grouped by dashboards, apps, settings, system, developer tools and connections, so devices, helpers, automations and logs are one tap away. Add any address yourself, and choose the order.
- A field in a dialog is no longer hidden by the keyboard of a phone.
- The menu no longer ends up under the camera of a phone on its side. Only the side with the camera has room for it.
- The bill includes hours where the spot price is missing from the history. They used to be left out, also from the grid tariff and Norgespris, so the cost was too low.
- The fixed fee is divided by days when a contract starts during the month.
- The level on a room is the average of all its dimmable lights, also those that are off. Lamps that can only be on or off no longer count as 100%. Drag the room to dim it: the lights that are on change first, and the others are used when those are not enough.
- The title, the pencil and your picture stay at the top when you scroll.
- What you are editing is still there when you come back from another app, for up to 30 minutes on the same device.
- Titles start at the same height on every page, centred on your picture, and there is less empty space above them on phones.
- Admin is divided into Tools, with what you have added, and Overview.
- Unavailable and hidden devices under Admin are closed until you press them.
- Usage lists everything that measures power and can be controlled, also heaters, heating cables and lights, and shows the whole house and the rest. Other devices and sensors can be added.
- Usage for the whole house and the meter are found automatically, and the sensor can be chosen in Edit.
- What Husly leaves out is listed under **Not shown** in Edit, in every room and on Security, and can be shown.
- Every alarm panel, garage door, gate, lock and camera is shown, also without an area, and two devices of the same model are no longer merged.
- Choose which lights belong to "Turn off indoors", and which shades are outdoors.
- Numbers follow the display mode in Home Assistant, as an input field or with plus and minus, and it can be changed in Edit.
- Own sections are moved with the same arrows as the other groups, also in rooms, on Security and among the shades.
- A plug that only measures an appliance can be shown as part of it, with one name under Usage. It then has no switch unless you want one.
- Anything can be placed among the locks, such as a pet door with several modes, and you choose which states count as unlocked.
- `select` and `input_select` are shown as buttons when they have up to four options.
- Dialogs with a text field are at the top on phones, so the keyboard does not cover them.
- The outdoor temperature comes from the weather service when no sensor is chosen, also on the heat pump.
- **More > Admin > Sources** shows where the weather, outdoor temperature, electricity price, usage, main heating and mail come from, and lets you choose others.
- All streams from a camera are found, not only the first one.
- A hidden device can be shown on only some of the pages, for example on Security but not on Home.
- Changes show up at once on other open screens. Users who are not administrators only store what they have made different, and otherwise follow the shared setup.
- Browse the months under **Energy > Meter**, as far back as Home Assistant has statistics: usage, bill, power peaks, usage per day and a comparison with the year before.
- Press the name of the month to choose year and month. Drag across the charts to see usage and cost for each day or month.
- Electricity contracts have a start date, like grid tariffs, and earlier ones are kept. Each month is calculated with what applied then. Both can be changed after they are saved. The list shows when each one applies, from and to. Grid tariffs show the price you entered, and below it the price with the taxes of that period.
- The form for grid tariffs shows the electricity tax, the Enova fee and the sum, with the source.
- Public rates in Norway are listed under **Energy > Contract**, and new ones can be entered with a start date.
- Contracts can have the name of the supplier. A month with two contracts shows both schemes on the bill.
- Norwegian rates from December 2021 onwards, when electricity support started. Fixed: the rates for October to December 2025 were those of 2026.
- A grid tariff is no longer used before the date it starts.
- New option `edit: admin`.
- Fixed: a stray line under the vacuum, and "Off" in the language of the profile instead of Husly's.

## 1.0.0

First release.

- A complete home dashboard in one card. Rooms and devices are found automatically.
- Home, Lights, Climate, Energy, Security and More, for phone, tablet and desktop.
- Sort, rename, move and hide directly in the dashboard.
- Optional full screen with `kiosk`, which hides the header and sidebar of Home Assistant.
- English and Norwegian (bokmål).
