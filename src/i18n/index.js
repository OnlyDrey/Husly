// The English text is the key. A language file only has to map it to a translation.
// "Open|verb" and "Open" can be translated differently; the part after | is never shown.
import nb from "./nb.js";

export const LANGUAGES = { nb };
const ALIAS = { no: "nb", nn: "nb" };
const MINOR = { NOK: "øre", SEK: "öre", DKK: "øre", EUR: "ct", USD: "¢", GBP: "p" };

let lang = "en";
let region = "en-GB";
let money = "kr";
let minor = "øre";
let clock12 = false;

// Returns true when something changed, so tables with text can be rebuilt
export function setLocale(hass, override) {
  const before = [lang, region, money, clock12].join();
  const wanted = String(override ?? hass?.language ?? "en").toLowerCase();
  const short = wanted.split("-")[0];
  lang = LANGUAGES[ALIAS[short] ?? short] ? (ALIAS[short] ?? short) : "en";
  region = lang === "en" ? (hass?.config?.country === "US" ? "en-US" : "en-GB") : lang === "nb" ? "nb-NO" : wanted;
  const code = hass?.config?.currency ?? "EUR";
  money = ["NOK", "SEK", "DKK"].includes(code)
    ? "kr"
    : (new Intl.NumberFormat("en", { style: "currency", currency: code, currencyDisplay: "narrowSymbol" }).formatToParts(0).find((p) => p.type === "currency")
        ?.value ?? code);
  minor = MINOR[code] ?? "ct";
  clock12 = hass?.locale?.time_format === "12";
  return before !== [lang, region, money, clock12].join();
}

const prefixed = () => lang === "en" && money !== "kr";

export function msg(key, ...args) {
  const text = LANGUAGES[lang]?.[key] ?? key.split("|")[0];
  // English writes $1.08, most other languages 1,08 $
  return (prefixed() ? text.replace(/(\{\d+\}) \{cur\}/g, "{cur}$1") : text).replace(/\{(\d+|cur|sub)\}/g, (_, k) =>
    k === "cur" ? money : k === "sub" ? minor : (args[k] ?? ""),
  );
}

export const locale = () => region;
export const currency = () => money;
export const amount = (text) => (prefixed() ? `${money}${text}` : `${text} ${money}`);
export const subunit = () => minor;
export const percent = () => (lang === "nb" ? " %" : "%");
export const isLang = (l) => lang === l;

const pad = (n) => String(n).padStart(2, "0");
// Hour and minute, formatTime(9, 5) is 09:05, 09.05 or 9:05 am
export const formatTime = (h, m) => (clock12 ? `${h % 12 || 12}:${pad(m)} ${h < 12 ? "am" : "pm"}` : `${pad(h)}${lang === "nb" ? "." : ":"}${pad(m)}`);
// A full hour, formatHour(9) is 09:00, 09 or 9 am. 24 is allowed as the end of a day
export const formatHour = (h) => (clock12 ? `${h % 12 || 12} ${h % 24 < 12 ? "am" : "pm"}` : lang === "nb" ? pad(h) : `${pad(h)}:00`);
// Short hour for axes: 06 or 6a
export const tickHour = (h) => (clock12 ? `${h % 12 || 12}${h % 24 < 12 ? "a" : "p"}` : pad(h));

// The English text behind a translated one, so that a stored change works in every language
export function keyOf(text) {
  for (const [k, v] of Object.entries(LANGUAGES[lang] ?? {})) if (v === text) return k.split("|")[0];
  return text;
}
