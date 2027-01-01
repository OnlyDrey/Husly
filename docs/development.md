# Development

The principles, how the code works, and what to check before a change is pushed are in [AGENTS.md](../AGENTS.md), for people and coding agents alike.

```sh
npm install
npm run demo     # http://localhost:8098/demo.html
npm run build    # writes dist/husly.js
npm run lint
npm test         # needs the demo running, and Chromium: npx playwright install chromium
```

The demo is an invented house without a Home Assistant server. Options go in the address:

`demo.html?theme=dark&lang=nb&country=US&currency=USD&clock=12&guest=1&bare=1#climate/heating`

`system={"hidden":{"light.hall_ceiling":true}}` sets the shared preferences, URL-encoded. `bare` removes all configuration, which shows what a new user gets. `guest` shows what a user who is not an administrator sees. `side` is a phone on its side, with room for the camera to the right only. `side=left` and `side=right` say where the camera is. Set `CHROME=/path/to/chrome` to test with a browser you already have.

| File | Content |
| --- | --- |
| `src/card.js` | The card: finding devices, pages and dialogs |
| `src/tables.js` | Names, icons, patterns and Norwegian rates |
| `src/styles.js` | Styles |
| `src/i18n/` | Translations |
| `dev/demo.js` | The demo house |
| `test/` | Translations, all pages in several sizes, and actions |

## Translations

The English text in the code is also the key. To add a language, copy `src/i18n/nb.js` to, for example, `de.js`, translate the values, and add it to `LANGUAGES` in `src/i18n/index.js`. `node test/translations.cjs` lists missing and unused texts for Norwegian.

- `{0}`, `{1}` are replaced with values and can change places.
- `{cur}` is the currency and `{sub}` its smaller unit.
- `Open|verb` and `Open` are two texts that are the same in English. Only what comes before `|` is shown.

## Release

Versions follow [semantic versioning](https://semver.org): `1.0.1` for fixes, `1.1.0` for new features and `2.0.0` when people have to change their configuration.

1. Update the version in `package.json` and write the change in `CHANGELOG.md`.
2. `npm run build`, and commit `dist/husly.js`.
3. Create a GitHub release with the version as the tag, such as `v1.0.0`. HACS then offers it to users.
