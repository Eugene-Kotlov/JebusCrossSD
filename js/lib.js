/* Jebus Cross SD — общие вспомогательные функции. */
(function () {
  "use strict";

  var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  var INDIVIDUAL = "individual";
  var SHARED = "shared";

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function otherSide(side) { return side === "left" ? "right" : "left"; }

  function pluralRu(count, one, few, many) {
    var n = Math.abs(count) % 100, n10 = n % 10;
    if (n > 10 && n < 20) return many;
    if (n10 > 1 && n10 < 5) return few;
    if (n10 === 1) return one;
    return many;
  }

  // Кегль зависит от обоих измерений карты.
  function cardFontRange(width, height, title) {
    var short = Math.min(width, height);
    return title
      ? [clamp(Math.round(width * 0.105 + short * 0.025), 8, 30), clamp(Math.round(width * 0.048), 6, 12)]
      : [clamp(Math.round(width * 0.070 + short * 0.018), 7, 22), clamp(Math.round(width * 0.042), 5, 10)];
  }

  function randInt(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function randomChoice(list) { return list[Math.floor(Math.random() * list.length)]; }

  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = list[i];
      list[i] = list[j]; list[j] = t;
    }
    return list;
  }

  function uuidHex() {
    if (window.crypto && window.crypto.getRandomValues) {
      var b = new Uint8Array(16);
      window.crypto.getRandomValues(b);
      return Array.prototype.map.call(b, function (x) { return x.toString(16).padStart(2, "0"); }).join("");
    }
    return Math.random().toString(16).slice(2) + Date.now().toString(16);
  }

  function stableStringify(v) {
    if (v === null || typeof v !== "object") return JSON.stringify(v);
    if (Array.isArray(v)) return "[" + v.map(stableStringify).join(",") + "]";
    return "{" + Object.keys(v).sort().map(function (k) {
      return JSON.stringify(k) + ":" + stableStringify(v[k]);
    }).join(",") + "}";
  }

  function utf8Encode(text) { return new TextEncoder().encode(text); }
  function utf8Decode(bytes) { return new TextDecoder("utf-8").decode(bytes); }

  // Base64url без padding; в URLSearchParams данные не требуют escaping.
  function base64UrlEncode(bytes) {
    var out = "";
    for (var i = 0; i < bytes.length; i += 3) {
      var b0 = bytes[i], b1 = i + 1 < bytes.length ? bytes[i + 1] : 0, b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
      out += B64[b0 >> 2] + B64[((b0 & 3) << 4) | (b1 >> 4)];
      if (i + 1 < bytes.length) out += B64[((b1 & 15) << 2) | (b2 >> 6)];
      if (i + 2 < bytes.length) out += B64[b2 & 63];
    }
    return out;
  }

  function base64UrlDecode(text) {
    var s = String(text == null ? "" : text).replace(/\s+/g, "").replace(/=+$/, "");
    if (!/^[A-Za-z0-9_-]*$/.test(s) || s.length % 4 === 1) throw new Error("bad base64url");
    var bytes = [];
    for (var i = 0; i < s.length; i += 4) {
      var n = s.length - i;
      var c0 = B64.indexOf(s[i]), c1 = n > 1 ? B64.indexOf(s[i + 1]) : 0;
      var c2 = n > 2 ? B64.indexOf(s[i + 2]) : 0, c3 = n > 3 ? B64.indexOf(s[i + 3]) : 0;
      if (c0 < 0 || c1 < 0 || c2 < 0 || c3 < 0) throw new Error("bad base64url char");
      bytes.push((c0 << 2) | (c1 >> 4));
      if (n > 2) bytes.push(((c1 & 15) << 4) | (c2 >> 2));
      if (n > 3) bytes.push(((c2 & 3) << 6) | c3);
    }
    return new Uint8Array(bytes);
  }

  function packViewData(data) {
    var body = utf8Encode(JSON.stringify(data));
    var out = new Uint8Array(body.length + 4);
    out[0] = (body.length >>> 24) & 255; out[1] = (body.length >>> 16) & 255;
    out[2] = (body.length >>> 8) & 255; out[3] = body.length & 255;
    out.set(body, 4);
    return base64UrlEncode(out);
  }

  function unpackViewData(text) {
    var buf = base64UrlDecode(text);
    if (buf.length < 4) throw new Error("bad view data");
    var len = ((buf[0] << 24) | (buf[1] << 16) | (buf[2] << 8) | buf[3]) >>> 0;
    if (len > buf.length - 4) throw new Error("bad view length");
    return JSON.parse(utf8Decode(buf.subarray(4, 4 + len)));
  }

  function toInteger(value) {
    if (typeof value === "number" && Number.isInteger(value)) return value;
    if (typeof value === "string" && /^-?\d+$/.test(value.trim())) return parseInt(value, 10);
    throw new Error("bad integer");
  }

  function fmtGold(v) { return String(Math.trunc(v)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u2009"); }

  function roomSlug(room) {
    var slug = String(room || "").trim().toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/^-+|-+$/g, "");
    return slug.slice(0, 32) || "general";
  }

  function imageSrc(name) { return "img/" + encodeURIComponent(String(name || "")); }

  function el(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function setPos(node, x, y, w, h) {
    node.style.left = Math.round(x) + "px"; node.style.top = Math.round(y) + "px";
    node.style.width = Math.round(w) + "px"; node.style.height = Math.round(h) + "px";
  }

  function closestFrom(target, selector) {
    var node = target;
    if (!node || node.nodeType !== 1) node = node && node.parentElement;
    return node ? node.closest(selector) : null;
  }

  // Карта может входить сразу в несколько групп мьютексов.
  function cardMutexGroups(raw) {
    var groups = [];
    function add(v) {
      if (Array.isArray(v)) { v.forEach(add); return; }
      if (typeof v === "string" && /[,;]/.test(v)) { v.split(/[,;]/).forEach(add); return; }
      var n = parseInt(v, 10);
      if (Number.isFinite(n) && n > 0 && groups.indexOf(n) === -1) groups.push(n);
    }
    if (raw) { add(raw.mutex_groups); add(raw.mutex_group); }
    return groups;
  }

  function cardType(raw) {
    var v = raw && (raw.type != null ? raw.type : raw.kind);
    v = String(v == null ? "" : v).trim().toLowerCase();
    return (v === SHARED || v === "\u043e\u0431\u0449\u0430\u044f") ? SHARED : INDIVIDUAL;
  }

  function normalizeCard(raw) {
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      var main = String(raw.main != null ? raw.main : (raw.short || ""));
      var note = String(raw.note != null ? raw.note : (raw.long || ""));
      var bare = function (t) { return t.trim().replace(/[\s.]+$/, ""); };
      if (bare(note) === bare(main)) note = "";
      var groups = cardMutexGroups(raw);
      return {
        mutex_groups: groups, mutex_group: groups.length ? groups[0] : 0,
        name: (String(raw.name || "").trim() || "\u041a\u0430\u0440\u0442\u0430").slice(0, 60),
        image: String(raw.image || ""), type: cardType(raw),
        main: main.slice(0, 300), note: note.slice(0, 600),
        template: window.TemplateTool.normalizeTemplate(raw.template)
      };
    }
    if (Array.isArray(raw) && raw.length === 2) {
      var desc = String(raw[1] || "");
      return { mutex_groups: [], mutex_group: 0, name: desc.slice(0, 60), image: "", type: INDIVIDUAL, main: desc.slice(0, 300), note: "", template: [] };
    }
    throw new Error("bad card");
  }

  function loadDeckRaw() { return Array.isArray(window.CARD_DECK_RAW) ? window.CARD_DECK_RAW : []; }

  function loadTemplateText() {
    if (window.TEMPLATE_B64) return window.TemplateTool.decodeCp1251(window.TemplateTool.base64ToBytes(window.TEMPLATE_B64));
    throw new Error("\u041d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d \u0448\u0430\u0431\u043b\u043e\u043d \u0432 js/data.js");
  }

  function compareVersion(aRev, aOrigin, bRev, bOrigin) {
    if (aRev !== bRev) return aRev < bRev ? -1 : 1;
    if (aOrigin === bOrigin) return 0;
    return aOrigin < bOrigin ? -1 : 1;
  }

  window.JCSDLib = {
    clamp: clamp, otherSide: otherSide, pluralRu: pluralRu, cardFontRange: cardFontRange,
    randInt: randInt, randomChoice: randomChoice, shuffle: shuffle, uuidHex: uuidHex,
    stableStringify: stableStringify, utf8Encode: utf8Encode, utf8Decode: utf8Decode,
    base64UrlEncode: base64UrlEncode, base64UrlDecode: base64UrlDecode,
    packViewData: packViewData, unpackViewData: unpackViewData,
    toInteger: toInteger, fmtGold: fmtGold, roomSlug: roomSlug, imageSrc: imageSrc,
    el: el, setPos: setPos, closestFrom: closestFrom,
    cardMutexGroups: cardMutexGroups, cardType: cardType, normalizeCard: normalizeCard,
    loadDeckRaw: loadDeckRaw, loadTemplateText: loadTemplateText, compareVersion: compareVersion
  };
})();
