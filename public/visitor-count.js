(() => {
  if (location.origin !== "https://korea-street.com") return;
  let detail = document.currentScript?.hasAttribute("data-detail") ? 1 : 0;
  const key = "kstreet-counted-day";
  let seen;
  const count = () => {
    if (document.visibilityState !== "visible") return;
    const run = () => {
      if (document.visibilityState !== "visible") return;
      const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
      let visit = 0;
      if (seen !== today) {
        seen = today;
        try {
          if (localStorage.getItem(key) !== today) {
            localStorage.setItem(key, today);
            visit = 1;
          }
        } catch {} // Storage unavailable: don't report a potentially duplicate visit.
      }
      const d = detail;
      detail = 0;
      if (!visit && !d) return;
      fetch("https://kfood-t493.onrender.com/_street-count", {
        method: "POST", body: `${visit},${d}`,
        credentials: "omit", referrerPolicy: "no-referrer", keepalive: true
      }).catch(() => {}); // Analytics must never affect the page or retry repeatedly.
    };
    if (navigator.locks?.request) navigator.locks.request(key, run).catch(() => {});
    else run();
  };
  document.addEventListener("visibilitychange", count);
  count();
})();
