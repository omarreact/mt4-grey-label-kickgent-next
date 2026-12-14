/* MT4 Grey Label theme: the few things WordPress needs on top of assets/js/site.js. No styles of its own. */
(() => {
  const cfg = window.fglWp || {};
  const home = cfg.home || '/';
  // Path of a URL inside the site, e.g. "/about-us/why-choose-us/".
  const sitePath = url => {
    try {
      const u = new URL(url, location.href);
      if (u.origin !== location.origin) return null;
      let p = u.pathname.startsWith(home) ? '/' + u.pathname.slice(home.length) : u.pathname;
      return p.endsWith('/') ? p : p + '/';
    } catch (e) { return null; }
  };

  // Menu state of the current page, as each page of the HTML site writes it (current item, open sub-menu...).
  // Recorded from the HTML site by the theme builder: [region, element number, attribute, value or null].
  const NAV = {"count":[91,142],"routes":{"/":[[0,31,"aria-current","page"],[0,31,"class","inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 py-2 text-slate-700 no-underline transition hover:bg-white/70 hover:text-slate-950 focus-visible:bg-white/80 focus-visible:text-slate-950 max-[880px]:w-full max-[880px]:justify-between max-[880px]:rounded-xl max-[880px]:bg-white/55 max-[880px]:px-4 bg-violet-50 text-violet-800"]],"/about/":[[0,78,"aria-current","page"],[0,78,"class","inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 py-2 text-slate-700 no-underline transition hover:bg-white/70 hover:text-slate-950 focus-visible:bg-white/80 focus-visible:text-slate-950 max-[880px]:w-full max-[880px]:justify-between max-[880px]:rounded-xl max-[880px]:bg-white/55 max-[880px]:px-4 bg-violet-50 text-violet-800"]],"/contact/":[[0,79,"aria-current","page"],[0,79,"class","inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 py-2 text-slate-700 no-underline transition hover:bg-white/70 hover:text-slate-950 focus-visible:bg-white/80 focus-visible:text-slate-950 max-[880px]:w-full max-[880px]:justify-between max-[880px]:rounded-xl max-[880px]:bg-white/55 max-[880px]:px-4 bg-violet-50 text-violet-800"]]}};
  const REGIONS = ["body > .wp-site-blocks > a[href=\"#main-content\"], [data-site-header]", "#main-content ~ section, #main-content ~ footer, #main-content ~ button[data-scroll-top]"];
  const here = sitePath(location.href) || '/';
  const changes = NAV.routes[here];
  if (changes) {
    const lists = REGIONS.map(sel => {
      const out = [];
      document.querySelectorAll(sel).forEach(n => { out.push(n, ...n.querySelectorAll('*')); });
      return out;
    });
    if (lists.every((l, i) => l.length === NAV.count[i])) {
      changes.forEach(([r, i, name, value]) => {
        const el = lists[r][i];
        if (value === null) el.removeAttribute(name); else el.setAttribute(name, value);
      });
    }
  }

  // Logged in: the WordPress toolbar sits on top of the page, so the fixed header starts below it.
  const header = document.querySelector("[data-site-header]");
  const bar = document.getElementById('wpadminbar');
  if (header && bar) {
    const place = () => { header.style.top = getComputedStyle(bar).position === 'fixed' ? bar.offsetHeight + 'px' : ''; };
    place();
    addEventListener('resize', place);
  }
})();
