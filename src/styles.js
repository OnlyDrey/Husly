import { css } from "lit";

export const styles = css`
  :host {
    --bg: #f4f5f7;
    --card: #fff;
    --ink: #1d2025;
    --mut: #5d6470;
    --line: #dfe2e7;
    --soft: #f0f2f4;
    --acc: #006fff;
    --accbg: #e6f0ff;
    --amb: #b86a00;
    --ambbg: #fff3df;
    --ambbar: #f5a623;
    --bad: #c9252d;
    --badbg: #fdebec;
    --good: #1b8a3d;
    --goodbar: #34b75c;
    --hum: #0d8296;
    display: block;
    background: var(--bg);
    color: var(--ink);
    font-family: "Husly Inter", system-ui, sans-serif;
    font-size: 14px;
    line-height: 1.4;
    font-feature-settings: "tnum", "cv11";
    min-height: calc(100vh - var(--header-height, 0px));
    -webkit-tap-highlight-color: transparent;
  }
  :host([dark]) {
    --bg: #111214;
    --card: #1a1c1f;
    --ink: #f4f5f6;
    --mut: #a0a5ad;
    --line: #2c2f34;
    --soft: #24272b;
    --acc: #4797ff;
    --accbg: #16293f;
    --amb: #ffb84d;
    --ambbg: #33270f;
    --ambbar: #f5a623;
    --bad: #ff7a80;
    --badbg: #3a1c1f;
    --good: #4cd07d;
    --goodbar: #38cc65;
    --hum: #4fc3d4;
  }
  * {
    box-sizing: border-box;
  }
  h1,
  h2,
  h3,
  p {
    margin: 0;
  }
  button,
  select {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    margin: 0;
    cursor: pointer;
    text-align: left;
  }
  :focus-visible {
    outline: 2px solid var(--acc);
    outline-offset: 1px;
  }
  button:disabled {
    opacity: 0.3;
    cursor: default;
  }
  ha-icon {
    --mdc-icon-size: 20px;
    display: inline-flex;
    width: 20px;
    height: 20px;
    flex: none;
  }
  .app {
    max-width: 1520px;
    margin: 0 auto;
  }
  main {
    --pt: var(--husly-top, 18px);
    --px: 14px;
    --ml: calc(var(--px) + var(--sl, 0px));
    --mr: calc(var(--px) + var(--sr, 0px));
    padding: var(--pt) var(--mr) calc(92px + env(safe-area-inset-bottom)) var(--ml);
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    min-height: 40px;
  }
  h1 {
    font-size: 22px;
    font-weight: 650;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }
  header p {
    color: var(--mut);
    margin-top: 2px;
    font-size: 13px;
  }
  header p::first-letter {
    text-transform: uppercase;
  }
  h2 {
    font-size: 14px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  h2 ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
    color: var(--mut);
  }
  .head {
    gap: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 44px;
    margin-top: 10px;
  }
  nav {
    position: fixed;
    z-index: 5;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    background: var(--card);
    border-top: 1px solid var(--line);
    padding: 4px calc(6px + var(--safe-area-inset-right, env(safe-area-inset-right, 0px))) calc(4px + env(safe-area-inset-bottom) * 0.6)
      calc(6px + var(--safe-area-inset-left, env(safe-area-inset-left, 0px)));
    box-shadow: 0 -8px 24px rgb(0 0 0/0.18);
  }
  nav button {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    height: 52px;
    border-radius: 8px;
    color: var(--mut);
    font-size: 11px;
    font-weight: 500;
  }
  nav button ha-icon {
    --mdc-icon-size: 22px;
    width: 22px;
    height: 22px;
  }
  nav button[aria-current] {
    color: var(--acc);
    font-weight: 600;
  }
  .card {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 10px;
  }
  .stack {
    display: grid;
    gap: 8px;
    align-content: start;
  }
  .chips {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    margin: 0 -14px;
    padding: 2px 14px;
    scrollbar-width: none;
  }
  .chips::-webkit-scrollbar {
    display: none;
  }
  .chip {
    display: flex;
    align-items: center;
    gap: 7px;
    white-space: nowrap;
    height: 40px;
    padding: 0 12px 0 10px;
    border-radius: 8px;
    background: var(--card);
    border: 1px solid var(--line);
    font-weight: 500;
    font-size: 13px;
  }
  .chip ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
    color: var(--mut);
  }
  .chip.warm ha-icon,
  .chip.warn ha-icon {
    color: var(--amb);
  }
  .chip.warn {
    border-color: color-mix(in srgb, var(--ambbar) 55%, var(--line));
  }
  .chip.bad {
    background: var(--badbg);
    border-color: color-mix(in srgb, var(--bad) 45%, transparent);
    color: var(--bad);
  }
  .chip.bad ha-icon {
    color: inherit;
  }
  .chips.quick {
    margin-top: 6px;
  }
  .quick .chip {
    color: var(--acc);
  }
  .quick .chip ha-icon {
    color: inherit;
  }
  .quick .chip.ran {
    background: var(--acc);
    border-color: var(--acc);
    color: var(--card);
  }
  .cols {
    display: flex;
    flex-direction: column;
  }
  .cols > div > .head:first-child,
  .cols > aside > .head:first-child {
    margin-top: 4px;
  }
  .cols > aside > .hero:first-child {
    margin-top: 8px;
  }
  :host([size="s"]) aside:not(:empty),
  :host([size="m"]) aside:not(:empty) {
    margin-top: 14px;
  }
  .tools {
    display: flex;
    gap: 6px;
  }
  .tb {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 10px;
    border-radius: 8px;
    color: var(--mut);
    font-size: 13px;
    font-weight: 500;
  }
  .tb ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .tb[aria-pressed="true"] {
    color: var(--acc);
    background: var(--accbg);
  }
  .floor {
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 36px;
    margin-top: 8px;
  }
  .floor:first-of-type {
    margin-top: 0;
  }
  h3 {
    font-size: 13px;
    font-weight: 500;
    color: var(--mut);
  }
  .rooms {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .room {
    position: relative;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 8px 10px 11px 12px;
    display: flex;
    flex-direction: column;
  }
  .room .open {
    position: absolute;
    inset: 0;
    border-radius: 10px;
  }
  .rt {
    min-height: 44px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .rt .tog {
    position: relative;
    z-index: 1;
  }
  .rt .ri {
    width: 26px;
    height: 40px;
    background: none;
    border: 0;
    justify-content: start;
  }
  .room.on .rt .ri {
    color: var(--amb);
  }
  .rn {
    font-weight: 600;
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .rm {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 5px;
    min-height: 20px;
    font-size: 13px;
    color: var(--mut);
  }
  .rm span {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    white-space: nowrap;
  }
  .rm ha-icon {
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .rm .big-t {
    color: var(--ink);
    font-weight: 600;
  }
  .rm .big-t ha-icon {
    color: var(--acc);
  }
  .rm .hu ha-icon {
    color: var(--hum);
  }
  .rm span + .li {
    margin-left: auto;
  }
  .rm .li {
    color: var(--amb);
    font-weight: 600;
  }
  .ri {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: var(--soft);
    color: var(--mut);
    flex: none;
  }
  .ri.act {
    color: var(--acc);
  }
  .ri.hot {
    color: var(--amb);
    background: var(--ambbg);
  }
  .tog {
    width: 42px;
    height: 44px;
    flex: none;
    display: grid;
    place-items: center;
  }
  .tog i {
    width: 40px;
    height: 24px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--mut) 45%, var(--card));
    position: relative;
    transition: background 0.15s;
  }
  .tog i::after {
    content: "";
    position: absolute;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    top: 3px;
    left: 3px;
    transition: transform 0.15s;
  }
  .tog[aria-checked="true"] i {
    background: var(--acc);
  }
  .tog[aria-checked="true"] i::after {
    transform: translateX(16px);
  }
  .tog ha-icon {
    position: absolute;
    z-index: 1;
    top: 6px;
    --mdc-icon-size: 12px;
    width: 12px;
    height: 12px;
    color: #5d6470;
  }
  .tog .off {
    left: 6px;
  }
  .tog .on {
    right: 6px;
    color: #0058cc;
    opacity: 0;
  }
  .tog[aria-checked="true"] .on {
    opacity: 1;
  }
  .tog[aria-checked="true"] .off {
    opacity: 0;
  }
  .hero {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 14px;
    margin-top: 8px;
    position: relative;
  }
  .heroTop {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--mut);
    font-weight: 500;
    min-height: 22px;
    font-size: 13px;
  }
  .link {
    display: inline-flex;
    align-items: center;
    font-weight: 500;
    font-size: 13px;
    color: var(--acc);
    min-height: 44px;
    margin: -10px 0;
  }
  .link ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .nums {
    display: flex;
    gap: 26px;
    margin-top: 2px;
  }
  .nums strong {
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.25;
  }
  .nums strong ha-icon {
    color: var(--mut);
    margin-right: 5px;
    vertical-align: -1px;
  }
  .nums span {
    color: var(--mut);
    margin-left: 5px;
    font-weight: 500;
    font-size: 13px;
  }
  .read {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-top: 12px;
    color: var(--mut);
    font-weight: 500;
    font-size: 13px;
  }
  .read b {
    font-size: 17px;
    font-weight: 600;
    color: var(--ink);
  }
  .plot {
    position: relative;
    height: 136px;
    margin: 12px 0 0 32px;
  }
  .grid span {
    position: absolute;
    left: 0;
    right: 0;
    border-top: 1px dashed var(--line);
  }
  .grid span:first-child {
    border-top-style: solid;
  }
  .grid em {
    position: absolute;
    right: calc(100% + 8px);
    top: -9px;
    font-style: normal;
    font-size: 11px;
    color: var(--mut);
  }
  .bars {
    position: absolute;
    inset: 0;
    display: flex;
    touch-action: pan-y;
    cursor: pointer;
  }
  .bars i {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 0 1px;
  }
  .bars s {
    display: block;
    width: 100%;
    border-radius: 2px 2px 0 0;
    background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--mut) 45%, transparent) 0 2px, transparent 2px 5px);
  }
  .bars s + u {
    border-radius: 0;
  }
  .bars u {
    display: block;
    width: 100%;
    border-radius: 2px 2px 0 0;
    background: var(--acc);
  }
  .bars .past u {
    opacity: 0.35;
  }
  .bars .cheap u {
    background: var(--goodbar);
  }
  .bars .sel u {
    background: var(--ink);
    opacity: 1;
  }
  .contract .list + .newtariff {
    margin-top: 12px;
  }
  .mnav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }
  .mname {
    height: 42px;
    padding: 0 12px;
    font-size: 17px;
    font-weight: 600;
  }
  .dlg .years {
    margin-top: 4px;
  }
  .dlg .months {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin: 12px 0 10px;
  }
  .months button {
    text-align: center;
    height: 46px;
    border-radius: 12px;
    border: 1px solid var(--line);
    font-size: 14px;
    font-weight: 500;
  }
  .months button[aria-pressed="true"] {
    background: var(--accbg);
    border-color: transparent;
    color: var(--acc);
  }
  .months button:disabled {
    opacity: 0.35;
  }
  .mnav .rnd:disabled {
    opacity: 0.3;
  }
  .read .lnk {
    margin-left: 8px;
    padding: 8px 4px;
    margin-block: -8px;
    font-size: 13px;
  }
  .lnk {
    color: var(--acc);
    font-weight: 600;
  }
  .axis {
    display: flex;
    margin: 6px 0 0 32px;
    font-size: 11px;
    color: var(--mut);
  }
  .axis span {
    flex: 1;
    width: 0;
    white-space: nowrap;
  }
  .facts {
    display: flex;
    gap: 10px;
    margin-top: 12px;
  }
  .facts div {
    flex: 1;
  }
  .facts span,
  .facts em {
    display: block;
    font-size: 12px;
    color: var(--mut);
    font-style: normal;
  }
  .facts b {
    font-weight: 600;
    font-size: 14px;
  }
  .note {
    font-size: 13px;
    margin-top: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--goodbar);
    flex: none;
  }
  .tm {
    padding: 2px 14px 14px;
  }
  .tm + .card,
  .hero + .card {
    margin-top: 8px;
  }
  .meterbox {
    padding: 14px;
  }
  .meterbox .facts {
    margin: 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  .meterbox .facts.three {
    grid-template-columns: repeat(3, auto);
    justify-content: space-between;
  }
  .facts button {
    text-align: left;
  }
  .meterbox .facts b {
    font-size: 19px;
    letter-spacing: -0.02em;
  }
  .filter {
    display: flex;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 3px;
  }
  .filter button {
    flex: 1;
    min-width: 0;
    height: 40px;
    border-radius: 7px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    font-weight: 500;
    font-size: 13px;
    color: var(--mut);
  }
  .filter em {
    font-style: normal;
    font-size: 12px;
    opacity: 0.85;
  }
  .filter [aria-pressed="true"] {
    background: var(--accbg);
    color: var(--acc);
    font-weight: 600;
  }
  .subs {
    margin-bottom: 12px;
  }
  .subpage > :first-child {
    margin-top: 0;
  }
  .filter.mini {
    margin: 0 0 6px;
  }
  .filter.mini button {
    white-space: nowrap;
    flex: none;
    height: 34px;
    padding: 0 12px;
  }
  .lights {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .light {
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 10px;
    height: 66px;
    padding: 0 0 4px 6px;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
  }
  .light::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 4px;
    background: var(--soft);
  }
  .light::before {
    content: "";
    position: absolute;
    z-index: 1;
    left: 0;
    bottom: 0;
    height: 4px;
    width: var(--v);
    background: var(--ambbar);
    transition: width 0.2s;
  }
  .light.drag::before {
    transition: none;
    height: 100%;
    opacity: 0.25;
  }
  .light > * {
    position: relative;
  }
  .ico {
    width: 42px;
    height: 44px;
    border-radius: 8px;
    display: grid;
    place-items: center;
    color: var(--mut);
    flex: none;
  }
  .light.on .ico {
    color: var(--amb);
  }
  .txt {
    flex: 1;
    min-width: 0;
    height: 100%;
    padding: 0 10px 0 4px;
  }
  .txt b,
  .grow b {
    display: block;
    font-weight: 600;
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .txt b {
    font-size: 13px;
  }
  .txt span,
  .grow span {
    font-size: 12.5px;
    color: var(--mut);
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .list {
    padding: 0 12px;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 11px;
    min-height: 58px;
    padding: 7px 0;
  }
  .row + .row {
    border-top: 1px solid var(--line);
  }
  .grow {
    flex: 1;
    min-width: 0;
    min-height: 44px;
    align-content: center;
  }
  .grow .hot {
    color: var(--amb);
  }
  .seg,
  .step {
    display: flex;
    align-items: center;
    border: 1px solid var(--line);
    background: var(--soft);
    border-radius: 8px;
    flex: none;
  }
  .seg button,
  .step button {
    width: 40px;
    height: 42px;
    display: grid;
    place-items: center;
  }
  .seg button + button {
    border-left: 1px solid var(--line);
  }
  .step b {
    min-width: 44px;
    text-align: center;
    font-weight: 600;
    white-space: nowrap;
  }
  .step small {
    font-weight: 500;
    color: var(--mut);
  }
  .pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 42px;
    padding: 0 13px;
    border-radius: 8px;
    background: var(--soft);
    border: 1px solid var(--line);
    font-weight: 500;
    font-size: 13px;
    flex: none;
  }
  .pill ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  header .pill {
    background: var(--card);
  }
  .pill.pri {
    background: var(--acc);
    border-color: var(--acc);
    color: #fff;
  }
  :host([dark]) .pill.pri {
    color: #06182e;
  }
  .both {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
  }
  .both .pill {
    flex: 1;
    background: var(--card);
  }
  .meter {
    display: block;
    height: 4px;
    border-radius: 2px;
    background: var(--soft);
    margin-top: 7px;
    position: relative;
    overflow: hidden;
  }
  .meter::after {
    content: "";
    position: absolute;
    inset: 0;
    width: var(--w);
    background: var(--acc);
    border-radius: 2px;
  }
  .tag {
    font-size: 13px;
    font-weight: 600;
    color: var(--mut);
  }
  .tag.bad {
    color: var(--bad);
  }
  .good .meter::after {
    background: var(--goodbar);
  }
  .good .ri {
    color: var(--good);
  }
  .warn .meter::after {
    background: var(--ambbar);
  }
  .warn .ri,
  .warn .tag {
    color: var(--amb);
  }
  .crit .meter::after {
    background: var(--bad);
  }
  .crit .ri {
    background: var(--badbg);
  }
  .crit .ri,
  .crit .tag {
    color: var(--bad);
  }
  .dial .ring {
    position: relative;
    max-width: 230px;
    margin: 4px auto 0;
  }
  .ring > svg {
    display: block;
    width: 100%;
  }
  .ring > svg path {
    fill: none;
    stroke-width: 8;
    stroke-linecap: round;
  }
  .ring > svg .trk {
    stroke: var(--soft);
  }
  .ring > svg .val {
    stroke: var(--acc);
  }
  .ring > svg circle {
    fill: var(--card);
    stroke: var(--acc);
    stroke-width: 4;
  }
  .mid {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    text-align: center;
    padding-top: 4px;
  }
  .mid strong {
    font-size: 42px;
    font-weight: 600;
    letter-spacing: -0.04em;
    line-height: 1;
  }
  .mid span {
    color: var(--mut);
    margin-top: 6px;
    font-size: 13px;
  }
  .pm {
    position: absolute;
    bottom: -4px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 8px;
  }
  .pm button {
    width: 44px;
    height: 42px;
    border-radius: 8px;
    background: var(--soft);
    border: 1px solid var(--line);
    display: grid;
    place-items: center;
  }
  .modes {
    display: flex;
    gap: 6px;
    margin-top: 16px;
  }
  .modes button {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 8px 0;
    border-radius: 8px;
    border: 1px solid var(--line);
    color: var(--mut);
    font-size: 11.5px;
    font-weight: 500;
  }
  .modes [aria-pressed="true"] {
    background: var(--accbg);
    border-color: var(--acc);
    color: var(--acc);
  }
  .temps {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .temp {
    padding: 11px 12px;
    display: block;
  }
  .temp > span {
    color: var(--mut);
    font-weight: 500;
    font-size: 13px;
  }
  .temp div {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .temp strong {
    font-size: 21px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .temp em {
    font-style: normal;
    color: var(--mut);
    font-size: 13px;
  }
  .spark {
    display: block;
    width: 100%;
    height: 28px;
    margin-top: 6px;
  }
  .spark polyline {
    fill: none;
    stroke: var(--acc);
    stroke-width: 1.5;
    vector-effect: non-scaling-stroke;
    stroke-linejoin: round;
  }
  .spark.hum polyline {
    stroke: var(--hum);
  }
  .charts {
    display: grid;
    gap: 8px;
  }
  :host([size="m"]) .charts,
  :host([size="l"]) .charts {
    grid-template-columns: 1fr 1fr;
  }
  .chart {
    --c: var(--acc);
    padding: 10px 14px 14px;
    min-width: 0;
  }
  .chart.hum {
    --c: var(--hum);
  }
  .ct {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .ct b {
    font-weight: 600;
  }
  .chart .read {
    margin-top: 2px;
  }
  .chart .read b {
    font-size: 20px;
  }
  .line {
    position: absolute;
    inset: 0;
    touch-action: pan-y;
    cursor: crosshair;
  }
  .line svg {
    width: 100%;
    height: 100%;
    display: block;
    overflow: visible;
  }
  .line polyline {
    fill: none;
    stroke: var(--c);
    stroke-width: 1.75;
    vector-effect: non-scaling-stroke;
    stroke-linejoin: round;
  }
  .line polygon {
    fill: var(--c);
    opacity: 0.13;
  }
  .cur {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--mut);
  }
  .pt {
    position: absolute;
    width: 10px;
    height: 10px;
    margin: -5px 0 0 -5px;
    border-radius: 50%;
    background: var(--c);
    border: 2px solid var(--card);
  }
  .marks {
    position: relative;
    height: 16px;
    margin: 6px 0 0 32px;
    font-size: 11px;
    color: var(--mut);
  }
  .marks span {
    position: absolute;
    transform: translateX(-50%);
  }
  .wait {
    color: var(--mut);
    padding: 24px 0;
    text-align: center;
  }
  .media {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px;
  }
  .media img,
  .art {
    width: 46px;
    height: 46px;
    border-radius: 6px;
    object-fit: cover;
    flex: none;
    background: var(--soft);
    display: grid;
    place-items: center;
  }
  .rnd {
    width: 42px;
    height: 42px;
    border-radius: 8px;
    display: grid;
    place-items: center;
    flex: none;
  }
  .rnd.pri {
    background: var(--accbg);
    color: var(--acc);
  }
  .back {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .back .rnd {
    background: var(--card);
    border: 1px solid var(--line);
  }
  .cams {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 8px;
  }
  @media (max-width: 699px) {
    .cams.large {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .cam {
    position: relative;
    aspect-ratio: 16/10;
    border: 1px solid var(--line);
    border-radius: 10px;
    overflow: hidden;
    background: #000;
  }
  .cam img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .cam span {
    position: absolute;
    left: 6px;
    bottom: 6px;
    background: rgb(0 0 0/0.7);
    color: #fff;
    border-radius: 5px;
    padding: 3px 8px;
    font-size: 12px;
    font-weight: 500;
  }
  .big {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 11px 12px;
  }
  .big .ri {
    color: var(--good);
  }
  .big.bad .ri,
  .isopen .ri {
    background: var(--badbg);
    color: var(--bad);
  }
  .big.bad .grow span {
    color: var(--bad);
  }
  .field {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 42px;
    padding: 0 12px;
    border-radius: 8px;
    border: 1px solid var(--line);
    background: var(--soft);
    flex: none;
  }
  .field:focus-within {
    outline: 2px solid var(--acc);
  }
  .field input {
    width: 84px;
    border: 0;
    outline: 0;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 16px;
    font-weight: 600;
    text-align: right;
    padding: 0;
  }
  .field span {
    color: var(--mut);
  }
  select {
    font-size: 16px;
    height: 42px;
    border-radius: 8px;
    border: 1px solid var(--line);
    background: var(--soft);
    padding: 0 10px;
    font-weight: 500;
    max-width: 170px;
  }
  option {
    color: #1d2025;
    background: #fff;
  }
  .empty {
    color: var(--mut);
    padding: 44px 0;
    text-align: center;
  }
  .scrim {
    position: fixed;
    inset: 0;
    z-index: 9;
    background: rgb(0 0 0/0.6);
    display: grid;
    place-items: end center;
    padding: 14px max(14px, var(--safe-area-inset-right, env(safe-area-inset-right, 0px))) calc(20px + env(safe-area-inset-bottom))
      max(14px, var(--safe-area-inset-left, env(safe-area-inset-left, 0px)));
  }
  .dlg {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 18px;
    width: 100%;
    max-width: 400px;
  }
  .dlg p {
    font-size: 16px;
    font-weight: 600;
  }
  .dlg div {
    display: flex;
    gap: 8px;
    margin-top: 18px;
  }
  .dlg .pill {
    flex: 1;
    height: 46px;
    font-size: 14px;
  }
  :host([size="s"]) .hide-s {
    display: none;
  }
  :host([size="m"]) main,
  :host([size="l"]) main {
    --pt: 22px;
    --px: 24px;
    --ml: var(--px);
    padding: var(--pt) var(--mr) 36px var(--ml);
  }
  :host([size="m"]) .app,
  :host([size="l"]) .app {
    display: grid;
    grid-template-columns: calc(76px + var(--sl, 0px)) minmax(0, 1fr);
  }
  :host([size="m"]) nav,
  :host([size="l"]) nav {
    position: sticky;
    top: var(--top, var(--header-height, 0px));
    inset-inline: 0;
    bottom: auto;
    height: calc(100vh - var(--top, var(--header-height, 0px)));
    flex-direction: column;
    justify-content: flex-start;
    gap: 4px;
    padding: 14px 6px 14px calc(6px + var(--sl, 0px));
    border-top: 0;
    border-right: 1px solid var(--line);
    box-shadow: none;
    overflow-y: auto;
  }
  :host([size="m"]) nav button,
  :host([size="l"]) nav button {
    flex: none;
    height: 56px;
  }
  :host([size="m"]) nav button[aria-current],
  :host([size="l"]) nav button[aria-current] {
    background: var(--accbg);
  }
  :host([size="m"]) .chips,
  :host([size="l"]) .chips {
    flex-wrap: wrap;
    margin-inline: 0;
    padding-inline: 0;
  }
  :host([size="m"]) .rooms,
  :host([size="l"]) .rooms,
  :host([size="m"]) .temps,
  :host([size="l"]) .temps {
    grid-template-columns: repeat(auto-fill, minmax(172px, 1fr));
  }
  :host([size="m"]) .lights,
  :host([size="l"]) .lights {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
  :host([size="m"]) .filter,
  :host([size="l"]) .filter {
    max-width: 480px;
  }
  :host([size="m"]) .narrow,
  :host([size="l"]) .narrow {
    max-width: 680px;
  }
  :host([size="l"]) .cols {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 370px;
    gap: 0 20px;
    align-items: start;
  }
  :host([size="l"]) .duo {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    align-items: start;
  }
  .duo .hero {
    margin-top: 0;
  }
  :host([size="l"]) .duo > div > .head:first-child {
    margin-top: -6px;
  }
  .narrow > .head:first-child {
    margin-top: 0;
  }
  :host([size="m"]) .scrim,
  :host([size="l"]) .scrim {
    place-items: center;
  }
  .u {
    display: contents;
  }
  .narrow > .u:first-child > .head:first-child {
    margin-top: 0;
  }
  /* Tablet width and up */
  :host([size="m"]),
  :host([size="l"]) {
    min-height: calc(100vh - var(--top, var(--header-height, 0px)));
  }
  :host([size="m"]) .app,
  :host([size="l"]) .app {
    max-width: none;
    margin: 0;
  }
  :host([size="m"]) main,
  :host([size="l"]) main {
    width: 100%;
    max-width: 1640px;
    margin: 0 auto;
    box-sizing: border-box;
  }
  /* Large screens only */
  :host([size="l"]) main {
    --pt: 24px;
    --px: 32px;
    --ml: var(--px);
    padding: var(--pt) var(--mr) 40px var(--ml);
  }
  :host([size="l"]) .mas {
    max-width: none;
    columns: 2;
    column-gap: 24px;
  }
  :host([size="l"]) .mas > .u {
    display: block;
    break-inside: avoid;
    padding-bottom: 10px;
  }
  :host([size="l"]) .mas > .u > .head:first-child {
    margin-top: 0;
  }
  :host([size="l"]) .temps {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
  :host([size="l"]) .cols {
    grid-template-columns: minmax(0, 1fr) 390px;
    gap: 0 24px;
  }
  :host([size="l"]) aside {
    display: grid;
    gap: 12px;
  }
  :host([size="l"]) aside > div:not(:has(*)) {
    display: none;
  }
  :host([size="l"]) aside .hp,
  :host([size="l"]) aside .head {
    margin-top: 0;
  }
  :host([size="l"]) .hero {
    margin-top: 0;
  }
  :host([size="l"]) .duo > div > .head:first-child {
    min-height: 51px;
  }
  @media (max-width: 1320px) {
    :host([size="l"]) .wr .wi {
      --mdc-icon-size: 18px;
      width: 18px;
      height: 18px;
    }
    .wr span,
    .wp b,
    .regn em {
      font-size: 12px !important;
    }
    .tk {
      padding: 12px !important;
      gap: 11px !important;
    }
    .sf {
      grid-template-columns: 1fr 1fr !important;
    }
  }
  :host([size="l"]) header:has(.ava) {
    gap: 20px;
  }
  :host([size="l"]) header > .chips {
    flex: 1;
    justify-content: flex-end;
    padding: 0;
  }
  .tkk {
    display: grid;
    grid-template-columns: minmax(0, 1.7fr) repeat(auto-fit, minmax(0, 1fr));
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 12px;
    margin-bottom: 12px;
  }
  .tkk {
    grid-template-columns: none;
  }
  .tkk > .vr2 {
    grid-column: span 2;
  }
  .tk {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 18px;
    min-height: 88px;
    text-align: left;
    min-width: 0;
  }
  .tki {
    display: flex;
    gap: 5px;
    color: var(--mut);
    flex: none;
  }
  .tki ha-icon {
    --mdc-icon-size: 28px;
    width: 28px;
    height: 28px;
  }
  .vr2 .tki ha-icon {
    --mdc-icon-size: 42px;
    width: 42px;
    height: 42px;
  }
  .tki .rd {
    width: 34px;
    height: 34px;
  }
  .tkt {
    display: grid;
    gap: 1px;
    min-width: 0;
  }
  .tkt > span {
    font-size: 12.5px;
    color: var(--mut);
  }
  .tkt b {
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }
  .tkt em {
    font-style: normal;
    font-size: 13px;
    color: var(--mut);
  }
  .tkt b,
  .tkt > em {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .vr2 .tkt em {
    color: var(--ink);
  }
  .tkt i {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-style: normal;
    color: var(--amb);
    font-weight: 550;
    margin-left: 14px;
    vertical-align: top;
  }
  .tkt i ha-icon {
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .tk.near:not(.waste) .tki {
    color: var(--acc);
  }
  .tk.p-low .tki {
    color: var(--good);
  }
  .tk.p-mid .tki,
  .tk:not([class*="p-"]) .none {
    color: var(--amb);
  }
  .tk.p-high .tki {
    color: var(--bad);
  }
  :host([size="l"]) main > .chips.quick {
    margin: 0 0 10px;
    padding: 0;
  }
  .vk {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 12px;
  }
  .vk.en {
    grid-template-columns: minmax(0, 1fr);
  }
  .vkk {
    padding: 4px 16px 10px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    container-type: inline-size;
  }
  .vg {
    flex: 1;
    display: grid;
  }
  .vkk .kg {
    grid-template-rows: minmax(84px, 1fr) 20px;
  }
  .vkk .row {
    border: 0;
    min-height: 58px;
    padding-bottom: 4px;
  }
  .vkk .ri.cold {
    color: var(--hum);
  }
  .vkk .grow .hot {
    color: var(--amb);
  }
  .kn {
    display: flex;
    gap: 22px;
    align-items: flex-start;
    margin: 10px 0 2px;
  }
  .kn div {
    display: grid;
  }
  .vkk .kn div {
    text-align: right;
  }
  .kn strong {
    font-size: 26px;
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.15;
    margin-right: auto;
  }
  .kn b {
    font-size: 14px;
    font-weight: 600;
  }
  .kn span {
    font-size: 12px;
    color: var(--mut);
  }
  .kp {
    cursor: crosshair;
    touch-action: pan-y;
  }
  .kp::after {
    content: "";
    position: absolute;
    inset: -6px 0 -22px;
  }
  .kv1 {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--ink);
    opacity: 0.5;
  }
  .kpt {
    position: absolute;
    width: 10px;
    height: 10px;
    margin: -5px;
    border-radius: 50%;
    background: var(--tmp);
    border: 2px solid var(--card);
  }
  .kx p {
    position: absolute;
    top: 3px;
    margin: 0;
    display: flex;
    gap: 8px;
    white-space: nowrap;
    color: var(--mut);
    font-size: 12px;
  }
  .kx p span {
    position: static;
    transform: none;
  }
  .kx p .t {
    color: var(--ink);
    font-weight: 600;
  }
  .kd {
    display: flex;
    align-items: center;
    margin-left: auto;
  }
  .kl .kd em {
    margin: 0;
    min-width: 112px;
    text-align: center;
  }
  .kd button {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    color: var(--mut);
  }
  .kd button:hover {
    background: var(--soft);
  }
  .kd button:disabled {
    opacity: 0.3;
    background: none;
  }
  .kd ha-icon {
    --mdc-icon-size: 20px;
    width: 20px;
    height: 20px;
  }
  .kg {
    display: grid;
    grid-template-columns: 30px minmax(0, 1fr);
    grid-template-rows: 76px 20px;
  }
  .ky {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    font-size: 11.5px;
    color: var(--mut);
  }
  .ky em {
    font-style: normal;
    line-height: 1;
    margin: -5px 0;
  }
  .kp {
    position: relative;
    border-top: 1px dashed var(--line);
    border-bottom: 1px solid var(--line);
  }
  .kp svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .kp polyline {
    fill: none;
    vector-effect: non-scaling-stroke;
    stroke-linejoin: round;
  }
  .kp .tp {
    stroke: var(--tmp);
    stroke-width: 2.25;
  }
  .kp .ml {
    stroke: var(--ink);
    stroke-width: 1.5;
    stroke-dasharray: 5 5;
    opacity: 0.65;
  }
  .kp i {
    position: absolute;
    bottom: 0;
    background: var(--ambbar);
    opacity: 0.4;
    border-radius: 2px 2px 0 0;
  }
  .kp s {
    position: absolute;
    top: 0;
    bottom: 0;
    background: var(--ambbar);
    opacity: 0.22;
  }
  .kp s.cooling {
    background: var(--hum);
  }
  .kx {
    grid-column: 2;
    position: relative;
    font-size: 11.5px;
    color: var(--mut);
  }
  .kx span {
    position: absolute;
    top: 6px;
    transform: translateX(-50%);
  }
  .kl {
    display: flex;
    align-items: center;
    gap: 16px;
    margin: 12px 2px 10px;
    font-size: 12.5px;
    color: var(--mut);
  }
  .kl span {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .kl i {
    width: 16px;
    border-top: 2.5px solid var(--tmp);
  }
  .kl .ml i {
    border-top: 2px dashed var(--ink);
    opacity: 0.65;
  }
  .kl .wt2 i {
    height: 10px;
    width: 10px;
    border: 0;
    border-radius: 2px;
    background: var(--ambbar);
    opacity: 0.55;
  }
  .kl em {
    margin-left: auto;
    font-style: normal;
  }
  .vkk .wait {
    padding: 28px 0;
  }
  .kv {
    display: flex;
    gap: 8px;
    margin: 4px 0 0;
  }
  .km {
    display: flex;
    flex: 1;
    border: 1px solid var(--line);
    background: var(--soft);
    border-radius: 11px;
    padding: 2px;
  }
  .km button {
    flex: 1;
    min-width: 34px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 9px;
    color: var(--mut);
  }
  .km ha-icon {
    --mdc-icon-size: 19px;
    width: 19px;
    height: 19px;
  }
  .km [aria-pressed="true"] {
    background: var(--accbg);
    color: var(--acc);
    box-shadow: inset 0 0 0 1px var(--acc);
  }
  .kv label {
    position: relative;
    color: var(--mut);
  }
  .kv label ha-icon {
    position: absolute;
    left: 9px;
    top: 12px;
    --mdc-icon-size: 17px;
    width: 17px;
    height: 17px;
    pointer-events: none;
  }
  .kv select {
    height: 42px;
    width: 104px;
    max-width: none;
    padding: 0 2px 0 30px;
    border-radius: 11px;
    font-size: 13px;
    color: var(--ink);
  }

  .mt {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: start;
    gap: 8px 24px;
  }
  .mini .nums {
    margin: 0;
  }
  .mf {
    display: flex;
    gap: 26px;
  }
  .mf div {
    display: grid;
    gap: 1px;
  }
  .mf span {
    font-size: 12.5px;
    color: var(--mut);
  }
  .mf b {
    font-size: 15px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  :host([size="l"]) .mf div {
    text-align: right;
  }
  .mb {
    margin-top: 14px;
  }
  .mb .bars {
    position: static;
    height: 84px;
  }
  :host([size="l"]) .mb .bars {
    height: 116px;
  }
  .mb .axis {
    margin: 5px 0 0;
  }
  .mn {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 20px;
    margin-top: 10px;
  }
  .mn p {
    margin: 0;
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 7px;
  }
  button.ri {
    position: relative;
    border: 0;
    padding: 0;
  }
  button.ri::after {
    content: "";
    position: absolute;
    inset: -4px;
  }
  button.fi {
    border: 0;
    padding: 0;
  }
  .sorter .grow b ha-icon {
    --mdc-icon-size: 14px;
    width: 14px;
    height: 14px;
    margin-left: 6px;
    color: var(--mut);
    vertical-align: -1px;
  }
  .sorter button.grow {
    text-align: left;
  }
  .sheet {
    background: var(--card);
    border: 1px solid var(--line);
    width: 100%;
  }
  .sheet.broad {
    max-width: 620px;
  }
  .sheet header .filter {
    margin: 0;
  }
  .fe {
    display: grid;
    gap: 6px;
    margin-bottom: 14px;
  }
  .fe span {
    font-size: 13px;
    color: var(--mut);
  }
  .fe input,
  .fe select {
    height: 48px;
    width: 100%;
    max-width: none;
    box-sizing: border-box;
    border-radius: 12px;
    border: 1px solid var(--mut);
    background: var(--soft);
    color: var(--ink);
    font: inherit;
    font-size: 16px;
    padding: 0 12px;
  }
  .fe input::placeholder {
    color: var(--mut);
  }
  .kn2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .sheet .card {
    border: 0;
    padding: 0;
    background: none;
  }
  .sheet dl {
    margin-top: 14px;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
  .appv {
    max-width: 460px;
    max-height: min(86vh, 760px);
    display: flex;
    flex-direction: column;
    padding: 16px 0 0;
    border-radius: 20px;
    overflow: hidden;
  }
  .appv header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0;
    padding: 0 16px 14px;
  }
  .appv .fi.lit {
    background: var(--accbg);
    color: var(--acc);
  }
  .an {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 1px;
  }
  .an b {
    font-size: 17px;
    font-weight: 600;
  }
  .an span {
    font-size: 13.5px;
    color: var(--mut);
  }
  .appv .ar {
    overflow-y: auto;
    padding: 0 16px 14px;
    display: grid;
    gap: 0;
    align-content: start;
  }
  .appv p {
    margin: 0;
    font-size: 14px;
    font-weight: 400;
  }
  .appv h3 {
    margin: 20px 0 4px;
    font-size: 13px;
    font-weight: 600;
    color: var(--mut);
  }
  .ag {
    background: var(--accbg);
    border-radius: 14px;
    padding: 14px;
    margin-bottom: 12px;
  }
  .appv .ag p {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }
  .ag strong {
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .ag .prog {
    height: 6px;
    margin-top: 10px;
    background: color-mix(in srgb, var(--acc) 22%, transparent);
  }
  .appv dl {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(125px, 1fr));
    gap: 8px;
  }
  .appv dl span {
    background: var(--soft);
    border-radius: 12px;
    padding: 10px 12px;
  }
  .appv dt {
    font-size: 12.5px;
    color: var(--mut);
  }
  .appv dd {
    margin: 2px 0 0;
    font-size: 15px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .appv .attention dd,
  .appv .av {
    color: var(--amb);
  }
  .appv .av {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--ambbg);
    border-radius: 12px;
    padding: 10px 12px;
    margin-bottom: 8px;
    font-weight: 500;
  }
  .appv .al {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 46px;
  }
  .appv .al + .al {
    border-top: 1px solid var(--line);
  }
  .al b {
    font-weight: 550;
    min-width: 76px;
  }
  .al > span {
    color: var(--mut);
    flex: 1;
  }
  .al em {
    font-style: normal;
    font-variant-numeric: tabular-nums;
  }
  .al .tog {
    margin-left: auto;
  }
  .appv .ak {
    color: var(--mut);
    padding: 8px 0;
  }
  .appv .pill {
    height: 46px;
    margin-top: 16px;
  }
  .appv .link {
    min-height: 44px;
    margin-top: 8px;
    justify-self: start;
  }
  .ad {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 8px;
    align-items: end;
    margin-top: 6px;
  }
  .ad span {
    display: grid;
    justify-items: center;
    gap: 4px;
  }
  .ad em {
    font-style: normal;
    font-size: 12px;
    font-variant-numeric: tabular-nums;
  }
  .ad i {
    width: 100%;
    background: var(--acc);
    border-radius: 4px 4px 0 0;
  }
  .ad small {
    font-size: 12px;
    color: var(--mut);
  }
  .kp .ar {
    fill: var(--tmp);
    opacity: 0.1;
    stroke: none;
  }
  .km button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;
  }
  .kv {
    flex-wrap: wrap;
  }
  .km {
    flex: 1 0 100%;
  }
  .kv label {
    flex: 1;
  }
  .vkk .kv select {
    width: 100%;
  }
  @container (min-width:600px) {
    .km {
      flex: 1;
    }
    .kv label {
      flex: none;
    }
    .vkk .kv select {
      width: 128px;
    }
  }
  /* The middle of the chevron is at the middle of the letters, in any font size */
  .pil {
    display: inline-block;
    width: 12px;
    height: 12px;
    margin-left: 6px;
    vertical-align: calc(0.33em - 6px);
    fill: none;
    stroke: var(--mut);
    stroke-width: 1.7;
    transition: transform 0.2s;
  }
  .ri.safe {
    color: var(--good);
  }
  .pil.flipped {
    transform: rotate(180deg);
  }
  .expanded {
    padding: 2px 0 8px;
  }
  .expanded .kn {
    justify-content: space-between;
    gap: 12px;
    margin: 2px 0 14px;
  }
  .expanded .kn strong {
    margin: 0;
  }
  .expanded .kl {
    flex-wrap: wrap;
    gap: 6px 14px;
    margin: 8px 0 0;
  }
  .expanded .kd {
    order: -1;
    width: 100%;
    margin: 0;
    justify-content: space-between;
  }
  .expanded .kd button {
    width: 44px;
    height: 44px;
  }
  .expanded .link {
    min-height: 44px;
  }
  .expanded .src {
    margin: 8px 0 0;
  }
  .expanded + .row {
    border-top: 1px solid var(--line);
  }
  .hp .expanded {
    padding: 12px 0 0;
  }
  .lowbatt {
    font-style: normal;
    color: var(--amb);
  }
  .prog {
    display: block;
    height: 4px;
    border-radius: 2px;
    background: var(--soft);
    margin-top: 7px;
    overflow: hidden;
  }
  .prog u {
    display: block;
    height: 100%;
    background: var(--acc);
    border-radius: 2px;
  }
  .fg.compact {
    gap: 8px;
  }
  .fg.compact + .card {
    margin-top: 8px;
  }
  .compact .fx.sp {
    min-height: 0;
    align-items: flex-start;
  }
  .compact .sp img,
  .compact .art {
    width: 76px;
    height: 76px;
  }
  .compact .sk {
    flex-wrap: wrap;
  }
  .compact .vol {
    flex: 1 0 100%;
    max-width: none;
    margin: 0;
  }
  .compact .rnd {
    width: 44px;
    height: 44px;
  }
  .fg,
  :host([size="l"]) .lights.rl {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(178px, 1fr));
    gap: 12px;
  }
  .fx {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    min-height: 122px;
    padding: 12px 14px;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 16px;
  }
  .fx > * {
    position: relative;
  }
  .fx .fo {
    position: absolute;
    inset: 0;
    border-radius: 16px;
  }
  .fx::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: var(--v, 0);
    background: var(--accbg);
    transition: width 0.4s;
  }
  .f1 {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-height: 44px;
    pointer-events: none;
  }
  .f1 button {
    pointer-events: auto;
  }
  .fi {
    display: grid;
    place-items: center;
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--soft);
    color: var(--mut);
  }
  .fi ha-icon {
    --mdc-icon-size: 22px;
    width: 22px;
    height: 22px;
  }
  .fx.act .fi {
    color: var(--acc);
    background: var(--accbg);
  }
  .fx.hot .fi {
    color: var(--amb);
    background: var(--ambbg);
  }
  .fx.running .fi {
    background: var(--acc);
    color: var(--card);
  }
  .fx.ok .fi {
    color: var(--good);
  }
  .fx.bad .fi {
    color: var(--bad);
    background: var(--badbg);
  }
  .fx.bad {
    border-color: color-mix(in srgb, var(--bad) 55%, var(--line));
  }
  .fh2 {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .fh2 strong {
    font-size: 19px;
    font-weight: 550;
    letter-spacing: -0.02em;
    white-space: nowrap;
  }
  .fh2 small {
    display: flex;
    align-items: center;
    gap: 2px;
    font-size: 12.5px;
    color: var(--mut);
  }
  .fh2 small ha-icon {
    --mdc-icon-size: 15px;
    width: 15px;
    height: 15px;
  }
  .fh2 .pill {
    height: 38px;
    padding: 0 11px;
    border-radius: 11px;
  }
  .fh2 .rnd {
    width: 38px;
    height: 38px;
  }
  .fx > b {
    display: block;
    padding-top: 8px;
    font-weight: 600;
    font-size: 14.5px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    pointer-events: none;
  }
  .f2 {
    font-size: 13px;
    color: var(--mut);
    line-height: 1.35;
    pointer-events: none;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .fx.bad .f2 {
    color: var(--bad);
  }
  .fx.running .f2 {
    color: var(--ink);
  }
  .f2 .refill {
    font-style: normal;
    color: var(--amb);
    font-weight: 600;
  }
  :host([size="l"]) .rl .light {
    flex-direction: column;
    align-items: stretch;
    height: 122px;
    padding: 12px 14px;
  }
  .rl .ico {
    width: 44px;
    height: 44px;
    border-radius: 50%;
  }
  .rl .txt {
    flex: none;
    height: auto;
    margin-top: 0;
    padding: 8px 0 0;
    text-align: left;
  }
  .rl .txt b {
    font-size: 14.5px;
  }
  .rl .txt span {
    font-size: 13px;
  }
  :host([size="l"]) .gg.rg {
    grid-template-columns: repeat(auto-fill, minmax(178px, 1fr));
  }
  .rg .vin {
    height: 104px;
  }
  .fx.sp {
    grid-column: 1/-1;
    flex-direction: row;
    gap: 14px;
    align-items: center;
    padding: 12px;
  }
  .sp img,
  .sp .art {
    width: 96px;
    height: 96px;
    border-radius: 11px;
    object-fit: cover;
    flex: none;
    background: var(--soft);
    display: grid;
    place-items: center;
    color: var(--mut);
  }
  .sp .art ha-icon {
    --mdc-icon-size: 34px;
    width: 34px;
    height: 34px;
  }
  .sm {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 4px;
  }
  .sm .grow {
    text-align: left;
  }
  .sm small {
    display: block;
    font-size: 12.5px;
    color: var(--mut);
  }
  .sm b {
    font-size: 16px;
  }
  .sk {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .sk .rnd:not(.pri):first-child {
    margin-left: -10px;
  }
  .vol {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    max-width: 260px;
    margin-left: auto;
    color: var(--mut);
  }
  .vol ha-icon {
    --mdc-icon-size: 19px;
    width: 19px;
    height: 19px;
  }
  .vol input {
    flex: 1;
    min-width: 0;
    height: 28px;
    margin: 0;
    appearance: none;
    -webkit-appearance: none;
    background: none;
    cursor: pointer;
  }
  .vol input::-webkit-slider-runnable-track {
    height: 6px;
    border-radius: 3px;
    background: linear-gradient(90deg, var(--acc) var(--w), var(--soft) var(--w));
  }
  .vol input::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 18px;
    height: 18px;
    margin-top: -6px;
    border-radius: 50%;
    background: var(--acc);
    border: 3px solid var(--card);
  }
  .vol input::-moz-range-track {
    height: 6px;
    border-radius: 3px;
    background: var(--soft);
  }
  .vol input::-moz-range-progress {
    height: 6px;
    border-radius: 3px;
    background: var(--acc);
  }
  .vol input::-moz-range-thumb {
    width: 14px;
    height: 14px;
    border: 0;
    border-radius: 50%;
    background: var(--acc);
  }
  .sf {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
    gap: 14px;
    margin-bottom: 18px;
  }
  .ff {
    padding: 16px;
    display: grid;
    grid-template-rows: auto 1fr auto;
    gap: 12px;
  }
  .ff.bad {
    border-color: color-mix(in srgb, var(--bad) 55%, var(--line));
  }
  .ft {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-width: 0;
  }
  .ft .ri {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    color: var(--good);
  }
  .ft .ri ha-icon {
    --mdc-icon-size: 26px;
    width: 26px;
    height: 26px;
  }
  .bad .ft .ri {
    background: var(--badbg);
    color: var(--bad);
  }
  .fn {
    display: grid;
    flex: 1;
    min-width: 0;
  }
  .fn > span {
    font-size: 13px;
    color: var(--mut);
  }
  .fn strong {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .bad .fn strong {
    color: var(--bad);
  }
  .ft em {
    align-self: start;
    display: flex;
    align-items: center;
    gap: 3px;
    font-style: normal;
    font-size: 12.5px;
    color: var(--mut);
  }
  .ft em ha-icon {
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .ft em.warn {
    color: var(--amb);
  }
  .ft em.crit {
    color: var(--bad);
  }
  .fl {
    display: grid;
    gap: 5px;
    align-content: start;
  }
  .fl span {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--mut);
  }
  .fl ha-icon {
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .fl .bad {
    color: var(--bad);
  }
  .ff > .pill {
    width: 100%;
    height: 46px;
    border-radius: 12px;
  }
  .ff .am {
    display: flex;
    flex-wrap: nowrap;
    padding: 0;
  }
  .am button {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 0 4px;
    min-height: 46px;
  }
  .am:has(button:nth-child(4)) {
    flex-wrap: wrap;
  }
  .am:has(button:nth-child(4)) button {
    flex: 1 1 40%;
  }
  .am ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .lk {
    columns: 4 310px;
    column-gap: 16px;
    margin-top: 16px;
  }
  .lk section {
    break-inside: avoid;
    margin-bottom: 16px;
    padding: 6px 12px 12px;
    display: grid;
    gap: 8px;
  }
  .lk header {
    margin: 0;
    min-height: 48px;
  }
  .lk header .grow {
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 44px;
  }
  .lk header .grow ha-icon {
    color: var(--mut);
  }
  .lk header .grow b {
    font-size: 15px;
  }
  .lk header .grow span {
    margin-left: auto;
    font-size: 13px;
  }
  .lk .light {
    border-radius: 12px;
    height: 62px;
    background: var(--bg);
  }
  .tre {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
    gap: 24px;
    align-items: start;
  }
  .tre .head,
  :host([size="l"]) .duo > div > .head:first-child,
  .gx .head {
    margin-top: 0 !important;
  }
  .gx {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
  }
  .gx .head {
    min-height: 55px;
  }
  .gg {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 12px;
  }
  .gf {
    padding: 12px;
    display: grid;
    gap: 12px;
  }
  .vin {
    position: relative;
    height: 150px;
    border-radius: 12px;
    overflow: hidden;
    background: linear-gradient(150deg, #b9d9f2, #e6f2fb);
    touch-action: none;
    cursor: ns-resize;
    user-select: none;
    -webkit-user-select: none;
  }
  :host([dark]) .vin {
    background: linear-gradient(20deg, #28598c, #243a72 45%, #1f2c58);
  }
  .vin i {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    background: color-mix(in srgb, var(--mut) 62%, var(--card));
    border-bottom: 4px solid var(--mut);
    transition: height 0.4s;
    min-height: 4px;
  }
  .vin.drag i {
    transition: none;
  }
  .vin u {
    position: absolute;
    left: 50%;
    bottom: -2px;
    width: 28px;
    height: 28px;
    margin-left: -14px;
    transform: translateY(50%);
    border-radius: 50%;
    background: #fff;
    color: #1d2733;
    display: grid;
    place-items: center;
    text-decoration: none;
    box-shadow: 0 1px 5px rgb(0 0 0/0.4);
  }
  .vin i[style="height:100%"] u {
    transform: translateY(-4px);
  }
  .vin i[style="height:0%"] u {
    transform: translateY(80%);
  }
  .vin u ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .gn b {
    display: block;
    font-weight: 600;
    font-size: 14.5px;
  }
  .gn span {
    font-size: 13px;
    color: var(--mut);
  }
  .gf .seg button {
    flex: 1;
  }
  :host([size="l"]) .mal {
    max-width: none;
  }
  :host([size="l"]) .mal .meterbox {
    padding: 18px 0;
    margin-bottom: 18px;
  }
  :host([size="l"]) .mal .meterbox .facts {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 0;
  }
  :host([size="l"]) .mal .meterbox .facts div {
    padding: 0 22px;
  }
  :host([size="l"]) .mal .meterbox .facts div + div {
    border-left: 1px solid var(--line);
  }
  :host([size="l"]) .mal .meterbox .facts b {
    font-size: 24px;
  }
  :host([size="l"]) .bt {
    max-width: none;
  }
  :host([size="l"]) .bt .list {
    background: none;
    border: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
    gap: 12px;
  }
  :host([size="l"]) .bt .row {
    position: relative;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 16px;
    padding: 14px;
    gap: 12px;
    align-items: start;
  }
  :host([size="l"]) .bt .row .tag {
    position: absolute;
    right: 14px;
    top: 21px;
    font-size: 17px;
    color: var(--ink);
  }
  :host([size="l"]) .bt .row .ri {
    position: absolute;
  }
  :host([size="l"]) .bt .row .grow {
    padding-top: 46px;
    min-height: 0;
  }
  :host([size="l"]) .bt .row .meter {
    margin-top: 12px;
  }
  :host([size="l"]) .bt .row.gone .tag {
    font-size: 13px;
    top: 24px;
    color: var(--mut);
  }
  :host([size="l"]) .bt .row.warn .tag {
    color: var(--amb);
  }
  :host([size="l"]) .bt .row.crit .tag {
    color: var(--bad);
  }
  .wxl {
    display: grid;
    grid-template-columns: minmax(300px, 360px) minmax(0, 1fr);
    gap: 16px;
  }
  .wxl.solo {
    grid-template-columns: minmax(0, 560px);
  }
  .wxl .wxn {
    padding: 20px;
    align-content: start;
  }
  .wxl .wxn strong {
    font-size: 46px;
  }
  .wxl .wxn > .wi {
    --mdc-icon-size: 68px;
    width: 68px;
    height: 68px;
  }
  .wxl .wf {
    grid-auto-flow: row;
    grid-template-columns: 1fr 1fr;
    gap: 16px 8px;
    margin-top: 18px;
    padding-top: 18px;
  }
  .wg {
    padding: 16px 10px 14px;
  }
  .wg h2 {
    padding: 0 8px 12px;
  }
  .wr {
    display: grid;
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
  }
  .wr div {
    display: grid;
    justify-items: center;
    gap: 8px;
  }
  .wr span {
    font-size: 12.5px;
    color: var(--mut);
  }
  .wr .wi {
    --mdc-icon-size: 24px;
    width: 24px;
    height: 24px;
  }
  .wp {
    position: relative;
    height: 120px;
    margin-top: 4px;
  }
  .wp svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .wp polyline {
    fill: none;
    stroke: var(--tmp);
    stroke-width: 2.5;
    vector-effect: non-scaling-stroke;
    stroke-linejoin: round;
  }
  .wp polygon {
    fill: var(--tmp);
    opacity: 0.1;
  }
  .wp b {
    position: absolute;
    transform: translate(-50%, -150%);
    font-size: 13.5px;
    font-weight: 600;
  }
  .wr.regn {
    border-top: 1px solid var(--line);
    padding-top: 8px;
  }
  .regn div {
    grid-template-rows: 34px 16px;
    align-items: end;
    gap: 4px;
  }
  .regn i {
    width: min(16px, 60%);
    background: var(--hum);
    border-radius: 3px 3px 0 0;
  }
  .regn em {
    font-style: normal;
    font-size: 12px;
    color: var(--hum);
  }
  .wdl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
  }
  .wdl .card {
    display: grid;
    justify-items: center;
    gap: 10px;
    padding: 16px 10px;
  }
  .wdl b {
    font-weight: 600;
  }
  .wdl b::first-letter {
    text-transform: uppercase;
  }
  .wdl .wi {
    --mdc-icon-size: 36px;
    width: 36px;
    height: 36px;
  }
  .wdl .tt {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .wdl strong {
    font-size: 22px;
    font-weight: 600;
  }
  .wdl .tt i {
    font-style: normal;
    font-size: 16px;
    color: var(--mut);
  }
  .wdl em {
    font-style: normal;
    font-size: 13px;
    color: var(--mut);
    display: flex;
    align-items: center;
    gap: 3px;
    min-height: 18px;
  }
  .wdl em ha-icon {
    --mdc-icon-size: 14px;
    width: 14px;
    height: 14px;
    color: var(--hum);
  }
  :host([size="l"]) .cams.large {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  :host([size="l"]) .duo {
    gap: 24px;
  }
  :host([size="l"]) .duo .narrow {
    max-width: none;
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      transition: none !important;
    }
  }
  /* Color has one role each. Yellow: lights on. Blue: selected or tappable. Red: needs action. */
  :host {
    --fill: #ffe7b3;
    --edge: #a06a00;
    --amb: #855600;
    --bg: #eef2f6;
    --card: #fff;
    --line: #d3dbe4;
    --soft: #e8edf3;
    --ink: #16202b;
    --mut: #4e5c6c;
    --acc: #1c5d8c;
    --accbg: #dcebf6;
    --bad: #a8231b;
    --badbg: #fce6e4;
    --good: #1b6e40;
    --goodbar: #2f9c60;
    --ambbar: #c98a1b;
    --hum: #1c5d8c;
    --on: #e0a53a;
    --onink: #2b1c00;
    --tmp: #b04a2c;
  }
  :host([dark]) {
    --fill: #463a22;
    --edge: #d9ab57;
    --amb: #f0c987;
    --bg: #0e1319;
    --card: #171e27;
    --line: #2b3542;
    --soft: #232c38;
    --ink: #f1f5f9;
    --mut: #abb7c4;
    --acc: #94c7ee;
    --accbg: #1e3344;
    --bad: #ffa39c;
    --badbg: #38201f;
    --good: #86d3a5;
    --goodbar: #5fb884;
    --ambbar: #d9ab57;
    --hum: #94c7ee;
    --on: #dfb368;
    --onink: #231800;
    --tmp: #eda58e;
  }
  .card,
  .room,
  .light,
  .hero,
  .filter {
    border-radius: 16px;
  }
  .chip {
    border-radius: 20px;
    padding: 0 14px 0 12px;
  }
  h1 {
    font-size: 26px;
    font-weight: 550;
    letter-spacing: -0.025em;
  }
  .chip.warm ha-icon {
    color: var(--amb);
  }
  .quick .chip {
    background: none;
    color: var(--ink);
  }
  .quick .chip ha-icon {
    color: var(--acc);
  }
  .chip.bad {
    background: var(--badbg);
    border-color: var(--bad);
    color: var(--bad);
  }
  .filter {
    padding: 4px;
    border-radius: 16px;
  }
  .filter button {
    border-radius: 11px;
  }
  .filter.mini {
    border-radius: 13px;
    padding: 3px;
  }
  .filter.mini button {
    border-radius: 9px;
  }
  .filter.subs button {
    flex-direction: column;
    gap: 3px;
    height: 54px;
    font-size: 11.5px;
    padding: 0 2px;
  }
  .filter.subs ha-icon {
    --mdc-icon-size: 20px;
    width: 20px;
    height: 20px;
  }
  .filter.subs span {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  main > .rh {
    gap: 12px;
  }
  main > .rh > .grow {
    align-content: start;
  }
  /* The back button is centred on the title, which starts at the same height on every page */
  .rh > .rnd {
    flex: none;
    margin-top: -4px;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 12px;
  }
  .rh h1 {
    overflow-wrap: anywhere;
  }
  .sum {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 14px;
    margin-top: 2px;
  }
  .sum button {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 28px;
    font-size: 15px;
    font-weight: 500;
    color: var(--mut);
  }
  .sum ha-icon {
    --mdc-icon-size: 17px;
    width: 17px;
    height: 17px;
  }
  .rnd {
    border-radius: 12px;
    color: var(--mut);
  }
  .rnd.pri {
    color: var(--acc);
  }
  .add {
    color: var(--acc);
  }
  .wide {
    width: 100%;
    margin-top: 14px;
    height: 48px;
    border-radius: 14px;
    background: none;
    border-style: dashed;
    border-color: var(--mut);
  }
  .charts {
    grid-template-columns: 1fr !important;
  }
  .leg {
    display: flex;
    align-items: flex-start;
    gap: 20px;
  }
  .leg button {
    min-height: 44px;
  }
  .leg span {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12.5px;
    color: var(--mut);
  }
  .leg b {
    font-size: 21px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .leg i {
    width: 16px;
    height: 0;
    border-top: 2.5px solid var(--tmp);
  }
  .leg .hum i {
    border-top: 2.5px dashed var(--hum);
  }
  .leg em {
    margin-left: auto;
    font-style: normal;
    font-size: 12.5px;
    color: var(--mut);
  }
  .plot.two {
    margin-right: 32px;
  }
  .marks.two {
    margin-right: 32px;
  }
  .grid em.tmp {
    color: var(--tmp);
  }
  .grid em.hum {
    color: var(--hum);
  }
  .grid em.right {
    right: auto;
    left: calc(100% + 8px);
  }
  .line polyline.tmp {
    stroke: var(--tmp);
  }
  .line polyline.hum {
    stroke: var(--hum);
    stroke-dasharray: 5 4;
  }
  .pt.tmp {
    background: var(--tmp);
  }
  .pt.hum {
    background: var(--hum);
  }
  .chart {
    padding: 12px 14px 14px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 12px;
    font-size: 13px;
  }
  thead th {
    font-weight: 500;
    color: var(--mut);
    text-align: right;
    padding: 4px 0;
  }
  tbody th {
    font-weight: 500;
    color: var(--mut);
    text-align: left;
  }
  tbody td {
    text-align: right;
    font-weight: 600;
  }
  tbody tr > * {
    border-top: 1px solid var(--line);
    padding: 9px 0;
  }
  .chip.act {
    background: var(--accbg) !important;
    border-color: var(--acc);
    color: var(--acc) !important;
  }
  .chip.act ha-icon {
    color: inherit !important;
  }
  .mode {
    padding: 2px 12px;
  }
  .mode .row {
    border: 0;
  }
  .opts {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 0 0 10px;
  }
  .opts button {
    min-height: 44px;
    padding: 0 14px;
    border-radius: 11px;
    border: 1px solid var(--line);
    background: var(--soft);
    font-weight: 500;
    font-size: 13px;
  }
  .opts [aria-pressed="true"] {
    background: var(--accbg);
    border-color: var(--acc);
    color: var(--acc);
    font-weight: 600;
  }
  details {
    border-top: 1px solid var(--line);
  }
  summary {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 46px;
    cursor: pointer;
    color: var(--mut);
    font-size: 13px;
    list-style: none;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary::after {
    content: "";
    margin: 0 5px 4px auto;
    width: 7px;
    height: 7px;
    border: solid var(--mut);
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }
  details[open] > summary::after {
    transform: rotate(-135deg);
    margin-bottom: -4px;
  }
  summary ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  details.card.fold {
    padding: 0 12px;
    margin-top: 14px;
  }
  :host([size="l"]) details.card.fold {
    margin-top: 0;
  }
  /* The first one sits right below its heading, like any other card */
  .over > .head + .u > .fold {
    margin-top: 0;
  }
  :host([size="l"]) .over > .u + .u > details.card.fold {
    margin-top: 14px;
  }
  .fold > summary {
    min-height: 56px;
    color: var(--ink);
  }
  .fold > summary > ha-icon {
    color: var(--mut);
  }
  .fold > .list {
    border-top: 1px solid var(--line);
    padding: 0 0 6px;
  }
  .fold > .list > :first-child {
    border-top: 0;
  }
  .sub {
    border-top: 1px solid var(--line);
  }
  .sub > summary {
    color: var(--ink);
    font-weight: 500;
  }
  .sub > .row {
    padding-left: 12px;
  }
  /* Groups of pages that can be shortcuts */
  .links > summary {
    gap: 12px;
    min-height: 52px;
  }
  .links > summary ha-icon {
    color: var(--mut);
  }
  .links > summary span {
    flex: 1;
  }
  .links > summary em {
    font-style: normal;
    font-size: 12.5px;
    font-weight: 400;
    color: var(--mut);
  }
  .links > .row {
    padding-left: 0;
  }
  .shortcuts {
    scroll-margin-top: calc(var(--top, 0px) + 88px);
  }
  .shortcuts .sorter {
    margin: 10px 0 0;
  }
  .shortcuts .add.wide {
    margin: 10px 0 12px;
  }
  .chc {
    border-top: 1px solid var(--line);
    padding-bottom: 12px;
  }
  .chc:first-child {
    border-top: 0;
  }
  .chc > .row,
  .chc + .row {
    border-top: 0;
  }
  .chc + .row {
    border-top: 1px solid var(--line);
  }
  .chc > .opts.one {
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
  }
  .chc.isopen > .row .ri {
    background: var(--badbg);
    color: var(--bad);
  }
  .fold .hint {
    margin: 12px 0 4px;
  }
  .auto {
    display: flex;
    width: 100%;
    justify-content: space-between;
    gap: 12px;
    align-items: center;
    min-height: 44px;
    border-top: 1px solid var(--line);
    font-size: 13.5px;
  }
  .auto em {
    font-style: normal;
    color: var(--mut);
    font-size: 12.5px;
    flex: none;
  }
  .hint {
    color: var(--mut);
    font-size: 13px;
    padding: 10px 0;
    border-top: 1px solid var(--line);
  }
  .hint.lead {
    border: 0;
    padding: 0;
  }
  .scenes {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .scenes button {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 54px;
    padding: 8px 14px;
    font-weight: 500;
  }
  .scenes ha-icon {
    color: var(--acc);
  }
  .scenes .ran {
    background: var(--accbg);
    border-color: var(--acc);
  }
  .pick {
    max-width: 520px;
    max-height: min(80vh, 680px);
    display: flex;
    flex-direction: column;
    padding: 16px 16px 6px;
    border-radius: 18px;
  }
  .pick header {
    margin: 0 0 10px;
  }
  .pick .res {
    display: block;
    overflow-y: auto;
    margin: 6px 0 0;
  }
  .pick .row {
    display: flex;
    margin: 0;
  }
  .pick .row .grow {
    display: block;
    margin: 0;
  }
  .pick .pill {
    flex: none;
    height: 42px;
    font-size: 13px;
  }
  .search {
    flex: none;
    display: flex;
    align-items: center;
    gap: 8px;
    height: 46px;
    padding: 0 12px;
    border-radius: 12px;
    border: 1px solid var(--mut);
    color: var(--mut);
  }
  .search input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    color: var(--ink);
    font: inherit;
    font-size: 16px;
  }
  .search:focus-within {
    outline: 2px solid var(--acc);
  }
  .search input::placeholder {
    color: var(--mut);
  }
  .scrim {
    grid-template-columns: minmax(0, 1fr);
  }
  /* Dialogs with a text field are at the top on phones, above the keyboard */
  :host([size="s"]) .scrim.top {
    --space: calc(12px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px)));
    place-items: start center;
    padding-top: var(--space);
    top: var(--free-top, 0px);
  }
  :host([size="s"]) .scrim.top > * {
    max-height: calc(var(--free, 100dvh) - var(--space) - 12px);
    overflow-y: auto;
    box-sizing: border-box;
  }
  :host([size="s"]) .scrim.top > .pick {
    overflow: hidden;
  }
  .pick header p {
    color: var(--ink);
    font-size: 17px;
    margin: 0;
  }
  .head {
    padding-bottom: 7px;
    min-height: 51px;
  }
  .head:has(.pill),
  .head:has(.seg) {
    margin-top: 14px;
  }
  .head .pill {
    height: 40px;
  }
  .sorter {
    overflow: visible;
  }
  .sorter .row {
    position: relative;
    background: var(--card);
    gap: 8px;
  }
  .sorter.drag .row {
    transition: transform 0.15s;
  }
  .sorter.drag .row.held {
    transition: none;
    z-index: 3;
    margin: 0 -12px;
    padding-inline: 12px;
    border-radius: 12px !important;
    border-color: transparent;
    box-shadow:
      0 0 0 1px var(--acc),
      0 10px 26px rgb(0 0 0/0.35);
  }
  .sorter .row:first-child {
    border-radius: 16px 16px 0 0;
  }
  .sorter .row:last-child {
    border-radius: 0 0 16px 16px;
  }
  .grip {
    display: grid;
    place-items: center;
    width: 40px;
    height: 44px;
    margin-left: -8px;
    color: var(--mut);
    cursor: grab;
    touch-action: none;
    flex: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }
  .hint.lead {
    margin-bottom: 10px !important;
  }
  .lbl {
    margin: 14px 2px 7px;
  }
  .floor {
    margin-top: 12px;
  }
  .grp {
    padding: 12px;
    margin-bottom: 8px;
  }
  .grp .both {
    margin: 0;
  }
  .grp .both .pill {
    background: var(--soft);
    height: 46px;
  }
  .grp p {
    font-size: 12.5px;
    color: var(--mut);
    margin-top: 9px;
    text-align: center;
  }
  .temp div {
    align-items: center;
    gap: 10px;
  }
  .temp em {
    display: inline-flex;
    align-items: center;
    gap: 2px;
  }
  .temp em ha-icon {
    --mdc-icon-size: 15px;
    width: 15px;
    height: 15px;
  }
  .temp em.high {
    color: var(--amb);
    font-weight: 600;
  }
  .temp > span {
    color: var(--ink);
    font-weight: 600;
  }
  .spark.duo2 {
    height: 36px;
  }
  .spark.duo2 .tmp {
    stroke: var(--tmp);
    stroke-width: 2;
  }
  .spark.duo2 .hum {
    stroke: var(--hum);
    stroke-dasharray: 4 3;
  }
  .key {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 12px;
    font-size: 12.5px;
    color: var(--mut);
  }
  .key span {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .key i {
    width: 16px;
    border-top: 2.5px solid var(--tmp);
  }
  .key .hum i {
    border-top: 2.5px dashed var(--hum);
  }
  .key em {
    margin-left: auto;
    font-style: normal;
  }
  .sortby {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12.5px;
    color: var(--mut);
  }
  .sortby select {
    color: var(--ink);
    height: 40px;
    border-radius: 11px;
    font-size: 16px;
    max-width: none;
  }
  .filter.stat button {
    flex-direction: column;
    gap: 1px;
    height: 54px;
    font-size: 11.5px;
  }
  .filter.stat em {
    font-size: 17px;
    font-weight: 600;
    opacity: 1;
    color: var(--ink);
  }
  .filter.stat .crit em {
    color: var(--bad);
  }
  .filter.stat .warn em {
    color: var(--amb);
  }
  .filter.stat .good em {
    color: var(--good);
  }
  .gone .meter {
    display: none;
  }
  .gone .tag {
    color: var(--mut);
  }
  .chip.waste {
    gap: 6px;
  }
  .chip.waste img {
    width: 26px;
    height: 26px;
    border-radius: 7px;
    flex: none;
    box-shadow: 0 0 0 1px var(--mut);
  }
  .chip.waste span {
    margin-left: 3px;
  }
  .chip.waste img:first-child {
    margin-left: -4px;
  }
  .price.p-low ha-icon {
    color: var(--good) !important;
  }
  .price.p-mid ha-icon {
    color: var(--amb) !important;
  }
  .price.p-high ha-icon {
    color: var(--bad) !important;
  }
  .rm .big-t ha-icon.hv {
    margin-right: 1px;
  }
  .hv {
    --mdc-icon-size: 17px;
    width: 17px;
    height: 17px;
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    flex: none;
    line-height: 0;
  }
  .hv.heat {
    color: var(--tmp) !important;
  }
  .hv.cool {
    color: var(--hum) !important;
  }
  .temp div .hv {
    margin: 0 -4px 0 -6px;
  }
  .wi {
    color: var(--mut);
  }
  .wi.sun {
    color: var(--amb);
  }
  .wi.wet {
    color: var(--hum);
  }
  .wx {
    display: flex;
    align-items: center;
    gap: 13px;
    width: 100%;
    padding: 12px 10px 12px 14px;
    text-align: left;
    margin-bottom: 10px;
  }
  .wx > .wi {
    --mdc-icon-size: 34px;
    width: 34px;
    height: 34px;
    flex: none;
  }
  .wx > ha-icon:last-child {
    color: var(--mut);
    --mdc-icon-size: 20px;
    width: 20px;
    height: 20px;
    flex: none;
  }
  .wx .grow {
    display: block;
    min-width: 0;
  }
  .wx b {
    display: block;
    font-size: 15px;
    font-weight: 600;
  }
  .wx .grow > span {
    display: block;
    font-size: 14px;
    margin-top: 2px;
    white-space: normal;
    color: var(--ink);
  }
  .wx .wt {
    margin-top: 3px;
  }
  .wx .wt .sub {
    color: var(--mut);
    font-size: 13px;
  }
  .wt {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    margin-top: 5px;
  }
  .wt em {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-style: normal;
    font-size: 13px;
    font-weight: 550;
    color: var(--amb);
  }
  .wt ha-icon {
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .wxn {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 16px;
    padding: 16px;
  }
  .wxn > .wi {
    --mdc-icon-size: 56px;
    width: 56px;
    height: 56px;
  }
  .wxn .grow {
    display: block;
  }
  .wxn strong {
    display: block;
    font-size: 38px;
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }
  .wxn .grow span {
    color: var(--mut);
    font-size: 14px;
  }
  .wxn p {
    width: 100%;
    margin-top: 12px;
    font-size: 14.5px;
  }
  .wxn .wt {
    width: 100%;
  }
  .wf {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    width: 100%;
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--line);
    text-align: center;
  }
  .wf div {
    display: grid;
    justify-items: center;
    gap: 2px;
  }
  .wf ha-icon {
    color: var(--mut);
    --mdc-icon-size: 20px;
    width: 20px;
    height: 20px;
  }
  .wf b {
    font-weight: 600;
    font-size: 14px;
  }
  .wf span {
    font-size: 12px;
    color: var(--mut);
  }
  .wh {
    display: flex;
    overflow-x: auto;
    padding: 12px 6px;
    scrollbar-width: none;
  }
  .wh div {
    flex: 0 0 50px;
    display: grid;
    justify-items: center;
    gap: 6px;
    font-size: 12.5px;
  }
  .wh span {
    color: var(--mut);
  }
  .wh .wi {
    --mdc-icon-size: 24px;
    width: 24px;
    height: 24px;
  }
  .wh b {
    font-size: 14.5px;
    font-weight: 600;
  }
  .wh em {
    font-style: normal;
    color: var(--hum);
    font-size: 12px;
    min-height: 16px;
  }
  .wd .row {
    display: grid;
    grid-template-columns: 76px 26px 54px 32px 1fr 32px;
    gap: 8px;
    align-items: center;
    min-height: 50px;
  }
  .wd b {
    font-weight: 550;
    font-size: 14px;
  }
  .wd b::first-letter {
    text-transform: uppercase;
  }
  .wd .row > b:first-child {
    display: inline-block;
  }
  .wd em {
    font-style: normal;
    color: var(--hum);
    font-size: 12.5px;
    white-space: nowrap;
  }
  .wd span,
  .wd .hi {
    text-align: right;
    font-size: 14px;
    font-variant-numeric: tabular-nums;
  }
  .wd span {
    color: var(--mut);
  }
  .wd i {
    height: 5px;
    border-radius: 3px;
    background: var(--soft);
    position: relative;
  }
  .wd i u {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 3px;
    background: var(--tmp);
    min-width: 5px;
  }
  .src {
    font-size: 12.5px;
    color: var(--mut);
    margin: 12px 2px;
  }
  .ri.cold {
    color: var(--hum);
  }
  .minus {
    color: var(--good) !important;
  }
  .hp {
    padding: 2px 12px 12px;
  }
  .hp .row {
    border: 0;
  }
  .hpm {
    display: flex;
    gap: 6px;
  }
  .hpm button {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    height: 44px;
    border-radius: 11px;
    border: 1px solid var(--line);
    background: var(--soft);
    color: var(--mut);
    font-size: 13px;
    font-weight: 500;
  }
  .hpm ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .hpm [aria-pressed="true"] {
    background: var(--accbg);
    border-color: var(--acc);
    color: var(--acc);
    font-weight: 600;
  }
  .subpage > .key:first-child {
    margin: 0 2px 10px;
  }
  .brk {
    display: grid;
    gap: 5px;
    margin: 10px 0 4px;
    padding: 10px 0;
    border: solid var(--line);
    border-width: 1px 0;
  }
  .brk div {
    display: flex;
    justify-content: space-between;
    font-size: 13.5px;
  }
  .brk span {
    color: var(--mut);
  }
  .brk b {
    font-weight: 550;
    font-variant-numeric: tabular-nums;
  }
  .read b em {
    font-style: normal;
    font-weight: 400;
    color: var(--mut);
    font-size: 12.5px;
    margin-right: 9px;
  }
  .note .dot.gh,
  .mn .dot.gh {
    border-radius: 2px;
    background: repeating-linear-gradient(135deg, var(--mut) 0 2px, transparent 2px 4px);
  }
  .note + .note {
    margin-top: 5px;
  }
  .contract {
    padding: 4px 12px;
  }
  .contract .list {
    padding: 0;
  }
  .contract .hint {
    border: 0;
    padding: 10px 2px 0;
  }
  .contract .warnt {
    color: var(--amb);
  }
  .contract .grow {
    display: block;
  }
  .contract .row .grow > span {
    display: block;
    color: var(--mut);
    font-size: 13px;
    margin-top: 2px;
    white-space: normal;
  }
  .inn {
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .inn input {
    width: 96px;
    height: 44px;
    border-radius: 11px;
    border: 1px solid var(--mut);
    background: var(--soft);
    color: var(--ink);
    font: inherit;
    font-size: 16px;
    text-align: right;
    padding: 0 10px;
  }
  .inn em {
    font-style: normal;
    color: var(--mut);
    font-size: 12.5px;
    width: 52px;
    white-space: nowrap;
  }
  .bill .tag {
    color: var(--ink);
    font-variant-numeric: tabular-nums;
  }
  .bill .tot {
    border-top: 1px solid var(--mut);
  }
  .bill .tot b {
    font-size: 16px;
    font-weight: 650;
  }
  .src b {
    color: var(--ink);
    font-weight: 600;
  }
  .cap > ha-icon {
    color: var(--mut);
    --mdc-icon-size: 22px;
    width: 22px;
    height: 22px;
    flex: none;
    margin: 0 2px;
  }
  .cap.near > ha-icon,
  .cap.near b {
    color: var(--amb);
  }
  .opts {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .opts button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .opts ha-icon {
    --mdc-icon-size: 19px;
    width: 19px;
    height: 19px;
    color: inherit;
  }
  .live .head h2 ha-icon {
    color: var(--amb);
  }
  .newtariff {
    border-top: 1px solid var(--line);
    margin-top: 8px;
  }
  .newtariff .filter {
    margin-top: 12px;
  }
  .inn output {
    min-width: 96px;
    height: 44px;
    box-sizing: border-box;
    border-radius: 11px;
    border: 1px dashed var(--line);
    color: var(--mut);
    font-size: 15px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 0 10px;
  }
  .inn.supplier input {
    width: 158px;
    text-align: left;
  }
  .newtariff a {
    color: var(--acc);
    text-decoration: underline;
  }
  .newtariff .both {
    margin: 14px 0 8px;
  }
  .both .pill.pri {
    background: var(--acc);
    border-color: var(--acc);
    color: var(--card);
    font-weight: 650;
  }
  .dw {
    position: relative;
  }
  .dw.blank::after {
    content: "Velg dato";
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--mut);
    font-size: 15px;
    pointer-events: none;
  }
  .dw.blank .dateinput:not(:focus) {
    color: transparent !important;
  }
  .inn .dateinput {
    width: 158px;
    color-scheme: light;
  }
  :host([dark]) .inn .dateinput {
    color-scheme: dark;
  }
  .inn .dateinput {
    text-align: left;
  }
  .contract .row .rnd {
    margin-right: -8px;
    color: var(--mut);
  }
  :host([size="s"]) .cols {
    grid-template-columns: minmax(0, 1fr);
  }
  .cols > * {
    min-width: 0;
  }
  .stack {
    grid-template-columns: minmax(0, 1fr);
  }
  .stack > * {
    min-width: 0;
  }
  .media .grow {
    min-width: 0;
    overflow: hidden;
  }
  .avw {
    position: relative;
    flex: none;
  }
  .ava {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    overflow: hidden;
    background: var(--accbg);
    color: var(--acc);
    display: grid;
    place-items: center;
    font-weight: 650;
    font-size: 16px;
    border: 1px solid var(--line);
  }
  .ava img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .ava[aria-expanded="true"] {
    box-shadow: 0 0 0 2px var(--acc);
  }
  .bdg {
    position: absolute;
    top: -3px;
    right: -4px;
    min-width: 19px;
    height: 19px;
    padding: 0 5px;
    border-radius: 10px;
    background: var(--acc);
    color: var(--card);
    border: 2px solid var(--bg);
    font-style: normal;
    font-size: 11px;
    font-weight: 700;
    display: grid;
    place-items: center;
    pointer-events: none;
    box-sizing: content-box;
    height: 15px;
    min-width: 9px;
  }
  .away {
    position: fixed;
    inset: 0;
    z-index: 7;
  }
  .menu {
    position: absolute;
    z-index: 8;
    right: 0;
    top: 54px;
    width: 248px;
    padding: 6px;
    border-radius: 16px;
    background: var(--card);
    border: 1px solid var(--line);
    box-shadow: 0 14px 40px rgb(0 0 0/0.45);
    max-height: calc(100dvh - 190px);
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .menu button {
    display: flex;
    align-items: center;
    gap: 13px;
    width: 100%;
    min-height: 48px;
    padding: 0 12px;
    border-radius: 11px;
    text-align: left;
    font-size: 15px;
    font-weight: 500;
    color: var(--ink);
  }
  .menu button:hover,
  .menu button:focus-visible {
    background: var(--soft);
  }
  .menu span {
    flex: 1;
  }
  .menu > div {
    margin-top: 6px;
    padding-top: 6px;
    border-top: 1px solid var(--line);
  }
  .menu .who {
    min-height: 62px;
    font-size: 14.5px;
  }
  .menu .who span {
    min-width: 0;
  }
  .menu .who b,
  .menu .who small {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .menu .who b {
    font-weight: 600;
  }
  .menu .who small {
    margin-top: 1px;
    font-size: 12.5px;
    font-weight: 400;
    color: var(--mut);
  }
  .menu .who > ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
  }
  .menu .pic {
    flex: none;
    width: 40px;
    height: 40px;
    margin-left: -4px;
    border-radius: 50%;
    overflow: hidden;
    display: grid;
    place-items: center;
    background: var(--accbg);
    color: var(--acc);
    font-style: normal;
    font-size: 14px;
    font-weight: 650;
  }
  .menu .pic img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .menu .pic span {
    flex: none;
  }
  .menu ha-icon {
    color: var(--mut);
    --mdc-icon-size: 21px;
    width: 21px;
    height: 21px;
  }
  .menu em {
    font-style: normal;
    font-size: 12.5px;
    font-weight: 650;
    color: var(--card);
    background: var(--acc);
    border-radius: 9px;
    padding: 1px 8px;
  }
  .menu em.quiet {
    color: var(--mut);
    background: var(--soft);
  }
  /* The profile picture and "Done" stay in the same place on every page */
  main > header {
    min-height: 48px;
    align-items: flex-start;
  }
  /* The title, the pencil and the picture stay in place. The background fades into the page */
  main > header {
    position: sticky;
    z-index: 3;
    top: var(--top, var(--header-height, 0px));
    margin: calc(-1 * var(--pt)) calc(-1 * var(--mr)) 8px calc(-1 * var(--ml));
    padding: var(--pt) var(--mr) 6px var(--ml);
    background: var(--bg);
  }
  main > header::after {
    content: "";
    position: absolute;
    inset: 100% 0 auto;
    height: 10px;
    background: linear-gradient(var(--bg), transparent);
    pointer-events: none;
  }
  main > header:has(.menu) {
    z-index: 6;
  }
  main :focus-visible {
    scroll-margin-top: calc(var(--top, 0px) + 88px);
  }
  /* The picture and the pencil are centred on the title */
  main > header > .crn {
    margin-top: -7px;
  }
  .crn {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: none;
  }
  .fin {
    height: 46px !important;
    margin-right: 0 !important;
  }
  .pen {
    width: 40px;
    height: 40px;
    margin: -10px 0 -10px -4px;
    background: none !important;
    border: 0 !important;
  }
  .pen ha-icon {
    color: var(--mut);
    --mdc-icon-size: 16px;
    width: 16px;
    height: 16px;
  }
  .ownwrap {
    display: grid;
    gap: 22px;
    grid-template-columns: minmax(0, 1fr);
  }
  .own .stack,
  .own > .card,
  .own > .lights,
  .own > .cams {
    margin-bottom: 10px;
  }
  .avis .avl {
    overflow-y: auto;
    max-height: min(56vh, 460px);
    padding: 0 16px;
  }
  .avis .kn2 {
    margin: 0;
    padding: 12px 16px 16px;
  }
  .avis .kn2.alle {
    grid-template-columns: 1fr;
    padding-bottom: 0;
  }
  .avis .kn2 .pill {
    flex: 1;
    justify-content: center;
  }
  .avis .avl .list {
    padding: 0;
  }
  .avis .avl .row {
    padding-left: 0;
    padding-right: 0;
  }
  .dlg.pick .res p.hint {
    font-size: 13px;
    font-weight: 400;
    line-height: 1.45;
    margin: 10px 0;
  }
  .card.list + .hint {
    margin-bottom: 10px;
  }
  .toast button + button {
    margin-left: 6px;
  }
  .avis .deep {
    padding-left: 0;
  }
  .deep {
    padding-left: 16px;
  }
  .deep .grow b {
    font-weight: 500;
  }
  :host([size="l"]) .subpage .own > *,
  :host([size="l"]) .subpage .grp2 {
    max-width: 680px;
  }
  .grp2 {
    margin-top: 14px;
  }
  .add.wide + .hint {
    margin-top: 20px;
  }
  .add.sect {
    margin-top: 32px;
  }
  .icf {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .icf input {
    flex: 1;
    min-width: 0;
  }
  .icg {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
    gap: 4px;
    max-height: 144px;
    overflow-y: auto;
    margin-top: 4px;
  }
  .icg button {
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    color: var(--mut);
  }
  .icg button:hover {
    background: var(--soft);
  }
  .icg button[aria-pressed="true"] {
    background: var(--accbg);
    color: var(--acc);
  }
  .fe.sw {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  :host::before {
    content: "";
    position: fixed;
    z-index: 4;
    top: 0;
    left: 0;
    right: 0;
    height: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
    background: var(--bg);
  }
  .now {
    margin-bottom: 12px;
    overflow: hidden;
  }
  .wl {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    height: 46px;
    padding: 0 10px 0 14px;
    text-align: left;
    font-size: 14px;
  }
  .wl > .wi {
    --mdc-icon-size: 22px;
    width: 22px;
    height: 22px;
    flex: none;
  }
  .wl b {
    font-size: 15.5px;
    font-weight: 650;
  }
  .wl span {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .wl .wtag {
    color: var(--amb);
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
    flex: none;
  }
  .wl > ha-icon:last-child {
    color: var(--mut);
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
    flex: none;
  }
  .tls {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: auto;
    justify-content: stretch;
  }
  .wl + .tls {
    border-top: 1px solid var(--line);
  }
  .tl {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 44px;
    padding: 0 8px;
    border-left: 1px solid var(--line);
  }
  .tl:first-child {
    border-left: 0;
  }
  .tic {
    display: flex;
    align-items: center;
    gap: 4px;
    color: var(--mut);
  }
  .tic ha-icon {
    --mdc-icon-size: 19px;
    width: 19px;
    height: 19px;
  }
  .rd {
    display: block;
    position: relative;
    width: 23px;
    height: 23px;
    border-radius: 50%;
    overflow: hidden;
    flex: none;
    box-shadow: 0 0 0 1px var(--mut);
  }
  .rd img {
    position: absolute;
    left: 0;
    top: -3%;
    height: 106%;
    width: auto;
    max-width: none;
  }
  .tl b {
    font-size: 14px;
    font-weight: 550;
    white-space: nowrap;
  }
  .tl.near:not(.waste) .tic {
    color: var(--acc);
  }
  .tl.p-low .tic {
    color: var(--good);
  }
  .tl.p-mid .tic {
    color: var(--amb);
  }
  .tl.p-high .tic {
    color: var(--bad);
  }
  .sop .res {
    margin: 0;
  }
  .sop .grow b {
    white-space: normal;
    overflow: visible;
    hyphens: auto;
    line-height: 1.25;
  }
  .sop .row {
    min-height: 62px;
    gap: 13px;
  }
  .sop .rd {
    width: 36px;
    height: 36px;
  }
  .sop .tic ha-icon {
    --mdc-icon-size: 28px;
    width: 28px;
    height: 28px;
  }
  .sop .grow > span {
    display: block;
    color: var(--mut);
    font-size: 13px;
    margin-top: 1px;
  }
  .when {
    flex: none;
    font-size: 13.5px;
    color: var(--mut);
    font-variant-numeric: tabular-nums;
  }
  .when.near {
    background: var(--accbg);
    color: var(--acc);
    font-weight: 650;
    padding: 6px 11px;
    border-radius: 10px;
  }
  .sec {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
  .sec > div:not(:has(*)) {
    display: none;
  }
  .sec > div > .now,
  .sec > div > .chips,
  .sec > div > .hero,
  .sec > div > .hp {
    margin-top: 0;
    margin-bottom: 0;
  }
  .sec > div > .head:first-child {
    margin-top: 4px;
  }
  .sorter + .hint,
  .card.list + .hint {
    border: 0;
    padding: 10px 2px 0;
    margin: 0;
  }
  :host([size="l"]) .sec + .cols {
    margin-top: 10px;
  }
  .vb {
    display: flex;
    gap: 8px;
    margin-bottom: 10px;
  }
  .vb .pill {
    flex: 1;
    height: 48px;
    border-radius: 14px;
    font-size: 14px;
  }
  .vb .pill:not(.pri) {
    background: var(--card);
  }
  .vkart {
    display: block;
    width: 100%;
    padding: 14px;
  }
  .vkart img {
    display: block;
    width: 100%;
    max-height: 340px;
    object-fit: contain;
  }
  .vr {
    padding: 12px;
  }
  .vr .opts {
    padding: 0;
  }
  .vrom {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .vr .opts button {
    padding: 0 6px;
    min-width: 0;
  }
  .vgo {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 12px;
  }
  .vgo .tb {
    height: 46px;
  }
  .vgo .pill {
    flex: 1;
    height: 46px;
    border-radius: 12px;
  }
  .vgo .pill[disabled] {
    opacity: 1 !important;
    background: var(--soft);
    border-color: var(--line);
    color: var(--mut) !important;
  }
  .vgo .tb[aria-pressed="true"] {
    color: var(--acc);
  }
  .vset > span {
    display: block;
    font-size: 13px;
    color: var(--mut);
    margin-bottom: 7px;
  }
  .vset + .vset {
    margin-top: 14px;
  }
  .vset .opts {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  .vset .opts button {
    grid-column: span 2;
  }
  .frow {
    display: flex;
    gap: 8px;
    align-items: stretch;
  }
  .frow .filter {
    flex: 1;
    min-width: 0;
  }
  .frow .filter button {
    gap: 5px;
  }
  .frow .pill {
    height: auto;
    border-radius: 16px;
    background: var(--card);
    color: var(--ink);
    padding: 0 13px;
  }
  header > .tb {
    margin-right: -2px;
    height: 44px;
  }
  .toast button {
    margin: -6px -6px -6px 12px;
    padding: 0 12px;
    min-height: 38px;
    border-radius: 9px;
    font-weight: 650;
    text-decoration: underline;
    color: inherit;
  }
  .toast {
    position: fixed;
    z-index: 12;
    left: 50%;
    transform: translateX(-50%);
    bottom: calc(84px + env(safe-area-inset-bottom));
    background: var(--ink);
    color: var(--bg);
    padding: 11px 16px;
    border-radius: 12px;
    font-weight: 500;
    font-size: 13.5px;
    max-width: calc(100vw - 32px);
    box-sizing: border-box;
    width: max-content;
    display: flex;
    align-items: center;
  }
  .toast button {
    flex: none;
  }
  .room,
  .light {
    overflow: hidden;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
  }
  .room > * {
    position: relative;
  }
  .room .open {
    position: absolute;
    z-index: 0;
    border-radius: 16px;
  }
  .room .rn,
  .room .rm,
  .room .rt {
    pointer-events: none;
  }
  .room .rt .tog {
    pointer-events: auto;
  }
  .room::before,
  .light::before {
    content: "";
    position: absolute;
    z-index: 0;
    left: 0;
    top: 0;
    bottom: 0;
    height: auto;
    width: var(--v);
    opacity: 1;
    background: var(--fill);
    transition: width 0.25s;
  }
  .light::after {
    display: none;
  }
  .room.drag::before,
  .light.drag::before {
    transition: none;
    opacity: 1;
    height: auto;
  }
  .room {
    padding: 12px;
    min-height: 124px;
  }
  .rt {
    min-height: 44px;
  }
  .rt .ri {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    justify-content: center;
    background: var(--soft);
    color: var(--mut);
  }
  .room.on .rt .ri {
    background: var(--on);
    color: var(--onink);
  }
  .rt .tog {
    position: absolute;
    left: 0;
    top: 0;
    width: 44px;
    opacity: 0;
  }
  .rt:has(.tog:focus-visible) .ri {
    outline: 2px solid var(--acc);
    outline-offset: 2px;
  }
  .rn {
    margin-top: 10px;
    font-weight: 600;
    font-size: 15px;
  }
  .rm {
    margin-top: 3px;
    gap: 12px;
    color: var(--mut);
    font-size: 13px;
  }
  .rm ha-icon,
  .rm .hu ha-icon,
  .rm .big-t ha-icon {
    color: inherit;
  }
  .room.on .rm {
    color: var(--ink);
  }
  .rm .big-t {
    position: absolute;
    right: 2px;
    bottom: calc(100% + 42px);
    font-size: 20px;
    font-weight: 550;
    letter-spacing: -0.02em;
    color: var(--ink);
  }
  .rm .big-t ha-icon {
    display: none;
  }
  .rm span + .li,
  .rm .li {
    margin: 0;
    color: inherit;
    font-weight: 500;
  }
  .room.on .rm .li ha-icon {
    color: var(--amb);
  }
  .rm .hu.high {
    color: var(--amb);
    font-weight: 600;
  }
  .ico {
    border-radius: 50%;
    background: var(--soft);
  }
  .light {
    height: 68px;
    padding: 0 0 0 10px;
  }
  .light.on .ico {
    background: var(--on);
    color: var(--onink);
  }
  .txt {
    padding-left: 10px;
  }
  .light.on .txt span {
    color: var(--ink);
  }
  .tog i {
    background: none;
    border: 2px solid var(--mut);
  }
  .tog i::after {
    background: var(--mut);
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
  }
  .tog ha-icon {
    top: 4px;
  }
  .tog .off {
    left: 4px;
    color: var(--card);
  }
  .tog .on {
    right: 4px;
    color: var(--ink);
  }
  .tog[aria-checked="true"] i {
    background: var(--acc);
    border-color: var(--acc);
  }
  .tog[aria-checked="true"] i::after {
    background: var(--card);
  }
  .line polyline {
    stroke: var(--tmp);
  }
  .line polygon {
    fill: var(--tmp);
  }
  .chart.hum .line polyline {
    stroke: var(--hum);
  }
  .chart.hum .line polygon {
    fill: var(--hum);
  }
  :host {
    margin-inline: calc(-1 * var(--pull-l, 0px)) calc(-1 * var(--pull-r, 0px));
  }
  /* The empty area next to the page on a phone on its side */
  .app::before,
  .app::after {
    content: "";
    position: fixed;
    z-index: 4;
    inset: 0 auto 0 0;
    width: var(--strip-l, 0px);
    background: var(--bg);
  }
  .app::after {
    inset: 0 0 0 auto;
    width: var(--strip-r, 0px);
  }
  :host([size="m"]) .app::before,
  :host([size="l"]) .app::before {
    background: var(--card);
  }
  /* A phone on its side */
  @media (max-height: 460px) {
    :host([size="m"]) main,
    :host([size="l"]) main {
      --pt: 14px;
    }
    :host([size="m"]) nav,
    :host([size="l"]) nav {
      gap: 2px;
      /* The first button stays inside the round corner of the screen */
      padding-block: 18px calc(4px + env(safe-area-inset-bottom));
    }
    :host([size="m"]) nav button,
    :host([size="l"]) nav button {
      height: 52px;
    }
  }
`;
