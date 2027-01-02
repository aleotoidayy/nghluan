const inject = function () {
  const AD = /(^|\.)(doubleclick\.net|googlesyndication\.com|googleadservices\.com|adservice\.google\.com|google-analytics\.com|amazon-adsystem\.com|adnxs\.com|taboola\.com|outbrain\.com|criteo\.(com|net)|popads\.net|popcash\.net|propellerads\.com|exoclick\.com|magsrv\.com|juicyads\.com|adsterra\.com|highperformanceformat\.com|clickadu\.com|trafficstars\.com|hotjar\.com|scorecardresearch\.com)$/i;
  const LOGIN = /(^|\.)(google\.com|facebook\.com|apple\.com|microsoftonline\.com|live\.com|github\.com|paypal\.com)$/i;

  const parse = (u) => { try { return new URL(u && u.url || u, location.href); } catch (e) { return null; } };
  const isAd = (u) => { const x = parse(u); return !!x && AD.test(x.hostname); };
  const base = (h) => h.split(".").slice(-2).join(".");

  const realFetch = window.fetch;
  if (realFetch) window.fetch = function (input) {
    return isAd(input) ? Promise.resolve(new Response(null, { status: 204 })) : realFetch.apply(this, arguments);
  };

  const xhr = XMLHttpRequest.prototype, realOpen = xhr.open, realSend = xhr.send;
  xhr.open = function (method, url) { this._ad = isAd(url); return realOpen.apply(this, arguments); };
  xhr.send = function () {
    if (!this._ad) return realSend.apply(this, arguments);
    this.abort();
    setTimeout(() => this.dispatchEvent(new Event("error")));
  };

  const beacon = navigator.sendBeacon;
  if (beacon) navigator.sendBeacon = function (url) {
    return isAd(url) ? true : beacon.apply(this, arguments);
  };

  const allowed = (u) => {
    const x = parse(u);
    return !!x && !AD.test(x.hostname) && (base(x.hostname) === base(location.hostname) || LOGIN.test(x.hostname));
  };
  const winOpen = window.open;
  window.open = function (url) { return allowed(url) ? winOpen.apply(this, arguments) : null; };

  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (a && isAd(a.href)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  const HIDE = "ins.adsbygoogle,[id^='google_ads_'],[id^='div-gpt-ad'],iframe[src*='doubleclick.net'],iframe[src*='googlesyndication'],[id^='taboola-'],.OUTBRAIN,.ad-banner,.ads-banner,.advertisement";
  const SKIP = ".ytp-ad-skip-button,.ytp-skip-ad-button,.videoAdUiSkipButton,.vast-skip-button,.jw-skip";
  const style = document.createElement("style");
  style.textContent = HIDE + "{display:none!important}";
  (document.head || document.documentElement).appendChild(style);

  new MutationObserver((list) => {
    for (const m of list) for (const n of m.addedNodes) {
      if ((n.tagName === "SCRIPT" || n.tagName === "IFRAME") && n.src && isAd(n.src)) n.remove();
    }
    const skip = document.querySelector(SKIP);
    if (skip) skip.click();
  }).observe(document.documentElement, { childList: true, subtree: true });
};

(function () {
  const headers = $response.headers || {};
  const key = (n) => Object.keys(headers).find((k) => k.toLowerCase() === n);
  const body = $response.body;
  if (!body || !String(headers[key("content-type")] || "").includes("text/html")) return $done({});

  const head = body.match(/<head(\s[^>]*)?>/i);
  if (!head) return $done({});
  const at = head.index + head[0].length;

  ["content-security-policy", "content-security-policy-report-only"].forEach((n) => {
    if (key(n)) delete headers[key(n)];
  });
  $done({
    headers,
    body: body.slice(0, at) + "<script>(" + inject.toString() + ")()</scr" + "ipt>" + body.slice(at),
  });
})();
