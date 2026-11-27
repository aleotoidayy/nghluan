var ALLOW = ["accounts.google.com", "appleid.apple.com"];

function blocker(allow) {
  function ok(url) {
    try {
      var u = new URL(url, location.href);
      return u.host === location.host || allow.indexOf(u.host) !== -1;
    } catch (e) { return false; }
  }

  var realOpen = window.open;
  window.open = function (url) {
    if (url && ok(url)) return realOpen.apply(window, arguments);
    return { closed: false, close: function () {}, focus: function () {}, blur: function () {} };
  };

  var aClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (this.target === "_blank" && !ok(this.href)) return;
    return aClick.apply(this, arguments);
  };

  ["submit", "requestSubmit"].forEach(function (name) {
    var real = HTMLFormElement.prototype[name];
    if (!real) return;
    HTMLFormElement.prototype[name] = function () {
      if (this.getAttribute("target") === "_blank" && !ok(this.getAttribute("action") || "")) return;
      return real.apply(this, arguments);
    };
  });

  function isTrap(el) {
    if (/^(HTML|BODY|VIDEO|CANVAS|IFRAME|IMG|INPUT)$/.test(el.tagName)) return false;
    var s = getComputedStyle(el);
    if (s.position !== "fixed" && s.position !== "absolute") return false;
    if (!(parseInt(s.zIndex, 10) >= 1000)) return false;
    var r = el.getBoundingClientRect();
    if (r.width < innerWidth * 0.9 || r.height < innerHeight * 0.9) return false;
    if (el.children.length || el.textContent.trim()) return false;
    var clear = s.backgroundColor === "transparent" || /,\s*0(\.0\d*)?\)$/.test(s.backgroundColor);
    return parseFloat(s.opacity) < 0.1 || (clear && s.backgroundImage === "none");
  }

  function sweep() {
    if (!document.body) return;
    var all = document.body.querySelectorAll("div, a, ins, span");
    for (var i = 0; i < all.length; i++) if (isTrap(all[i])) all[i].remove();
  }
  document.addEventListener("DOMContentLoaded", sweep);
  window.addEventListener("load", sweep);
  setInterval(sweep, 1500);
}

(function () {
  var headers = $response.headers || {};
  var body = $response.body;
  var type = "", csp = "";
  Object.keys(headers).forEach(function (k) {
    var key = k.toLowerCase();
    if (key === "content-type") type = String(headers[k]);
    if (key === "content-security-policy") csp = String(headers[k]);
  });
  if (typeof body !== "string" || !/text\/html/i.test(type)) return $done({});
  var head = /<head(\s[^>]*)?>/i;
  if (!head.test(body)) return $done({});

  var nonce = csp.match(/'nonce-([^']+)'/);
  if (csp && !nonce) console.log("[Popup] Trang co CSP, script chen vao co the bi chan");
  var tag = "<script" + (nonce ? ' nonce="' + nonce[1] + '"' : "") + ">(" +
    blocker.toString() + ")(" + JSON.stringify(ALLOW) + ");</script>";

  $done({ body: body.replace(head, function (m) { return m + tag; }) });
})();
