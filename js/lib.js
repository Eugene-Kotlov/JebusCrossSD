/* Jebus Cross SD — общие вспомогательные функции.
 * Подключается до js/app.js и экспортирует window.JCSDLib.
 */
(function () {
  "use strict";

  var BASE64URL_ALPHABET =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

  function clamp(value, low, high) {
    return Math.max(low, Math.min(high, value));
  }

  function otherSide(side) {
    return side === "left" ? "right" : "left";
  }

  function pluralRu(count, one, few, many) {
    var mod100 = Math.abs(count) % 100;
    var mod10 = mod100 % 10;
    if (mod100 > 10 && mod100 < 20) {
      return many;
    }
    if (mod10 > 1 && mod10 < 5) {
      return few;
    }
    if (mod10 === 1) {
      return one;
    }
    return many;
  }

  // Кегль зависит от обоих измерений карты: на маленьких картах текст
  // остаётся читаемым, на увеличенной копии — занимает больше места.
  function cardFontRange(width, height, title) {
    var shortSide = Math.min(width, height);
    if (title) {
      return [
        clamp(Math.round(width * 0.105 + shortSide * 0.025), 8, 30),
        clamp(Math.round(width * 0.048), 6, 12)
      ];
    }
    return [
      clamp(Math.round(width * 0.070 + shortSide * 0.018), 7, 22),
      clamp(Math.round(width * 0.042), 5, 10)
    ];
  }

  function randInt(low, high) {
    return low + Math.floor(Math.random() * (high - low + 1));
  }

  function randomChoice(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  function uuidHex() {
    if (window.crypto && window.crypto.getRandomValues) {
      var bytes = new Uint8Array(16);
      window.crypto.getRandomValues(bytes);
      return Array.prototype.map.call(bytes, function (byte) {
        return byte.toString(16).padStart(2, "0");
      }).join("");
    }
    return Math.random().toString(16).slice(2) + Date.now().toString(16);
  }

  function stableStringify(value) {
    if (value === null || typeof value !== "object") {
      return JSON.stringify(value);
    }
    if (Array.isArray(value)) {
      return "[" + value.map(stableStringify).join(",") + "]";
    }
    return "{" + Object.keys(value).sort().map(function (key) {
      return JSON.stringify(key) + ":" + stableStringify(value[key]);
    }).join(",") + "}";
  }

  // Base64url для ссылки на статический расклад.
  // Алфавит URL-safe, без padding; в URLSearchParams данные не требуют escaping.
  function utf8Encode(text) {
    return new TextEncoder().encode(text);
  }

  function utf8Decode(bytes) {
    return new TextDecoder("utf-8").decode(bytes);
  }

  function base64UrlEncode(bytes) {
    var out = "";
    for (var i = 0; i < bytes.length; i += 3) {
      var b0 = bytes[i];
      var b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
      var b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
      out += BASE64URL_ALPHABET.charAt(b0 >> 2);
      out += BASE64URL_ALPHABET.charAt(((b0 & 3) << 4) | (b1 >> 4));
      if (i + 1 < bytes.length) {
        out += BASE64URL_ALPHABET.charAt(((b1 & 15) << 2) | (b2 >> 6));
      }
      if (i + 2 < bytes.length) {
        out += BASE64URL_ALPHABET.charAt(b2 & 63);
      }
    }
    return out;
  }

  function base64UrlDecode(text) {
    var clean = String(text === undefined || text === null ? "" : text)
      .replace(/\s+/g, "")
      .replace(/=+$/, "");
    if (!/^[A-Za-z0-9_-]*$/.test(clean) || clean.length % 4 === 1) {
      throw new Error("bad base64url");
    }
    var bytes = [];
    for (var i = 0; i < clean.length; i += 4) {
      var remain = clean.length - i;
      var c0 = BASE64URL_ALPHABET.indexOf(clean.charAt(i));
      var c1 = remain > 1 ? BASE64URL_ALPHABET.indexOf(clean.charAt(i + 1)) : 0;
      var c2 = remain > 2 ? BASE64URL_ALPHABET.indexOf(clean.charAt(i + 2)) : 0;
      var c3 = remain > 3 ? BASE64URL_ALPHABET.indexOf(clean.charAt(i + 3)) : 0;
      if (c0 < 0 || c1 < 0 || c2 < 0 || c3 < 0) {
        throw new Error("bad base64url char");
      }
      bytes.push((c0 << 2) | (c1 >> 4));
      if (remain > 2) {
        bytes.push(((c1 & 15) << 4) | (c2 >> 2));
      }
      if (remain > 3) {
        bytes.push(((c2 & 3) << 6) | c3);
      }
    }
    return new Uint8Array(bytes);
  }

  function packViewData(data) {
    var body = utf8Encode(JSON.stringify(data));
    var framed = new Uint8Array(body.length + 4);
    framed[0] = (body.length >>> 24) & 255;
    framed[1] = (body.length >>> 16) & 255;
    framed[2] = (body.length >>> 8) & 255;
    framed[3] = body.length & 255;
    framed.set(body, 4);
    return base64UrlEncode(framed);
  }

  function unpackViewData(text) {
    var framed = base64UrlDecode(text);
    if (framed.length < 4) {
      throw new Error("bad view data");
    }
    var length = (
      (framed[0] << 24) | (framed[1] << 16) | (framed[2] << 8) | framed[3]
    ) >>> 0;
    if (length > framed.length - 4) {
      throw new Error("bad view length");
    }
    return JSON.parse(utf8Decode(framed.subarray(4, 4 + length)));
  }

  function toInteger(value) {
    if (typeof value === "number" && Number.isInteger(value)) {
      return value;
    }
    if (typeof value === "string" && /^-?\d+$/.test(value.trim())) {
      return parseInt(value, 10);
    }
    throw new Error("bad integer");
  }

  function fmtGold(value) {
    return String(Math.trunc(value)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u2009");
  }

  function roomSlug(room) {
    var slug = String(room || "").trim().toLowerCase()
      .replace(/[^\p{L}\p{N}_-]+/gu, "-")
      .replace(/^-+|-+$/g, "");
    return slug.slice(0, 32) || "general";
  }

  function imageSrc(name) {
    return "img/" + encodeURIComponent(String(name || ""));
  }

  function el(tag, className) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    return node;
  }

  function setPos(node, x, y, width, height) {
    node.style.left = Math.round(x) + "px";
    node.style.top = Math.round(y) + "px";
    node.style.width = Math.round(width) + "px";
    node.style.height = Math.round(height) + "px";
  }

  function closestFrom(target, selector) {
    var node = target;
    if (!node || node.nodeType !== 1) {
      node = node && node.parentElement;
    }
    return node ? node.closest(selector) : null;
  }

  var INDIVIDUAL = "individual";
  var SHARED = "shared";

  // КАРТЫ
  // Карта может входить сразу в несколько групп мьютексов.
  // Поддерживаются поля mutex_groups и mutex_group; значение — число или массив чисел.
  function cardMutexGroups(raw) {
    var groups = [];
    function add(value) {
      if (Array.isArray(value)) {
        value.forEach(add);
        return;
      }
      if (typeof value === "string" && /[,;]/.test(value)) {
        value.split(/[,;]/).forEach(add);
        return;
      }
      var number = parseInt(value, 10);
      if (Number.isFinite(number) && number > 0 && groups.indexOf(number) === -1) {
        groups.push(number);
      }
    }
    if (raw) {
      add(raw.mutex_groups);
      add(raw.mutex_group);
    }
    return groups;
  }

  function cardType(raw) {
    var value = raw.type;
    if (value === undefined || value === null) {
      value = raw.kind;
    }
    value = String(value === undefined || value === null ? "" : value).trim().toLowerCase();
    return (value === SHARED || value === "общая") ? SHARED : INDIVIDUAL;
  }

  function normalizeCard(raw) {
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      // main — основной текст, note — дополнительное пояснение.
      // short/long поддерживаются для совместимости со старыми досками.
      var mainText = String(raw.main != null ? raw.main : (raw.short || ""));
      var noteText = String(raw.note != null ? raw.note : (raw.long || ""));
      var bare = function (text) {
        return text.trim().replace(/[\s.]+$/, "");
      };
      if (bare(noteText) === bare(mainText)) {
        noteText = "";
      }
      var groups = cardMutexGroups(raw);
      return {
        mutex_groups: groups,
        mutex_group: groups.length ? groups[0] : 0,
        name: (String(raw.name || "").trim() || "Карта").slice(0, 60),
        image: String(raw.image || ""),
        type: cardType(raw),
        main: mainText.slice(0, 300),
        note: noteText.slice(0, 600),
        template: window.TemplateTool.normalizeTemplate(raw.template)
      };
    }
    if (Array.isArray(raw) && raw.length === 2) {
      var desc = String(raw[1] || "");
      return {
        mutex_groups: [],
        mutex_group: 0,
        name: desc.slice(0, 60),
        image: "",
        type: INDIVIDUAL,
        main: desc.slice(0, 300),
        note: "",
        template: []
      };
    }
    throw new Error("bad card");
  }

  // ЗАГРУЗКА ДАННЫХ
  // Все данные встроены в js/data.js: набор карт и шаблон в base64.
  // Сетевые запросы не нужны и не делаются — работает и по file://.
  function loadDeckRaw() {
    return Array.isArray(window.CARD_DECK_RAW) ? window.CARD_DECK_RAW : [];
  }

  function loadTemplateText() {
    if (window.TEMPLATE_B64) {
      return window.TemplateTool.decodeCp1251(
        window.TemplateTool.base64ToBytes(window.TEMPLATE_B64)
      );
    }
    throw new Error("Не найден шаблон в js/data.js");
  }

  function compareVersion(aRev, aOrigin, bRev, bOrigin) {
    if (aRev !== bRev) {
      return aRev < bRev ? -1 : 1;
    }
    if (aOrigin === bOrigin) {
      return 0;
    }
    return aOrigin < bOrigin ? -1 : 1;
  }

  window.JCSDLib = {
    clamp: clamp,
    otherSide: otherSide,
    pluralRu: pluralRu,
    cardFontRange: cardFontRange,
    randInt: randInt,
    randomChoice: randomChoice,
    shuffle: shuffle,
    uuidHex: uuidHex,
    stableStringify: stableStringify,
    utf8Encode: utf8Encode,
    utf8Decode: utf8Decode,
    base64UrlEncode: base64UrlEncode,
    base64UrlDecode: base64UrlDecode,
    packViewData: packViewData,
    unpackViewData: unpackViewData,
    toInteger: toInteger,
    fmtGold: fmtGold,
    roomSlug: roomSlug,
    imageSrc: imageSrc,
    el: el,
    setPos: setPos,
    closestFrom: closestFrom,
    cardMutexGroups: cardMutexGroups,
    cardType: cardType,
    normalizeCard: normalizeCard,
    loadDeckRaw: loadDeckRaw,
    loadTemplateText: loadTemplateText,
    compareVersion: compareVersion
  };
})();
