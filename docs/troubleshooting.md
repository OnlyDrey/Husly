# Troubleshooting

**"Custom element doesn't exist: husly-dashboard"**
The file is not loaded. Check that the resource exists under Settings > Dashboards > Resources with the type JavaScript module, and that opening `/local/husly.js` in the browser shows code. Then reload without cache (Ctrl+F5, or clear the frontend cache in the app under Settings > Companion app > Troubleshooting).

**The old version is still shown**
Raise the number after `?v=` in the resource. HACS does this for you.

**The page is narrow or has a large margin**
The view must have `type: panel`.

**A room is missing**
The area needs at least one device Husly can show. It may also be listed in `exclude_areas` or have the label `husly_hide`.

**A device is in the wrong room**
Husly uses the area of the entity, and otherwise the area of the device. Change it in Home Assistant, or move it only in Husly with Edit and the pencil.

**A device is missing**
Look under More > Admin for hidden devices. Entities that are hidden in Home Assistant, or that Home Assistant treats as settings or diagnostics, are left out. Use **Add device** in the room to show it anyway.

**The wrong alarm, heat pump or price sensor is used**
Husly picks the first match. Set the right one in the [configuration](configuration.md).

**Graphs are empty**
Graphs use the history in Home Assistant. New sensors need some time, and sensors excluded from the recorder have no history.

**Something else**
Open the browser console and look for lines starting with `husly`. Include them in the issue, along with your Home Assistant version and your configuration. Remove anything you do not want to share first.
