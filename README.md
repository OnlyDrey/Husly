<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-dark.png">
    <img src="docs/images/logo-light.png" alt="Husly" width="320">
  </picture>
</p>

<p align="center">A complete home dashboard for Home Assistant in one card.<br>It finds your rooms and devices on its own, and works on phone, tablet and desktop.</p>

![Home on a large screen](docs/images/home-dark.png)

## What you get

- **No list of entities to maintain.** Rooms come from your areas. A new device shows up when you give it an area.
- **Six pages:** Home, Lights, Climate, Energy, Security and More. Pages with nothing to show stay hidden.
- **Everything can be changed in the dashboard.** Sort, hide, rename, change icons and add your own sections on any page, without touching YAML. Stored in Home Assistant, with a separate setup for each user who wants one.
- **Asks before it matters.** Unlocking, opening the garage door, changing the alarm and turning off all indoor lights need a confirmation.
- **Light and dark theme**, following Home Assistant or fixed.
- **English and Norwegian (bokmål).** Other languages fall back to English.

| Phone | Climate | Energy | Room |
| --- | --- | --- | --- |
| ![Home](docs/images/phone-home.png) | ![Indoor climate](docs/images/phone-climate.png) | ![Energy price](docs/images/phone-energy.png) | ![Room](docs/images/phone-room.png) |

<details>
<summary>More pictures</summary>

![Light theme](docs/images/home-light.png)
![Heating](docs/images/heating.png)
![Shades](docs/images/shades.png)
![Security](docs/images/security.png)
![Appliance details](docs/images/appliance.png)
![Editing a room](docs/images/edit.png)

</details>

All pictures show the invented demo house in this repository.

## Install

### HACS

1. Open HACS, choose the three dots at the top right, then **Custom repositories**.
2. Add `https://github.com/OnlyDrey/husly` with the type **Dashboard**.
3. Find Husly in the list and download it. Reload the browser.

### By hand

1. Copy [`dist/husly.js`](dist/husly.js) to `/config/www/husly.js`.
2. Go to **Settings > Dashboards > three dots > Resources** and add `/local/husly.js?v=1` as a **JavaScript module**.
3. When you replace the file later, raise the number (`?v=2`) so browsers load the new version.

## Set up

1. Create a new, empty dashboard.
2. Open it, choose **Edit**, then the three dots and **Raw configuration editor**.
3. Paste this and save:

```yaml
views:
  - title: Home
    path: home
    type: panel
    cards:
      - type: custom:husly-dashboard
```

That is all it needs. Use a **panel** view, since Husly is a full page and not a small card.

Two options many will want:

```yaml
      - type: custom:husly-dashboard
        kiosk: true      # hide the header and sidebar of Home Assistant
        language: nb     # when it should differ from your profile
```

Hiding the menus is recommended, since Husly has its own. See [Full screen](docs/configuration.md#full-screen).

If something is missing or in the wrong room, check the area of the device in Home Assistant first. After that, see [Customize](docs/customization.md).

## Documentation

- [Customize](docs/customization.md): what is found automatically, Edit, labels, names and rooms
- [Configuration](docs/configuration.md): every YAML option
- [Energy](docs/energy.md): electricity price, power, grid tariff and Norwegian schemes
- [Troubleshooting](docs/troubleshooting.md)
- [Development](docs/development.md): demo house, build, tests and translations
- Examples: [minimal](examples/minimal.yaml) and [full](examples/full.yaml)

## Good to know

- Husly is developed and tested on Home Assistant 2026.12. Older versions may work, but have not been tested.
- Temperatures are shown with the unit Home Assistant uses.
- Electricity support, Norgespris and the electricity tax only appear when the country in Home Assistant is Norway.
- Husly runs in your browser and uses only your own Home Assistant. There is no account, tracking or cloud service. Pictures that your integrations link to, such as symbols for waste collection, are loaded from where the integration points.

## License

[MIT](LICENSE). The file includes [Lit](https://lit.dev) (BSD 3-Clause) and the font [Inter](https://rsms.me/inter/) (SIL Open Font License 1.1).
