// Kampala midnight: 1 Jan 2027 00:00 EAT = 31 Dec 2026 21:00 UTC.
(() => {
  const target = Date.UTC(2026, 11, 31, 21, 0, 0);
  const ids = ["days", "hours", "minutes", "seconds"];
  const pad = n => String(n).padStart(2, "0");
  let celebrated = false;
  function tick() {
    const left = Math.max(0, target - Date.now());
    const total = Math.floor(left / 1000);
    const values = [
      Math.floor(total / 86400),
      Math.floor((total % 86400) / 3600),
      Math.floor((total % 3600) / 60),
      total % 60
    ];
    ids.forEach((id, i) => {
      const el = document.getElementById(id);
      if (el) el.textContent = pad(values[i]);
    });
    if (left === 0) {
      const label = document.getElementById("countLabel");
      const hero = document.getElementById("heroContent");
      if (label) label.textContent = "A BRAND-NEW YEAR IS HERE!";
      if (hero) hero.classList.add("celebrating");
      if (!celebrated) {
        celebrated = true;
        if (window.launchFireworks) window.launchFireworks();
      }
    }
  }
  tick();
  setInterval(tick, 1000);
})();