const TL = "vi";
const API = "https://translate.googleapis.com/translate_a/t?client=gtx&sl=auto&tl=" + TL;
const CACHE_KEY = "RedditTranslate:" + TL;
const CACHE_LIMIT = 300000;
const MAX_JOBS = 800;
const MAX_TEXT = 6000;
const BATCH_CHARS = 3500;
const BATCH_ITEMS = 40;
const HARD_TIMEOUT = 20000;

const VI = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
const HAS_LETTER = /\p{L}/u;
const URL_ONLY = /^(https?:\/\/|www\.)\S+$/i;
const SKIP_TYPES = /^(Subreddit|Redditor|Profile|Award|Trophy|Gilding|Flair)$/;
const MD_KEYS = new Set(["markdown", "selftext"]);
const PLAIN_KEYS = new Set(["title", "preview"]);
const PROTECT = /```[\s\S]*?```|`[^`\n]+`|\]\([^)\s]*(?:\s+"[^"]*")?\)|https?:\/\/[^\s)\]]+|\bwww\.[^\s)\]]+|\b\/?[ur]\/\w+|&#?\w+;|[*_~]{1,3}|[\^|]+/g;
const LINE_PREFIX = /^(\s*(?:>\s*)*(?:#{1,6}\s+|[-*+]\s+|\d+[.)]\s+)?)/;
const RAW_BLOCK = /^(code|pre|script|style)$/i;

let finished = false;
const finish = (v) => {
  if (!finished) {
    finished = true;
    $done(v);
  }
};

const readCache = () => {
  try {
    const raw = typeof $persistentStore !== "undefined" ? $persistentStore.read(CACHE_KEY) : null;
    const c = raw ? JSON.parse(raw) : {};
    return c && typeof c === "object" ? c : {};
  } catch (e) {
    return {};
  }
};

const writeCache = (cache) => {
  try {
    if (typeof $persistentStore === "undefined") return;
    let total = 0;
    const keys = Object.keys(cache);
    for (const k of keys) total += k.length + cache[k].length;
    for (const k of keys) {
      if (total <= CACHE_LIMIT) break;
      total -= k.length + cache[k].length;
      delete cache[k];
    }
    $persistentStore.write(JSON.stringify(cache), CACHE_KEY);
  } catch (e) {}
};

const main = () => {
  const body = $response && $response.body;
  if (typeof body !== "string" || !/^\s*[{[]/.test(body)) return finish({});
  let data;
  try {
    data = JSON.parse(body);
  } catch (e) {
    return finish({});
  }

  const isListingJson = /\.json(\?|$)/.test(($request && $request.url) || "");
  const pending = new Map();
  const post = [];
  let jobCount = 0;

  const addJob = (text, set) => {
    if (typeof text !== "string" || jobCount >= MAX_JOBS) return false;
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
    const core = m[2];
    if (core.length < 2 || core.length > MAX_TEXT) return false;
    if (!HAS_LETTER.test(core) || VI.test(core) || URL_ONLY.test(core)) return false;
    const apply = (t) => set(m[1] + t + m[3]);
    if (!pending.has(core)) pending.set(core, []);
    pending.get(core).push(apply);
    jobCount++;
    return true;
  };

  const addMarkdown = (obj, key) => {
    const lines = obj[key].split("\n");
    const parts = [];
    let fenced = false;
    let any = false;
    lines.forEach((line, li) => {
      const slot = parts.length;
      parts.push(line);
      if (li < lines.length - 1) parts.push("\n");
      if (/^\s*```/.test(line)) {
        fenced = !fenced;
        return;
      }
      if (fenced) return;
      if (/^( {4}|\t)(?![-*+\d])/.test(line)) return;
      const prefix = LINE_PREFIX.exec(line)[1];
      const rest = line.slice(prefix.length);
      const pieces = [];
      let last = 0;
      let m;
      PROTECT.lastIndex = 0;
      while ((m = PROTECT.exec(rest)) !== null) {
        if (m[0].length === 0) {
          PROTECT.lastIndex++;
          continue;
        }
        pieces.push({ text: rest.slice(last, m.index), tr: true });
        pieces.push({ text: m[0], tr: false });
        last = m.index + m[0].length;
      }
      pieces.push({ text: rest.slice(last), tr: true });
      const out = pieces.map((p) => p.text);
      let touched = false;
      pieces.forEach((p, i) => {
        if (p.tr && addJob(p.text, (t) => { out[i] = t; })) touched = true;
      });
      if (touched) {
        any = true;
        post.push(() => { parts[slot] = prefix + out.join(""); });
      }
    });
    if (any) post.push(() => { obj[key] = parts.join(""); });
  };

  const addHtml = (obj, key) => {
    const bits = obj[key].split(/(<[^>]*>)/);
    let raw = 0;
    let any = false;
    bits.forEach((bit, i) => {
      if (bit.charAt(0) === "<" && bit.length > 1) {
        const tag = /^<(\/?)([a-z0-9]+)/i.exec(bit);
        if (tag && RAW_BLOCK.test(tag[2]) && !/\/>$/.test(bit)) raw += tag[1] ? -1 : 1;
        return;
      }
      if (raw > 0) return;
      const ok = addJob(bit, (t) => {
        bits[i] = t.replace(/&(?!#?\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      });
      if (ok) any = true;
    });
    if (any) post.push(() => { obj[key] = bits.join(""); });
  };

  const addRichText = (node) => {
    const text = node.t;
    const fmt = Array.isArray(node.f) ? node.f : null;
    if (!fmt || !fmt.length) {
      addJob(text, (t) => { node.t = t; });
      return;
    }
    const cuts = new Set([0, text.length]);
    fmt.forEach((r) => {
      cuts.add(Math.min(Math.max(r[1], 0), text.length));
      cuts.add(Math.min(Math.max(r[1] + r[2], 0), text.length));
    });
    const bounds = Array.from(cuts).sort((a, b) => a - b);
    const chunks = [];
    for (let i = 0; i < bounds.length - 1; i++) chunks.push(text.slice(bounds[i], bounds[i + 1]));
    const out = chunks.slice();
    let touched = false;
    chunks.forEach((c, i) => {
      if (addJob(c, (t) => { out[i] = t; })) touched = true;
    });
    if (!touched) return;
    post.push(() => {
      const starts = [0];
      out.forEach((c, i) => starts.push(starts[i] + c.length));
      const at = (pos) => starts[bounds.indexOf(Math.min(Math.max(pos, 0), text.length))];
      node.t = out.join("");
      node.f = fmt.map((r) => {
        const s = at(r[1]);
        const e = at(r[1] + r[2]);
        return [r[0], s, e - s].concat(r.slice(3));
      });
    });
  };

  const rich = (n) => {
    if (!n || typeof n !== "object") return;
    if ((n.e === "text" || n.e === "link") && typeof n.t === "string") addRichText(n);
    for (const v of Object.values(n)) rich(v);
  };

  const walk = (n) => {
    if (!n || typeof n !== "object") return;
    const skipTitle = SKIP_TYPES.test(n.__typename || "");
    for (const [k, v] of Object.entries(n)) {
      if (k === "richtext" || k === "richtext_json") {
        if (typeof v === "string") {
          try {
            const p = JSON.parse(v);
            rich(p);
            post.push(() => { n[k] = JSON.stringify(p); });
          } catch (e) {}
        } else rich(v);
      } else if (typeof v === "string") {
        if (MD_KEYS.has(k) || (k === "body" && isListingJson)) addMarkdown(n, k);
        else if (k === "html") addHtml(n, k);
        else if (PLAIN_KEYS.has(k) && !skipTitle) addJob(v, (t) => { n[k] = t; });
        else if (k === "text" && /Cell$/.test(n.__typename || "")) addJob(v, (t) => { n[k] = t; });
      } else if (v && typeof v === "object") walk(v);
    }
  };

  walk(data);
  if (!pending.size) return finish({});

  const cache = readCache();
  const fresh = [];
  for (const [core, setters] of pending) {
    const hit = cache[core];
    if (typeof hit === "string") setters.forEach((f) => f(hit));
    else fresh.push(core);
  }

  const output = () => {
    post.forEach((f) => { try { f(); } catch (e) {} });
    writeCache(cache);
    finish({ body: JSON.stringify(data) });
  };

  if (!fresh.length) return output();

  const batches = [];
  let cur = [];
  let size = 0;
  for (const core of fresh) {
    if (cur.length && (size + core.length > BATCH_CHARS || cur.length >= BATCH_ITEMS)) {
      batches.push(cur);
      cur = [];
      size = 0;
    }
    cur.push(core);
    size += core.length;
  }
  if (cur.length) batches.push(cur);

  const parse = (raw, n) => {
    const r = JSON.parse(raw);
    if (!Array.isArray(r)) return null;
    const list = n === 1 && typeof r[0] === "string" ? [r[0]] : r.map((x) => (Array.isArray(x) ? x[0] : x));
    return list.length === n && list.every((x) => typeof x === "string") ? list : null;
  };

  let left = batches.length;
  const settle = () => {
    if (--left === 0) output();
  };

  const send = (batch, attempt) => {
    $httpClient.post({
      url: API,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: batch.map((t) => "q=" + encodeURIComponent(t)).join("&")
    }, (err, resp, raw) => {
      let list = null;
      if (!err) {
        try {
          list = parse(raw, batch.length);
        } catch (e) {
          list = null;
        }
      }
      if (!list) {
        if (attempt < 1) return send(batch, attempt + 1);
        return settle();
      }
      batch.forEach((core, i) => {
        cache[core] = list[i];
        pending.get(core).forEach((f) => f(list[i]));
      });
      settle();
    });
  };

  if (typeof setTimeout === "function") setTimeout(output, HARD_TIMEOUT);
  batches.forEach((b) => send(b, 0));
};

main();
