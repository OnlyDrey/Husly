// Keeps what is being edited on this device for a while. A phone often loads the page again when people come back from
// another app, for example after copying an address, and everything that only was in memory is gone by then.
const AGE = 30 * 60 * 1000;
const plain = (v) => typeof v !== "function" && (v === null || typeof v !== "object" || Object.values(v).every(plain));

export class Draft {
  // fields: the properties of the card that hold unfinished changes. Dialogs with functions in them are left out.
  constructor(card, name, fields) {
    Object.assign(this, { card, name, fields });
    this.hide = () => this.save();
    this.show = () => (document.hidden ? this.save() : this.ready && this.clear());
  }
  get key() {
    return `${this.name}-draft:${location.pathname}`;
  }
  listen() {
    // The same card can be put back, and then it still has everything
    if (this.ready) this.clear();
    window.addEventListener("pagehide", this.hide);
    document.addEventListener("visibilitychange", this.show);
  }
  stop() {
    this.save();
    window.removeEventListener("pagehide", this.hide);
    document.removeEventListener("visibilitychange", this.show);
  }
  clear() {
    try {
      localStorage.removeItem(this.key);
    } catch {
      /* only a convenience */
    }
  }
  save() {
    // Before the setup has been loaded there is nothing to keep, and an older draft must be left alone
    if (!this.ready) return;
    const c = this.card,
      state = Object.fromEntries(this.fields.map((k) => [k, c[k]]).filter(([, v]) => v && plain(v)));
    if (!Object.keys(state).length) return this.clear();
    try {
      localStorage.setItem(this.key, JSON.stringify({ at: Date.now(), user: c._hass?.user?.id, hash: location.hash, y: window.scrollY, state }));
    } catch {
      /* only a convenience */
    }
  }
  // Called when the setup has been loaded. Only the first time matters.
  restore() {
    if (this.ready) return;
    this.ready = true;
    const c = this.card;
    let d = null;
    try {
      d = JSON.parse(localStorage.getItem(this.key));
    } catch {
      /* only a convenience */
    }
    this.clear();
    if (!d?.state || Date.now() - d.at > AGE || d.user !== c._hass.user?.id || !c._canEdit) return;
    // Someone who has opened another page since then wants to be there
    if (location.hash && location.hash !== d.hash) return;
    if (!location.hash && d.hash) {
      history.replaceState(history.state, "", d.hash);
      c._readHash();
    }
    for (const k of this.fields) if (d.state[k]) c[k] = d.state[k];
    c.requestUpdate();
    c.updateComplete.then(() => requestAnimationFrame(() => window.scrollTo(0, d.y)));
  }
}
