/* Timer berbasis timestamp (akurat walau tab berpindah / di-refresh) */
const ExamTimer = {
  _t: null, _vis: null, _done: false, _warned: {},
  fmt(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000)), p = n => String(n).padStart(2, "0");
    return p(Math.floor(s / 3600)) + " : " + p(Math.floor((s % 3600) / 60)) + " : " + p(s % 60);
  },
  start(endTs, onTick, onExpire, onWarn) {
    this.stop(); this._done = false; this._warned = {};
    const tick = () => {
      if (this._done) return;
      const left = endTs - Date.now();
      onTick(left);
      if (left <= 0) { this._done = true; this.stop(); onExpire(); return; }
      if (left <= 60000) { if (!this._warned[1]) { this._warned[1] = 1; this._warned[5] = 1; onWarn && onWarn(1); } }
      else if (left <= 300000 && !this._warned[5]) { this._warned[5] = 1; onWarn && onWarn(5); }
    };
    this._t = setInterval(tick, 500);
    this._vis = () => { if (!document.hidden) tick(); };
    document.addEventListener("visibilitychange", this._vis);
    tick();
  },
  stop() {
    clearInterval(this._t); this._t = null;
    if (this._vis) { document.removeEventListener("visibilitychange", this._vis); this._vis = null; }
  }
};
