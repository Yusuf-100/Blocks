(function () {
  const STORAGE_KEY = "m4_path_mid_mastered_v1";
  const ABBR_MODE_KEY = "m4_path_mid_abbr_inline_v1";

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  let cachedAbbrSig = "";
  let cachedAbbrPat = null;

  // Dynamically builds ABBR_PAT from PATH_MID_ABBR.global + all PATH_MID_ABBR.overrides (longest-first)
  function getAbbrPat() {
    const db = window.PATH_MID_ABBR || { global: {}, overrides: {} };
    const keys = new Set(Object.keys(db.global || {}));
    if (db.overrides && typeof db.overrides === "object") {
      for (const map of Object.values(db.overrides)) {
        if (map && typeof map === "object") {
          for (const k of Object.keys(map)) {
            keys.add(k);
          }
        }
      }
    }
    const sorted = Array.from(keys).filter(Boolean).sort((a, b) => (b.length - a.length) || a.localeCompare(b));
    const sig = sorted.join("\u0001");
    if (cachedAbbrPat && cachedAbbrSig === sig) {
      return cachedAbbrPat;
    }
    const parts = sorted.map(escapeRegExp);
    parts.push("[A-Z]{2,}[A-Za-z0-9\\-]*");
    cachedAbbrPat = new RegExp(`(?<![A-Za-z0-9])(?:${parts.join("|")})(?![A-Za-z0-9αβγ])`, "g");
    cachedAbbrSig = sig;
    return cachedAbbrPat;
  }

  // Build initial pattern right away
  getAbbrPat();

  let state = {
    view: "home",
    lectureId: null,
    mode: "notes", // notes | quiz | glossary
    homeSearch: "",
    inPageQuery: "",
    inPageFilterQuiz: false,
    inPageCurHit: 0,
    inPageMatches: [],
    quizNavOpen: false,
    pageNavOpen: false,
    courseIndexOpen: false,
    homeScrollY: 0,
    lastHomeLectureId: null,
    glossarySearch: "",
    dictSearch: "",
    showAllExplain: false,
    inlineAbbr: localStorage.getItem(ABBR_MODE_KEY) === "1",
    quizAnswers: {},
    mastered: JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")
  };

  function saveMastered() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.mastered));
    updateProgressBadge();
  }

  function updateProgressBadge() {
    const count = Object.values(state.mastered).filter(Boolean).length;
    const total = (window.PATH_MID_CATALOG || []).length || 14;
    const el = document.getElementById("global-progress");
    if (el) el.textContent = `已讀完 ${count} / ${total} 堂`;
  }

  function updateAbbrBtn() {
    const btn = document.getElementById("btn-toggle-abbr");
    if (!btn) return;
    btn.textContent = state.inlineAbbr ? "內文展開縮寫：開" : "內文展開縮寫：關";
    btn.classList.toggle("is-active", state.inlineAbbr);
  }

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function resolveAbbr(tok, lid) {
    const db = window.PATH_MID_ABBR || { global: {}, overrides: {} };
    if (lid && db.overrides && db.overrides[lid] && db.overrides[lid][tok]) {
      return { ...db.overrides[lid][tok], isOverride: true };
    }
    if (db.global && db.global[tok]) {
      return { ...db.global[tok], isOverride: false };
    }
    return null;
  }

  function annotatePlainSegment(plainStr, lid, seen) {
    let out = "";
    let last = 0;
    const pat = getAbbrPat();
    pat.lastIndex = 0;
    let m;
    while ((m = pat.exec(plainStr)) !== null) {
      const tok = m[0];
      const info = resolveAbbr(tok, lid);
      if (!info) continue;
      out += esc(plainStr.slice(last, m.index));
      const tip = `${tok}: ${info.en}（${info.zh}）`;
      out += `<span class="abbr-term" data-tok="${esc(tok)}" data-lec="${esc(lid || "")}" title="${esc(tip)}">${esc(tok)}</span>`;
      if (state.inlineAbbr && seen && !seen.has(tok)) {
        seen.add(tok);
        out += `<span class="abbr-inline-exp">${esc(info.en)}｜${esc(info.zh)}</span>`;
      }
      last = m.index + tok.length;
    }
    out += esc(plainStr.slice(last));
    return out;
  }

  // Note: bare 舊老師|舊師|前一位老師 removed so current-prof-taught old-exam points stay legible instead of turning gray
  const LOW_PRIORITY_RE = /(?:不考|不太考|沒講|未教|未講|未提|略過|(?<!心)跳過|快速帶過|飛快帶過|超速帶過|僅供參考|僅供參|供參[）)]|參考就好|看看就好|舊課綱|115\s*以前|116\s*以前|了解大意|了解即可|非重點|列入不考|已劃掉不考|不會考|沒標任何重點|未標重點|沒畫重點)/;
  const MUST_KEEP_RE = /(?:必考|務必讀熟|連年照考|直接考出|必會)/;
  const EXAM_PRIORITY_RE = /(?:考過|必考|上課重點|老師強調|老師親點|老師再三|星星頁|★|魔法|11[4-8]-\d+|螢光重點|螢光考點|老師螢光)/;
  const HOT_EXAM_RE = /(?:11[3-8]|必考|考點|考過|正解|首選|禁忌|唯一|最常見|黃金|標準|星星|魔法|必背|秒殺|紅線|致命|絕不可|切記|橘字|橘色|黃底|黃字|紅字|花花綠綠|老師強調|親點|重點中的重點|2026\s*新增|2025\s*新增|今年新增|螢光重點|螢光考點|老師螢光)/;

  function isLowPriorityText(rawStr) {
    const s = stripMarkup(rawStr || "");
    return LOW_PRIORITY_RE.test(s) && !MUST_KEEP_RE.test(s);
  }

  function isExamPriorityItem(it) {
    if (!it || typeof it !== "object") return false;
    const head = stripMarkup(it.head || "");
    const body = stripMarkup(it.body || "");
    if (isLowPriorityText(head)) return false;
    if (it.exam) return true;
    return EXAM_PRIORITY_RE.test(head) || /(?:連年必考|11[4-8]-\d+[^。；\n]{0,20}考|老師(?:強調|親點|再三|口頭))/.test(body);
  }

  // Parses {{past:...}}, {{prof:...}}, ==important (blue) / hot exam (red)==, !!warning/skip!!, @@blue@@, ++slate++, **bold**, *italic*, `code`, (skip notes)
  function formatInlineTokens(rawStr, lid, seen, depth, isHot, isOldExam) {
    if (rawStr === null || rawStr === undefined) return "";
    const str = String(rawStr);
    const d = depth || 0;
    if (d > 4) return annotatePlainSegment(str, lid, seen);

    const tokenRe = /(\{\{past:(?:[^}\n]|\}(?!\}))+?\}\}|\{\{prof:(?:[^}\n]|\}(?!\}))+?\}\}|==(?:[^=\n]|=(?!=))+?==|!!(?:[^!\n]|!(?!!))+?!!|@@(?:[^@\n]|@(?!@))+?@@|\+\+(?:[^+\n]|\+(?!\+))+?\+\+|`[^`\n]+`|\*\*(?:[^*]|\*(?!\*))+?\*\*|(?<![A-Za-z0-9\*])\*(?!\s|\*)((?:[^*\n]|\*\*(?:[^*]|\*(?!\*))+?\*\*)+?)(?<!\s)\*(?![A-Za-z0-9\*])|(?<![A-Za-z0-9_])_(?!\s|_)([^_\n]+?)(?<!\s)_(?![A-Za-z0-9_])|（[^（）\n]{1,50}?(?:不考|不太考|未教|未講|未提|沒講|僅供參考|僅供參|供參|參考就好|看看就好|了解即可|了解大意|快速帶過|飛快帶過|超速帶過|可略過|(?<!心)跳過)[^（）\n]{0,25}?）)/g;
    let html = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(str)) !== null) {
      if (m.index > last) {
        html += annotatePlainSegment(str.slice(last, m.index), lid, seen);
      }
      const token = m[0];
      if (token.startsWith("{{past:")) {
        const innerRaw = token.slice(7, -2);
        const innerHtml = formatInlineTokens(innerRaw, lid, seen, d + 1, isHot, isOldExam);
        html += isOldExam ? innerHtml : `<mark class="hl-past">${innerHtml}</mark>`;
      } else if (token.startsWith("{{prof:")) {
        const innerRaw = token.slice(7, -2);
        const innerHtml = formatInlineTokens(innerRaw, lid, seen, d + 1, isHot, isOldExam);
        html += isOldExam ? innerHtml : `<mark class="hl-prof">${innerHtml}</mark>`;
      } else if (token.startsWith("==")) {
        const innerRaw = token.slice(2, -2);
        const plainInner = stripMarkup(innerRaw);
        const useRed = !isOldExam && (HOT_EXAM_RE.test(plainInner) || (Boolean(isHot) && plainInner.length <= 28));
        const cls = useRed ? "exam-key-hot" : "exam-key";
        html += `<strong class="${cls}">${formatInlineTokens(innerRaw, lid, seen, d + 1, isHot, isOldExam)}</strong>`;
      } else if (token.startsWith("!!")) {
        const innerRaw = token.slice(2, -2);
        const cls = isLowPriorityText(innerRaw) ? "ink-skip" : (isOldExam ? "ink-navy" : "ink-red");
        html += `<span class="${cls}">${formatInlineTokens(innerRaw, lid, seen, d + 1, isHot, isOldExam)}</span>`;
      } else if (token.startsWith("@@")) {
        html += `<span class="ink-navy">${formatInlineTokens(token.slice(2, -2), lid, seen, d + 1, isHot, isOldExam)}</span>`;
      } else if (token.startsWith("++")) {
        html += `<span class="ink-green">${formatInlineTokens(token.slice(2, -2), lid, seen, d + 1, isHot, isOldExam)}</span>`;
      } else if (token.startsWith("`")) {
        html += `<code class="inline-code">${annotatePlainSegment(token.slice(1, -1), lid, seen)}</code>`;
      } else if (token.startsWith("**")) {
        html += `<strong>${formatInlineTokens(token.slice(2, -2), lid, seen, d + 1, isHot, isOldExam)}</strong>`;
      } else if (token.startsWith("*") || token.startsWith("_")) {
        html += `<em>${formatInlineTokens(token.slice(1, -1), lid, seen, d + 1, isHot, isOldExam)}</em>`;
      } else if (token.startsWith("（")) {
        if (MUST_KEEP_RE.test(token)) {
          html += `（${formatInlineTokens(token.slice(1, -1), lid, seen, d + 1, isHot, isOldExam)}）`;
        } else {
          html += `<span class="ink-skip-note">（${formatInlineTokens(token.slice(1, -1), lid, seen, d + 1, isHot, isOldExam)}）</span>`;
        }
      }
      last = m.index + token.length;
    }
    if (last < str.length) {
      html += annotatePlainSegment(str.slice(last), lid, seen);
    }
    return html;
  }

  function hasBalancedContext(prefixStr, checkParens) {
    const btCount = (prefixStr.match(/`/g) || []).length;
    if (btCount % 2 === 1) return false;
    let corners = 0;
    let parens = 0;
    for (let i = 0; i < prefixStr.length; i++) {
      const ch = prefixStr[i];
      if (ch === "「") corners++;
      else if (ch === "」") corners = Math.max(0, corners - 1);
      else if (checkParens && (ch === "(" || ch === "（")) parens++;
      else if (checkParens && (ch === ")" || ch === "）")) parens = Math.max(0, parens - 1);
    }
    return corners === 0 && (!checkParens || parens === 0);
  }

  function balanceSegmentDelimiters(parts) {
    const delims = ["==", "!!", "@@", "++", "**"];
    const active = new Set();
    return parts.map((raw) => {
      const prefix = active.size ? Array.from(active).join("") : "";
      for (const d of delims) {
        let count = 0;
        let idx = 0;
        while ((idx = raw.indexOf(d, idx)) !== -1) {
          count++;
          idx += d.length;
        }
        if (count % 2 === 1) {
          if (active.has(d)) active.delete(d);
          else active.add(d);
        }
      }
      const suffix = active.size ? Array.from(active).reverse().join("") : "";
      const lm = raw.match(/^([ \t\u3000]*(?:[•●▪▫]|[-–—*]|\d{1,2}[.)])\s+)(.*)$/);
      if (lm) {
        const body = lm[2];
        return prefix && !body.trim() ? raw : `${lm[1]}${prefix}${body}${suffix}`;
      }
      return `${prefix}${raw}${suffix}`;
    });
  }

  // Expands inline sequential enumerations ((1)...(2)..., ①...②..., 1)...2)..., 1....2....) into multi-line ordered lists
  function expandInlineEnumerations(line) {
    if (!line || line.length < 20) return line;

    const families = [
      { type: "circ", checkP: false, mk: (n) => new RegExp(String.fromCharCode(0x245f + n) + "\\s*", "g") },
      { type: "paren", checkP: false, mk: (n) => new RegExp("[\\(（]" + n + "[\\)）]\\s*", "g") },
      { type: "rp", checkP: true, mk: (n) => new RegExp("(?<![A-Za-z0-9.=≥≤<>±+\\-*/~(（])" + n + "\\)\\s*", "g") },
      { type: "dot", checkP: true, mk: (n) => new RegExp("(?<![A-Za-z0-9.])" + n + "\\.\\s+", "g") }
    ];

    for (const fam of families) {
      const re1 = fam.mk(1);
      re1.lastIndex = 0;
      let m1 = null;
      let cand1;
      while ((cand1 = re1.exec(line)) !== null) {
        if (hasBalancedContext(line.slice(0, cand1.index), fam.checkP)) {
          m1 = cand1;
          break;
        }
      }
      if (!m1) continue;

      const positions = [{ start: m1.index, end: m1.index + m1[0].length }];
      let n = 2;
      let cursor = m1.index + m1[0].length;
      while (n <= 9) {
        const reN = fam.mk(n);
        reN.lastIndex = cursor;
        let found = null;
        let cand;
        while ((cand = reN.exec(line)) !== null) {
          const between = line.slice(cursor, cand.index);
          if (fam.type === "dot" && n === 2 && !/[；;，,、。\s]/.test(between.slice(-3))) {
            continue;
          }
          if (between.replace(/\s+/g, "").length < 3) continue;
          if (!hasBalancedContext(line.slice(0, cand.index), fam.checkP)) continue;
          found = cand;
          break;
        }
        if (!found) break;
        positions.push({ start: found.index, end: found.index + found[0].length });
        cursor = found.index + found[0].length;
        n++;
      }

      if (positions.length < 2) continue;

      const introRaw = line.slice(0, positions[0].start);
      const rawItems = positions.map((pos, idx) => {
        const nextStart = idx + 1 < positions.length ? positions[idx + 1].start : line.length;
        let chunk = line.slice(pos.end, nextStart);
        if (idx + 1 < positions.length) {
          chunk = chunk
            .replace(/(?:[，,；;、]\s*(?:以及|外加|及|與|或)\s*|[；;、，,→\s]+)$/, "")
            .trim();
        }
        return chunk.trim();
      });

      if (rawItems.some(it => !it)) continue;

      let introForBalance = introRaw;
      const trMatch = introRaw.match(/((?:==|!!|@@|\+\+|\*\*)+)\s*$/);
      if (trMatch && rawItems.length) {
        introForBalance = introRaw.slice(0, trMatch.index);
        rawItems[0] = trMatch[1] + rawItems[0];
      }

      let parts = [introForBalance, ...rawItems];
      parts = balanceSegmentDelimiters(parts).map(s => s.replace(/(====|!!!!|@@@@|\+\+\+\+|\*\*\*\*)/g, ""));
      let introClean = parts[0].trim();
      const itemParts = parts.slice(1);

      if (!stripMarkup(introClean).trim()) {
        introClean = "";
      }

      const outLines = [];
      if (introClean) outLines.push(introClean);
      itemParts.forEach((it, idx) => {
        outLines.push(`${idx + 1}. ${it}`);
      });
      return outLines.join("\n");
    }
    return line;
  }

  function renderTextBlockSegment(segStr, lid, seen, isHot, isOldExam) {
    if (!segStr) return "";
    if (!segStr.includes("\n")) {
      return formatInlineTokens(segStr, lid, seen, 0, isHot, isOldExam);
    }
    const lines = segStr.split("\n");
    const blocks = [];
    let current = null;
    const ulRe = /^([ \t\u3000]*)(?:[•●▪▫]|[-–—*])\s+(.+)$/;
    const olRe = /^([ \t\u3000]*)(\d{1,2})[.)]\s+(.+)$/;

    for (const line of lines) {
      if (!line.trim()) {
        current = null;
        continue;
      }
      const ulM = ulRe.exec(line);
      if (ulM) {
        const indentLen = ulM[1].replace(/\t/g, "  ").replace(/\u3000/g, "  ").length;
        const itemHtml = formatInlineTokens(ulM[2], lid, seen, 0, isHot, isOldExam);
        const parentItem = current && current.items && current.items.length > 0 ? current.items[current.items.length - 1] : null;
        const parentEndsColon = current && current.kind === "ol" && parentItem && /[：:]$/.test(parentItem.raw.trim());
        if (current && (current.kind === "ul" || current.kind === "ol") && parentItem && (indentLen > current.baseIndent || parentEndsColon)) {
          parentItem.subItems.push(itemHtml);
        } else if (current && current.kind === "ul") {
          current.baseIndent = Math.min(current.baseIndent, indentLen);
          current.items.push({ html: itemHtml, raw: ulM[2], subItems: [] });
        } else {
          current = { kind: "ul", baseIndent: indentLen, items: [{ html: itemHtml, raw: ulM[2], subItems: [] }] };
          blocks.push(current);
        }
        continue;
      }
      const olM = olRe.exec(line);
      if (olM) {
        const indentLen = olM[1].replace(/\t/g, "  ").replace(/\u3000/g, "  ").length;
        const num = Number(olM[2]);
        const itemHtml = formatInlineTokens(olM[3], lid, seen, 0, isHot, isOldExam);
        if (current && current.kind === "ol") {
          current.items.push({ html: itemHtml, raw: olM[3], subItems: [] });
        } else {
          current = { kind: "ol", start: num, baseIndent: indentLen, items: [{ html: itemHtml, raw: olM[3], subItems: [] }] };
          blocks.push(current);
        }
        continue;
      }
      const proseHtml = formatInlineTokens(line, lid, seen, 0, isHot, isOldExam);
      if (current && current.kind === "prose") {
        current.lines.push(proseHtml);
      } else {
        current = { kind: "prose", lines: [proseHtml] };
        blocks.push(current);
      }
    }

    if (!blocks.length) return "";
    const hasLists = blocks.some(b => b.kind !== "prose");
    if (!hasLists) {
      return blocks.map(b => b.lines.join("<br>")).join("<br><br>");
    }
    return blocks.map(b => {
      if (b.kind === "prose") {
        return `<div class="md-para">${b.lines.join("<br>")}</div>`;
      }
      const inner = b.items.map(it => {
        const sub = it.subItems.length
          ? `<ul class="md-sublist">${it.subItems.map(s => `<li>${s}</li>`).join("")}</ul>`
          : "";
        return `<li>${it.html}${sub}</li>`;
      }).join("");
      if (b.kind === "ol") {
        return `<ol class="md-olist"${b.start !== 1 ? ` start="${b.start}"` : ""}>${inner}</ol>`;
      }
      return `<ul class="md-list">${inner}</ul>`;
    }).join("");
  }

  function renderBalancedSegment(rawSeg, lid, seen, inlineOnly, isHot, isOldExam) {
    if (!rawSeg) return "";
    if (inlineOnly && !rawSeg.includes("\n")) {
      return formatInlineTokens(rawSeg, lid, seen, 0, isHot, isOldExam);
    }
    const expandedLines = [];
    for (const ln of rawSeg.split("\n")) {
      const ex = inlineOnly ? ln : expandInlineEnumerations(ln);
      for (const sub of ex.split("\n")) expandedLines.push(sub);
    }
    const balancedStr = balanceSegmentDelimiters(expandedLines).join("\n");
    return balancedStr.includes("\n")
      ? renderTextBlockSegment(balancedStr, lid, seen, isHot, isOldExam)
      : formatInlineTokens(balancedStr, lid, seen, 0, isHot, isOldExam);
  }

  function formatRichText(rawStr, lid, seenSet, opts) {
    if (rawStr === null || rawStr === undefined) return "";
    const seen = seenSet || new Set();
    const inlineOnly = Boolean(opts && opts.inlineOnly);
    const isHot = Boolean(opts && opts.hot);
    const isOldExam = Boolean(opts && opts.oldExam);
    const normalized = Array.isArray(rawStr)
      ? rawStr.filter(x => x !== null && x !== undefined && String(x).trim() !== "").join("\n")
      : String(rawStr);
    const str = normalized.replace(/\r\n/g, "\n");
    if (!str.includes("```")) {
      return renderBalancedSegment(str, lid, seen, inlineOnly, isHot, isOldExam);
    }
    const fenceRe = /```[A-Za-z0-9_+-]*\n([\s\S]*?)```/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = fenceRe.exec(str)) !== null) {
      if (m.index > last) {
        const seg = renderBalancedSegment(str.slice(last, m.index), lid, seen, inlineOnly, isHot, isOldExam);
        out += (seg && !seg.startsWith("<div") && !seg.startsWith("<ul") && !seg.startsWith("<ol"))
          ? `<div class="md-para">${seg}</div>`
          : seg;
      }
      out += `<pre class="code-block"><code>${esc(m[1].replace(/\n$/, ""))}</code></pre>`;
      last = m.index + m[0].length;
    }
    if (last < str.length) {
      const tail = renderBalancedSegment(str.slice(last), lid, seen, inlineOnly, isHot, isOldExam);
      out += (tail && !tail.startsWith("<div") && !tail.startsWith("<ul") && !tail.startsWith("<ol"))
        ? `<div class="md-para">${tail}</div>`
        : tail;
    }
    return out;
  }

  function stripMarkup(rawStr) {
    if (!rawStr) return "";
    const s = Array.isArray(rawStr) ? rawStr.join(" ") : String(rawStr);
    return s
      .replace(/```[A-Za-z0-9_+-]*\n?/g, "")
      .replace(/\{\{(?:past|prof):([\s\S]*?)\}\}/g, "$1")
      .replace(/(==|!!|@@|\+\+|\*\*|`)/g, "")
      .replace(/(?<![A-Za-z0-9\*])\*(?!\s)([^*\n]+?)(?<!\s)\*(?![A-Za-z0-9\*])/g, "$1")
      .replace(/(?<![A-Za-z0-9_])_(?!\s|_)([^_\n]+?)(?<!\s)_(?![A-Za-z0-9_])/g, "$1");
  }

  function collectLectureAbbrs(lec) {
    if (!lec || !lec.meta) return [];
    const lid = lec.meta.id;
    const found = [];
    const seen = new Set();
    const pat = getAbbrPat();
    function walk(obj) {
      if (typeof obj === "string") {
        const clean = stripMarkup(obj);
        pat.lastIndex = 0;
        let m;
        while ((m = pat.exec(clean)) !== null) {
          const tok = m[0];
          if (seen.has(tok)) continue;
          const info = resolveAbbr(tok, lid);
          if (info) {
            seen.add(tok);
            found.push({ tok, ...info });
          }
        }
      } else if (Array.isArray(obj)) {
        obj.forEach(walk);
      } else if (obj && typeof obj === "object") {
        for (const [k, v] of Object.entries(obj)) {
          if (!["layout", "image", "src", "kind", "id", "code", "label", "fig_pos", "fig_grid"].includes(k)) {
            walk(v);
          }
        }
      }
    }
    walk(lec.sections || []);
    walk(lec.quizzes || []);
    found.sort((a, b) => a.tok.localeCompare(b.tok));
    return found;
  }

  function starsText(n) {
    const k = Math.max(1, Math.min(5, Number(n) || 3));
    return "★".repeat(k) + "☆".repeat(5 - k);
  }

  // Lightbox handlers
  window.openLightbox = function (src, caption, imgEl) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightbox-img").src = src;
    const figCapEl = imgEl && imgEl.parentElement && imgEl.parentElement.querySelector ? imgEl.parentElement.querySelector(".figure-caption") : null;
    if (figCapEl && figCapEl.innerHTML) {
      document.getElementById("lightbox-caption").innerHTML = figCapEl.innerHTML;
    } else {
      document.getElementById("lightbox-caption").innerHTML = formatRichText(caption || "圖表檢視", state.lectureId);
    }
    lb.classList.remove("hidden");
  };

  window.closeLightbox = function () {
    document.getElementById("lightbox").classList.add("hidden");
  };

  // Abbreviation Floating Popover
  const popoverEl = document.getElementById("abbr-popover");
  let activePopTarget = null;

  function showPopoverFor(el) {
    const tok = el.getAttribute("data-tok");
    const lid = el.getAttribute("data-lec") || state.lectureId || "";
    const info = resolveAbbr(tok, lid);
    if (!info) return;
    const ctxLabel = info.isOverride ? `第 ${lid} 堂專屬語境` : (lid ? `第 ${lid} 堂語境` : "病理學縮寫");
    popoverEl.innerHTML = `
      <div class="abbr-popover-head">
        <span class="abbr-popover-tok">${esc(tok)}</span>
        <span class="abbr-popover-ctx">${esc(ctxLabel)}</span>
      </div>
      <div class="abbr-popover-en">${esc(info.en)}</div>
      <div class="abbr-popover-zh">${esc(info.zh)}</div>
    `;
    popoverEl.classList.remove("hidden");
    const r = el.getBoundingClientRect();
    const pw = Math.min(400, window.innerWidth - 24);
    const left = Math.max(12, Math.min(r.left, window.innerWidth - pw - 12));
    const ph = popoverEl.offsetHeight || 110;
    const top = (r.bottom + 8 + ph > window.innerHeight) ? Math.max(12, r.top - ph - 8) : (r.bottom + 8);
    popoverEl.style.left = left + "px";
    popoverEl.style.top = top + "px";
    activePopTarget = el;
  }

  function hidePopover() {
    popoverEl.classList.add("hidden");
    activePopTarget = null;
  }

  document.addEventListener("mouseover", (e) => {
    const t = e.target.closest(".abbr-term");
    if (t) showPopoverFor(t);
  });
  document.addEventListener("mouseout", (e) => {
    const t = e.target.closest(".abbr-term");
    if (t && t === activePopTarget) {
      const rel = e.relatedTarget;
      if (!rel || (!rel.closest(".abbr-term") && !rel.closest("#abbr-popover"))) {
        hidePopover();
      }
    }
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest(".abbr-term");
    if (t) {
      e.stopPropagation();
      showPopoverFor(t);
      return;
    }
    if (!e.target.closest("#abbr-popover")) hidePopover();
  });

  // Global Dictionary Modal
  function renderDictModal() {
    const db = window.PATH_MID_ABBR || { global: {}, overrides: {} };
    const q = state.dictSearch.trim().toLowerCase();
    const rows = [];
    for (const [tok, info] of Object.entries(db.global || {})) {
      const ovEntries = [];
      for (const [lid, map] of Object.entries(db.overrides || {})) {
        if (map[tok]) ovEntries.push({ lid, ...map[tok] });
      }
      const hay = [tok, info.en, info.zh, ...ovEntries.map(x => `${x.en} ${x.zh}`)].join(" ").toLowerCase();
      if (!q || hay.includes(q)) rows.push({ tok, info, ovEntries });
    }
    rows.sort((a, b) => a.tok.localeCompare(b.tok));
    const body = document.getElementById("dict-modal-body");
    if (!rows.length) {
      body.innerHTML = `<div style="padding:18px;color:var(--ink-muted);">查無符合「${esc(state.dictSearch)}」的醫學縮寫。</div>`;
      return;
    }
    body.innerHTML = `<table class="book-table" style="border-top:none;">
      <thead><tr><th style="width:150px;">縮寫</th><th style="width:42%;">英文原文（Full Name）</th><th>繁體中文解釋與跨堂語境</th></tr></thead>
      <tbody>` + rows.slice(0, 350).map(r => {
        const ovHtml = r.ovEntries.length
          ? `<div style="margin-top:4px;font-size:13.5px;color:var(--cat2);">` +
            r.ovEntries.map(o => `<span class="ctx-tag">#${esc(o.lid)}</span> ${esc(o.en)}｜${esc(o.zh)}`).join("<br>") +
            `</div>`
          : "";
        return `<tr>
          <td>${esc(r.tok)}</td>
          <td>${esc(r.info.en)}</td>
          <td>${esc(r.info.zh)}${ovHtml}</td>
        </tr>`;
      }).join("") + `</tbody></table>` +
      (rows.length > 350 ? `<div style="padding:10px 14px;font-size:14px;color:var(--ink-muted);">目前顯示前 350 筆（共 ${rows.length} 筆），請輸入關鍵字進一步篩選。</div>` : "");
  }

  window.openDictModal = function () {
    document.getElementById("dict-modal").classList.remove("hidden");
    renderDictModal();
    setTimeout(() => {
      const inp = document.getElementById("dict-search-input");
      if (inp) inp.focus();
    }, 30);
  };
  window.closeDictModal = function () {
    document.getElementById("dict-modal").classList.add("hidden");
  };

  // Helper renderers for Editorial Note Blocks (open scannable points, zero box clutter)
  function renderBullets(items, lid, opts) {
    if (!items || !items.length) return "";
    const seen = new Set();
    const baseHot = Boolean(opts && opts.hot);
    const hasStruct = items.some(it => it && typeof it === "object");
    if (!hasStruct) {
      return `<ul class="ed-list">` + items.map(it => {
        const low = isLowPriorityText(it);
        const oldFlag = !low && /舊老師考點/.test(stripMarkup(it));
        return `<li${low ? ' class="is-low-priority-li"' : ""}>${formatRichText(it, lid, seen, { hot: !oldFlag && baseHot, oldExam: oldFlag })}</li>`;
      }).join("") + `</ul>`;
    }
    return `<div class="point-cards">` + items.map(it => {
      if (typeof it === "string") {
        const low = isLowPriorityText(it);
        const oldFlag = !low && /舊老師考點/.test(stripMarkup(it));
        return `<div class="point-card${low ? " is-low-priority" : (oldFlag ? " is-old-exam-card" : "")}"><div class="point-card-body">${formatRichText(it, lid, seen, { hot: !oldFlag && baseHot, oldExam: oldFlag })}</div></div>`;
      }
      const headRaw = it.head || "";
      const isLow = Boolean(it.low_priority) || isLowPriorityText(headRaw) || isLowPriorityText((it.body || "").slice(0, 60));
      const isOldExam = !isLow && (Boolean(it.old_exam) || /舊老師考點/.test(headRaw));
      const isExam = !isLow && !isOldExam && isExamPriorityItem(it);
      const cardCls = isLow
        ? "point-card is-low-priority"
        : (isOldExam ? "point-card is-old-exam-card" : (isExam ? "point-card is-exam-card" : "point-card"));
      const badge = isLow
        ? `<span class="card-badge is-skip">僅供參考／不考</span>`
        : (isOldExam
          ? `<span class="card-badge is-old-exam">舊老師考點</span>`
          : (isExam ? `<span class="card-badge is-exam">★ 考點</span>` : ""));
      const hotFlag = !isLow && !isOldExam && (baseHot || Boolean(it.exam));
      const headHtml = headRaw
        ? `<div class="point-card-head"><span>${formatRichText(headRaw, lid, seen, { inlineOnly: true, hot: hotFlag, oldExam: isOldExam })}</span>${badge}</div>`
        : (badge ? `<div style="margin-bottom:4px;">${badge}</div>` : "");
      const oldNoteText = (isOldExam && typeof it.old_exam === "string" && it.old_exam.trim())
        ? it.old_exam
        : (isOldExam && typeof it.exam === "string" && it.exam.trim() ? it.exam : "");
      const examNoteHtml = isOldExam
        ? (oldNoteText ? `<div class="point-old-exam-note"><strong>舊老師考點說明：</strong>${formatRichText(oldNoteText, lid, seen, { hot: false, oldExam: true })}</div>` : "")
        : ((typeof it.exam === "string" && it.exam.trim())
          ? `<div class="point-exam-note"><strong>★ 考點解析：</strong>${formatRichText(it.exam, lid, seen, { hot: true })}</div>`
          : "");
      return `<div class="${cardCls}">
        ${headHtml}
        ${it.body ? `<div class="point-card-body">${formatRichText(it.body, lid, seen, { hot: hotFlag, oldExam: isOldExam })}</div>` : ""}
        ${examNoteHtml}
      </div>`;
    }).join("") + `</div>`;
  }

  function renderCallout(c, lid) {
    if (!c) return "";
    const hasBody = Array.isArray(c.body) ? c.body.length > 0 : Boolean(c.body);
    if (!c.title && !hasBody) return "";
    const kind = c.kind || "basic";
    const seen = new Set();
    const bodyPreview = Array.isArray(c.body) ? c.body.slice(0, 2).join(" ") : String(c.body || "");
    const isLow = Boolean(c.low_priority) || isLowPriorityText(c.title || "") || (/^(?:!!)?(?:課堂明確強調|老師明示|老師表示|共筆註記不考)/.test(stripMarkup(bodyPreview)) && isLowPriorityText(bodyPreview));
    const isOldExamCallout = !isLow && (Boolean(c.old_exam) || /舊老師考點/.test(stripMarkup(c.title || "")));
    const hotFlag = !isLow && !isOldExamCallout && kind === "exam";
    const lowBadge = isLow
      ? `<span class="card-badge is-skip">僅供參考／老師提及不考</span>`
      : (isOldExamCallout ? `<span class="card-badge is-old-exam">舊老師考點</span>` : "");
    return `<div class="ed-callout ${esc(kind)}${isLow ? " is-low-priority" : ""}">
      ${c.title ? `<h4><span>${formatRichText(c.title, lid, seen, { inlineOnly: true, hot: hotFlag, oldExam: isOldExamCallout })}</span>${lowBadge}</h4>` : ""}
      <div>${formatRichText(c.body || "", lid, seen, { hot: hotFlag, oldExam: isOldExamCallout })}</div>
    </div>`;
  }

  function renderFigurePlate(imgRel, caption, lid) {
    if (!imgRel) return "";
    const src = imgRel.startsWith("assets/") ? imgRel : `assets/img/${imgRel}`;
    const cleanCap = stripMarkup(caption || "");
    const safeCap = cleanCap.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    return `<figure class="figure-plate" style="margin:0;">
      <img src="${esc(src)}" alt="${esc(cleanCap || "病理學肉眼／顯微影像")}" loading="lazy" onclick="openLightbox('${esc(src)}', '${esc(safeCap)}', this)" />
      ${caption ? `<figcaption class="figure-caption"><strong>圖說：</strong>${formatRichText(caption, lid)}</figcaption>` : ""}
    </figure>`;
  }

  function extractFigs(sec) {
    const out = [];
    if (Array.isArray(sec.figures) && sec.figures.length) {
      sec.figures.forEach(f => {
        if (f && (f.image || f.src)) out.push({ image: f.image || f.src, caption: f.caption || "" });
      });
    } else if (sec.image) {
      out.push({ image: sec.image, caption: sec.caption || "" });
    }
    return out;
  }

  function textLen(val) {
    if (!val) return 0;
    if (typeof val === "string") return stripMarkup(val).replace(/\s+/g, " ").trim().length;
    if (Array.isArray(val)) return val.reduce((acc, x) => acc + textLen(x), 0);
    if (typeof val === "object") {
      let sum = 0;
      for (const [k, v] of Object.entries(val)) {
        if (!["layout", "image", "src", "kind", "fig_pos", "fig_grid", "source_ref"].includes(k)) {
          sum += textLen(v);
        }
      }
      return sum;
    }
    return 0;
  }

  function chunkItems(items, maxItems, maxChars) {
    if (!items || !items.length) return [];
    const chunks = [];
    let cur = [];
    let curChars = 0;
    for (const it of items) {
      const len = textLen(it);
      if (cur.length && (cur.length >= maxItems || curChars + len > maxChars)) {
        chunks.push(cur);
        cur = [it];
        curChars = len;
      } else {
        cur.push(it);
        curChars += len;
      }
    }
    if (cur.length) chunks.push(cur);
    return chunks;
  }

  function balancedPartition(items, maxCharsPerPage, maxItemsPerPage) {
    if (!Array.isArray(items) || items.length < 2) return items && items.length ? [items] : [];
    const lens = items.map(it => textLen(it));
    const tot = lens.reduce((a, b) => a + b, 0);
    const k = Math.min(
      items.length,
      Math.max(Math.ceil(tot / maxCharsPerPage), Math.ceil(items.length / maxItemsPerPage))
    );
    if (k <= 1) return [items];
    const chunks = [];
    let idx = 0;
    let remTotal = tot;
    for (let g = 0; g < k; g++) {
      const remGroups = k - g;
      if (remGroups === 1) {
        chunks.push(items.slice(idx));
        break;
      }
      const target = remTotal / remGroups;
      const maxEnd = Math.min(items.length - (remGroups - 1), idx + maxItemsPerPage);
      let end = idx + 1;
      let acc = lens[idx];
      while (end < maxEnd) {
        const nextAcc = acc + lens[end];
        if (nextAcc <= target || Math.abs(nextAcc - target) <= Math.abs(acc - target)) {
          acc = nextAcc;
          end++;
        } else {
          break;
        }
      }
      chunks.push(items.slice(idx, end));
      remTotal -= acc;
      idx = end;
    }
    return chunks;
  }

  function pushFigureGalleryPages(pages, figs, baseTitle, baseSubtitle, sourceRef, isLow) {
    if (!figs || !figs.length) return;
    const total = Math.ceil(figs.length / 2);
    for (let i = 0; i < figs.length; i += 2) {
      const group = figs.slice(i, i + 2);
      const gi = Math.floor(i / 2);
      pages.push({
        layout: "figure_gallery",
        title: `${baseTitle}｜重要圖表與圖說${total > 1 ? ` (${gi + 1}/${total})` : ""}`,
        subtitle: baseSubtitle || "點擊任一圖片可放大檢視高解析原圖與完整圖說",
        source_ref: sourceRef || "",
        low_priority: Boolean(isLow),
        figures: group
      });
    }
  }

  // Expands editorial_lead into 2 intro pages, keeps final clinical_takeaways standalone, and balances dense text/figures across pages
  function paginateSections(rawSections, meta, quizzes) {
    const pages = [];
    const list = Array.isArray(rawSections) ? rawSections : [];

    for (let idx = 0; idx < list.length; idx++) {
      const sec = list[idx];
      if (!sec) continue;
      const layout = sec.layout || "narrative_figure";

      if (layout === "editorial_lead") {
        const paragraphs = Array.isArray(sec.paragraphs) ? sec.paragraphs : (sec.overview ? [sec.overview] : []);
        const allBullets = Array.isArray(sec.bullets) ? sec.bullets : [];
        let p1Bullets = [];
        let p2Bullets = [];
        if (allBullets.length) {
          if (allBullets.length <= 3 && textLen(paragraphs) + textLen(allBullets) <= 460) {
            p1Bullets = allBullets;
          } else {
            p2Bullets = allBullets;
          }
        }
        pages.push({
          layout: "intro_cover",
          title: sec.title || meta.title,
          subtitle: sec.subtitle || "零基礎單元導讀與今年考情總覽",
          source_ref: sec.source_ref || "",
          paragraphs,
          bullets: p1Bullets,
          quizCount: (quizzes || []).length
        });
        const topicOutline = list.slice(1).map(s => stripMarkup(s.title || "")).filter(Boolean);
        pages.push({
          layout: "intro_strategy",
          title: "今年考情攻略：必讀核心、可略過範圍與學習安排",
          subtitle: "先看懂考試熱區與老師提示不考／僅供參考內容，再進入各頁知識重點",
          source_ref: sec.source_ref || "",
          exam_focus: sec.exam_focus || meta.exam_trend || "",
          skip_scope: sec.skip_scope || "本堂授課老師未另行刪除範圍，請優先熟讀左側必讀核心與重要附圖，其餘細節依考古年份斟酌即可。",
          study_route: sec.study_route || "",
          extra_bullets: p2Bullets,
          topic_outline: topicOutline
        });
        continue;
      }

      if (layout === "clinical_takeaways") {
        pages.push({ ...sec });
        continue;
      }

      if ((layout === "figure_study" || layout === "narrative_figure") && sec.keep_together) {
        const figs = extractFigs(sec);
        if (figs.length <= 4) {
          pages.push({ ...sec, figures: figs, image: "", caption: "" });
        } else {
          pages.push({ ...sec, figures: figs.slice(0, 2), image: "", caption: "" });
          pushFigureGalleryPages(pages, figs.slice(2), sec.title || meta.title, sec.subtitle || sec.panel_title || "", sec.source_ref, sec.low_priority);
        }
        continue;
      }

      if (layout === "narrative_figure" || layout === "figure_study") {
        const figs = extractFigs(sec);
        const bullets = Array.isArray(sec.bullets) ? sec.bullets : [];
        const hasCallout = Boolean(sec.callout && (sec.callout.title || (Array.isArray(sec.callout.body) ? sec.callout.body.length : sec.callout.body)));
        const hasText = Boolean((sec.prose && String(sec.prose).trim()) || bullets.length || hasCallout);
        const bodyChars = textLen(sec.prose) + textLen(bullets) + textLen(sec.callout);
        const capChars = figs.reduce((acc, f) => acc + textLen(f.caption), 0);
        const textSubtitle = sec.subtitle || (layout === "figure_study" && sec.panel_title ? sec.panel_title : "");

        const emitTextPages = () => {
          if (!hasText) return [];
          const out = [];
          if (bullets.length >= 5 && bodyChars > 1120) {
            const chunks = balancedPartition(bullets, 900, 5);
            chunks.forEach((ch, ci) => {
              out.push({
                layout: "narrative_figure",
                title: (sec.title || meta.title) + (chunks.length > 1 ? ` (${ci + 1}/${chunks.length})` : ""),
                subtitle: textSubtitle,
                source_ref: sec.source_ref || "",
                low_priority: Boolean(sec.low_priority),
                prose: ci === 0 ? (sec.prose || "") : "",
                bullets: ch,
                use_grid2: ch.length >= 4 && textLen(ch) >= 340 && ci > 0,
                callout: ci === chunks.length - 1 ? sec.callout : null
              });
            });
          } else {
            out.push({
              layout: "narrative_figure",
              title: sec.title || meta.title,
              subtitle: textSubtitle,
              source_ref: sec.source_ref || "",
              low_priority: Boolean(sec.low_priority),
              prose: sec.prose || "",
              bullets,
              use_grid2: bullets.length >= 4 && bullets.length <= 6 && !sec.prose,
              callout: sec.callout || null
            });
          }
          return out;
        };

        if (figs.length === 0) {
          if (bullets.length >= 5 && bodyChars > 1140) {
            pages.push(...emitTextPages());
          } else {
            pages.push({ ...sec, use_grid2: bullets.length >= 4 && bullets.length <= 6 && !sec.prose });
          }
          continue;
        }

        if (figs.length === 1) {
          if (bodyChars <= 1040 && bullets.length <= 6) {
            pages.push({ ...sec });
          } else {
            pages.push(...emitTextPages());
            pushFigureGalleryPages(pages, figs, sec.title || meta.title, textSubtitle, sec.source_ref, sec.low_priority);
          }
          continue;
        }

        if (figs.length === 2) {
          if (bodyChars <= 760 && (bodyChars + capChars <= 1120)) {
            pages.push({ ...sec, fig_pos: "bottom", fig_grid: true, figures: figs });
          } else {
            pages.push(...emitTextPages());
            pushFigureGalleryPages(pages, figs, sec.title || meta.title, textSubtitle, sec.source_ref, sec.low_priority);
          }
          continue;
        }

        // >= 3 figures
        if (!hasText) {
          pushFigureGalleryPages(pages, figs, sec.title || meta.title, textSubtitle, sec.source_ref, sec.low_priority);
        } else if (bodyChars < 420) {
          pages.push({ ...sec, fig_pos: "bottom", fig_grid: true, figures: figs.slice(0, 2) });
          pushFigureGalleryPages(pages, figs.slice(2), sec.title || meta.title, textSubtitle, sec.source_ref, sec.low_priority);
        } else if (bodyChars <= 820 && figs.length % 2 === 1) {
          pages.push({ ...sec, figures: [figs[0]], image: "", caption: "" });
          pushFigureGalleryPages(pages, figs.slice(1), sec.title || meta.title, textSubtitle, sec.source_ref, sec.low_priority);
        } else {
          pages.push(...emitTextPages());
          pushFigureGalleryPages(pages, figs, sec.title || meta.title, textSubtitle, sec.source_ref, sec.low_priority);
        }
        continue;
      }

      if (layout === "comparison_table") {
        const rows = Array.isArray(sec.rows) ? sec.rows : [];
        const rowChars = textLen(rows);
        if (rows.length <= 7 && rowChars <= 1220) {
          pages.push({ ...sec });
        } else {
          const chunks = balancedPartition(rows, 1020, 7);
          chunks.forEach((ch, ci) => {
            pages.push({
              layout: "comparison_table",
              title: (sec.title || meta.title) + (chunks.length > 1 ? ` (${ci + 1}/${chunks.length})` : ""),
              subtitle: sec.subtitle || "",
              source_ref: sec.source_ref || "",
              low_priority: Boolean(sec.low_priority),
              headers: sec.headers || [],
              rows: ch,
              footer: ci === chunks.length - 1 ? sec.footer : null
            });
          });
        }
        continue;
      }

      if (layout === "pathway_steps") {
        const steps = Array.isArray(sec.steps) ? sec.steps : [];
        const totChars = textLen(sec.prose) + textLen(steps) + textLen(sec.footer);
        if (steps.length <= 5 && totChars <= 1200) {
          pages.push({ ...sec });
        } else {
          const chunks = balancedPartition(steps, 960, 5);
          chunks.forEach((ch, ci) => {
            pages.push({
              layout: "pathway_steps",
              title: (sec.title || meta.title) + (chunks.length > 1 ? ` (${ci + 1}/${chunks.length})` : ""),
              subtitle: sec.subtitle || "",
              source_ref: sec.source_ref || "",
              low_priority: Boolean(sec.low_priority),
              prose: ci === 0 ? (sec.prose || "") : "",
              steps: ch,
              footer: ci === chunks.length - 1 ? sec.footer : null
            });
          });
        }
        continue;
      }

      if (layout === "criteria_checklist") {
        const bullets = Array.isArray(sec.bullets) ? sec.bullets : [];
        const totChars = textLen(sec.criteria_meta) + textLen(bullets) + textLen(sec.trap);
        if (bullets.length <= 6 && totChars <= 1140) {
          pages.push({ ...sec });
        } else {
          const chunks = balancedPartition(bullets, 920, 6);
          chunks.forEach((ch, ci) => {
            pages.push({
              layout: "criteria_checklist",
              title: (sec.title || meta.title) + (chunks.length > 1 ? ` (${ci + 1}/${chunks.length})` : ""),
              subtitle: sec.subtitle || "",
              source_ref: sec.source_ref || "",
              low_priority: Boolean(sec.low_priority),
              criteria_meta: ci === 0 ? (sec.criteria_meta || "") : (sec.criteria_meta ? `${sec.criteria_meta}（續）` : ""),
              bullets: ch,
              trap: ci === chunks.length - 1 ? sec.trap : null
            });
          });
        }
        continue;
      }

      if (layout === "contrast_columns") {
        const cols = Array.isArray(sec.columns) ? sec.columns : [];
        const totChars = textLen(cols) + textLen(sec.footer);
        if (cols.length <= 1 || totChars <= 1450) {
          pages.push({ ...sec });
        } else {
          cols.forEach((c, ci) => {
            pages.push({
              layout: "narrative_figure",
              title: `${sec.title || meta.title}｜${c.title || `面向 ${ci + 1}`}`,
              subtitle: sec.subtitle || "",
              source_ref: sec.source_ref || "",
              low_priority: Boolean(sec.low_priority),
              prose: c.prose || "",
              bullets: c.bullets || [],
              use_grid2: (c.bullets || []).length >= 4 && !c.prose,
              callout: ci === cols.length - 1 ? sec.footer : null
            });
          });
        }
        continue;
      }

      if (layout === "magic_drill") {
        const figs = extractFigs(sec);
        if (figs.length >= 3) {
          pages.push({ ...sec, figures: [], image: "", caption: "" });
          pushFigureGalleryPages(pages, figs, sec.title || "完全考古／魔法題目", sec.year || "", sec.source_ref);
        } else {
          pages.push({ ...sec });
        }
        continue;
      }

      pages.push({ ...sec });
    }
    return pages;
  }

  function renderFiguresStack(sec, lid) {
    if (Array.isArray(sec.figures) && sec.figures.length) {
      const cls = sec.fig_grid ? "fig-grid-2" : "multi-fig-stack";
      return `<div class="${cls}">` +
        sec.figures.map(f => renderFigurePlate(f.image || f.src, f.caption, lid)).join("") +
        `</div>`;
    }
    if (sec.image) {
      return renderFigurePlate(sec.image, sec.caption, lid);
    }
    return "";
  }

  function renderSectionBody(sec, meta) {
    const lid = meta.id;
    const cat = Number(meta.category);
    const layout = sec.layout || "narrative_figure";

    if (layout === "intro_cover") {
      const paragraphs = Array.isArray(sec.paragraphs) ? sec.paragraphs : [];
      const trendKind = cat === 3 ? "is-cat3" : "is-exam";
      const catLabel = meta.cat_label || (cat === 2 ? "LAB｜病理學實驗" : "LECTURE｜正課講義");
      return `
        <div class="intro-banner-meta">
          <span class="intro-meta-pill">${esc(catLabel)}</span>
          <span class="intro-meta-pill">日期順序 #${esc(lid)}</span>
          <span class="intro-meta-pill">今年教師：${esc(meta.teacher)} 老師</span>
          <span class="intro-meta-pill">難度：${starsText(meta.difficulty)}</span>
          <span class="intro-meta-pill">建議考古年份：${esc(meta.recommended_years || "近年")}</span>
          <span class="intro-meta-pill">收錄考古題：${Number(sec.quizCount || 0)} 題</span>
        </div>
        <div class="intro-cols-2">
          <div class="intro-box is-basic">
            <h4>◆ 零基礎單元導讀與核心目標</h4>
            ${paragraphs.map(p => `<p>${formatRichText(p, lid)}</p>`).join("")}
            ${sec.bullets && sec.bullets.length ? renderBullets(sec.bullets, lid) : ""}
          </div>
          <div class="intro-box ${trendKind}">
            <h4>${cat === 3 ? "✓" : "★"} 今年考情風向與應試策略</h4>
            <div>${formatRichText(meta.exam_trend || "請配合右側必讀核心與考古年份循序掌握。", lid)}</div>
          </div>
        </div>`;
    }

    if (layout === "intro_strategy") {
      const routeContent = sec.study_route
        ? `<div>${formatRichText(sec.study_route, lid)}</div>`
        : (sec.topic_outline && sec.topic_outline.length
          ? `<ol class="md-olist">${sec.topic_outline.slice(0, 8).map(t => `<li>${formatRichText(t, lid)}</li>`).join("")}</ol>`
          : "");
      return `
        <div class="intro-cols-2">
          <div class="intro-box is-exam">
            <h4>★ 今年考情與必讀核心（一定要會）</h4>
            <div>${formatRichText(sec.exam_focus || meta.exam_trend || "", lid, null, { hot: true })}</div>
          </div>
          <div class="intro-box is-skip">
            <h4>✓ 老師明示可跳過／僅供參考範圍</h4>
            <div>${formatRichText(sec.skip_scope || "", lid)}</div>
          </div>
        </div>
        ${(routeContent || (sec.extra_bullets && sec.extra_bullets.length)) ? `
          <div class="intro-box is-route">
            <h4>▶ 如何學習本單元（本教學的學習安排）</h4>
            ${routeContent}
            ${sec.extra_bullets && sec.extra_bullets.length ? `<div style="margin-top:8px;">${renderBullets(sec.extra_bullets, lid)}</div>` : ""}
          </div>` : ""}`;
    }

    if (layout === "figure_gallery") {
      const figs = sec.figures || [];
      if (figs.length === 1) {
        return `<div class="figure-gallery-1">${renderFigurePlate(figs[0].image || figs[0].src, figs[0].caption, lid)}</div>`;
      }
      const gCls = figs.length >= 3 ? "figure-gallery-grid" : "figure-gallery-2";
      return `<div class="${gCls}">` +
        figs.map(f => renderFigurePlate(f.image || f.src, f.caption, lid)).join("") +
        `</div>`;
    }

    if (layout === "editorial_lead") {
      const paragraphs = Array.isArray(sec.paragraphs) ? sec.paragraphs : (sec.overview ? [sec.overview] : []);
      const leftHtml = `<div class="lead-prose">` +
        paragraphs.map(p => `<p>${formatRichText(p, lid)}</p>`).join("") +
        (sec.bullets ? renderBullets(sec.bullets, lid) : "") +
        `</div>`;
      const rightBoxes = [];
      if (sec.exam_focus) {
        rightBoxes.push(`<div class="dossier-box is-exam"><h4>今年考情與必讀核心</h4><div>${formatRichText(sec.exam_focus, lid)}</div></div>`);
      }
      if (sec.skip_scope) {
        rightBoxes.push(`<div class="dossier-box is-skip" style="margin-top:12px;"><h4>老師明示可略過／僅供參考範圍</h4><div>${formatRichText(sec.skip_scope, lid)}</div></div>`);
      }
      if (sec.study_route) {
        rightBoxes.push(`<div class="dossier-box" style="margin-top:12px;"><h4>零基礎速成學習動線</h4><div>${formatRichText(sec.study_route, lid)}</div></div>`);
      }
      return `<div class="lead-grid"><div>${leftHtml}</div><div>${rightBoxes.join("")}</div></div>`;
    }

    if (layout === "narrative_figure") {
      const figs = extractFigs(sec);
      const figHtml = renderFiguresStack(sec, lid);
      const hasBullets = Array.isArray(sec.bullets) && sec.bullets.length > 0;
      const proseCls = hasBullets ? "prose-lead" : "";
      const proseBlock = sec.prose ? `<div class="${proseCls}" style="${hasBullets ? "" : "margin:0 0 12px;"}">${formatRichText(sec.prose, lid)}</div>` : "";
      const bulletsBlock = renderBullets(sec.bullets, lid);
      const afterBulletsBlock = Array.isArray(sec.after_bullets) && sec.after_bullets.length ? renderBullets(sec.after_bullets, lid) : "";
      const calloutBlock = renderCallout(sec.callout, lid);
      const proseHtml = proseBlock + bulletsBlock + afterBulletsBlock + calloutBlock;
      if (!figHtml) return proseHtml;
      if (sec.fig_pos === "bottom") {
        const bottomFigs = (sec.fig_grid && figs.length >= 2 && figs.length <= 4)
          ? `<div class="atlas-top-grid figs-${figs.length}" style="margin-top:16px;">${figs.map(f => renderFigurePlate(f.image || f.src, f.caption, lid)).join("")}</div>`
          : `<div style="margin-top:16px;">${figHtml}</div>`;
        return `<div>${proseHtml}${bottomFigs}</div>`;
      }
      if (sec.fig_pos === "left") {
        const topHtml = sec.prose_top ? proseBlock : "";
        const rightHtml = (sec.prose_top ? "" : proseBlock) + bulletsBlock;
        const afterHtml = (afterBulletsBlock || calloutBlock) ? `<div class="split-after-full">${afterBulletsBlock}${calloutBlock}</div>` : "";
        return `${topHtml}<div class="split-asymmetric fig-left"><div>${figHtml}</div><div>${rightHtml}</div></div>${afterHtml}`;
      }
      return `<div class="split-asymmetric"><div>${proseHtml}</div><div>${figHtml}</div></div>`;
    }

    if (layout === "figure_study") {
      const figs = extractFigs(sec);
      const figHtml = renderFiguresStack(sec, lid);
      const badgeHtml = Array.isArray(sec.atlas_tags) && sec.atlas_tags.length
        ? `<div class="atlas-badge-bar">` + sec.atlas_tags.map(t => {
            const cls = /Gross|肉眼/.test(t) ? "atlas-pill is-gross" : (/Micro|顯微|切片|H&E|IHC/.test(t) ? "atlas-pill is-micro" : "atlas-pill");
            return `<span class="${cls}">${esc(t)}</span>`;
          }).join("") + `</div>`
        : "";
      const notesHtml = `<div class="figure-notes-clean">
        ${badgeHtml}
        <h4>${formatRichText(sec.panel_title || "病理影像判讀要點（Gross／Micro／DDx／秒殺線索）", lid, null, { inlineOnly: true })}</h4>
        ${sec.prose ? `<div class="prose-lead">${formatRichText(sec.prose, lid)}</div>` : ""}
        ${renderBullets(sec.bullets, lid)}
        ${renderCallout(sec.callout, lid)}
      </div>`;
      if (!figs.length) return notesHtml;
      if (sec.fig_pos === "top") {
        const n = Math.min(4, figs.length);
        const topGrid = `<div class="atlas-top-grid figs-${n}">` +
          figs.map(f => renderFigurePlate(f.image || f.src, f.caption, lid)).join("") +
          `</div>`;
        return `<div class="atlas-top-wrap">${topGrid}${notesHtml}</div>`;
      }
      if (sec.fig_pos === "bottom") {
        return `<div>${notesHtml}<div style="margin-top:14px;">${figHtml}</div></div>`;
      }
      return `<div class="split-figure-focus"><div>${figHtml}</div><div>${notesHtml}</div></div>`;
    }

    if (layout === "comparison_table") {
      const ths = (sec.headers || []).map(h => `<th>${formatRichText(h, lid, null, { inlineOnly: true })}</th>`).join("");
      const trs = (sec.rows || []).map(r => {
        const firstLow = isLowPriorityText(r[0] || "");
        const cellExplicitLow = r.some(c => /(?:老師表示不考|共筆註記不考|老師明示不考|列入不考|僅供參考)/.test(stripMarkup(c || "")));
        const rowLow = firstLow || (cellExplicitLow && !r.some(c => MUST_KEEP_RE.test(stripMarkup(c || ""))));
        const rowOldExam = !rowLow && r.some(c => /舊老師考點/.test(stripMarkup(c || "")));
        return `<tr${rowLow ? ' class="is-low-priority-row"' : ""}>` +
          r.map(cell => `<td>${formatRichText(cell, lid, null, { oldExam: rowOldExam })}</td>`).join("") +
          `</tr>`;
      }).join("");
      return `<div class="book-table-wrap"><table class="book-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>` +
        renderCallout(sec.footer, lid);
    }

    if (layout === "pathway_steps") {
      const steps = sec.steps || [];
      return (sec.prose ? `<p style="margin:0 0 12px;">${formatRichText(sec.prose, lid)}</p>` : "") +
        `<div class="pathway-list">` + steps.map((st, idx) => `
          <div class="pathway-row">
            <div class="pathway-step-num">${esc(st.step_label || ("步驟 " + (idx + 1)))}</div>
            <div>
              <div class="pathway-step-title">${formatRichText(st.title || "", lid)}</div>
              <div>${formatRichText(st.detail || "", lid)}</div>
            </div>
          </div>`).join("") + `</div>` +
        renderCallout(sec.footer, lid);
    }

    if (layout === "contrast_columns") {
      const cols = (sec.columns || []).slice(0, 2);
      return `<div class="contrast-grid">` + cols.map(c => `
        <div class="contrast-col" style="border-top-color:var(--cat${cat});">
          <h4>${formatRichText(c.title || "", lid)}</h4>
          ${c.prose ? `<p style="margin:0 0 10px;">${formatRichText(c.prose, lid)}</p>` : ""}
          ${renderBullets(c.bullets, lid)}
        </div>`).join("") + `</div>` + renderCallout(sec.footer, lid);
    }

    if (layout === "criteria_checklist") {
      return `<div class="criteria-box">
        ${sec.criteria_meta ? `<div class="criteria-meta">${formatRichText(sec.criteria_meta, lid)}</div>` : ""}
        ${renderBullets(sec.bullets, lid)}
        ${renderCallout(sec.trap, lid)}
      </div>`;
    }

    if (layout === "clinical_takeaways") {
      return `<div class="contrast-grid">
        <div class="contrast-col" style="border-top-color:var(--cat${cat});">
          <h4>考前最後檢核重點</h4>
          ${renderBullets(sec.take_homes || sec.bullets, lid)}
        </div>
        <div>
          ${renderCallout({ kind: "mnemonic", title: sec.mnemonic_title || "高頻記憶錨點與口訣", body: sec.mnemonics || "" }, lid)}
        </div>
      </div>`;
    }

    // Allowed ONLY in Category 3 (完全考古／魔法題目)
    if (layout === "magic_drill" && cat === 3) {
      return `
        <div class="ed-callout exam" style="margin-top:0;margin-bottom:14px;">
          <h4>【${esc(sec.year || "完全考古／高頻必考題")}】</h4>
          <div>${formatRichText(sec.stem || "", lid, null, { hot: true })}</div>
        </div>
        ${renderFiguresStack(sec, lid)}
        <div style="margin-top:10px;">${renderBullets(sec.points || sec.bullets, lid, { hot: true })}</div>
        ${sec.takeaway ? renderCallout({ kind: "answer", title: "正解鎖定與考點提示", body: sec.takeaway }, lid) : ""}
      `;
    }

    return renderBullets(sec.bullets, lid) + renderCallout(sec.callout, lid);
  }

  // HOME PAGE (3 categories: Pharmacology Midterm 1–3)
  function renderHome() {
    document.getElementById("btn-back-home").style.display = "none";
    const cat = window.PATH_MID_CATALOG || [];
    const q = state.homeSearch.trim().toLowerCase();

    const filtered = cat.filter(item => {
      if (!q) return true;
      const lec = (window.PATH_MID_LECTURES || {})[item.id];
      const hay = [
        item.id, item.code, item.title, item.short_title, item.teacher,
        item.exam_trend, item.recommended_years,
        lec ? JSON.stringify(lec.sections) : "",
        lec ? JSON.stringify(lec.quizzes) : ""
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    const categories = [
      { id: 1, title: "LECTURE｜正課講義（依上課日期排列）", desc: "涵蓋細胞傷害、腫瘤、血管、血流血栓休克、心臟、頭頸與肺臟正課講義與圖譜精講（01 → 10）" },
      { id: 2, title: "LAB｜病理學實驗與圖譜跑台（依上課日期排列）", desc: "專攻肉眼標本（Gross）與組織切片（Micro）跑台判讀、病例分析與歷屆實驗圖譜考古（11 → 14）" }
    ];

    const courseIndexGroups = categories.map(c => {
      const groupItems = cat.filter(x => Number(x.category) === c.id);
      if (!groupItems.length) return "";
      const shortCat = c.title.split("（")[0];
      const tilesHtml = groupItems.map(item => {
        const isDone = !!state.mastered[item.id];
        return `
          <button type="button" class="course-index-tile cat-${c.id}${isDone ? " is-done" : ""}" onclick="openLectureFromIndex('${esc(item.id)}')">
            <span class="course-index-line1">${esc(item.id)} ${esc(item.title)}</span>
            <span class="course-index-line2">${esc(item.code)} ${esc(item.teacher)}</span>
          </button>`;
      }).join("");
      return `
        <div class="course-index-group cat-${c.id}">
          <div class="course-index-cat-head cat-${c.id}">
            <span>${esc(shortCat)}</span>
            <span class="course-index-cat-count">${groupItems.length} 堂</span>
          </div>
          <div class="course-index-tiles">${tilesHtml}</div>
        </div>`;
    }).join("");

    let html = `
      <div class="page-nav-backdrop${state.courseIndexOpen ? "" : " hidden"}" id="course-index-backdrop" onclick="closeCourseIndex()"></div>
      <aside class="page-nav-drawer course-index-drawer${state.courseIndexOpen ? " is-open" : ""}" id="course-index-drawer" aria-label="本區段課程索引">
        <div class="page-nav-head">
          <strong>本區段課程索引（共 ${cat.length} 堂）</strong>
          <button type="button" class="page-nav-close" onclick="closeCourseIndex()" title="收回課程索引">✕</button>
        </div>
        <div class="page-nav-list">${courseIndexGroups}</div>
      </aside>
      <div class="home-toolbar">
        <div class="home-search-wrap">
          <input id="home-search-input" type="text" class="editorial-input" placeholder="全站搜尋課名、老師、病灶、切片特徵或基因（如 Necrosis, Atherosclerosis, Virchow, MI, Aschoff, Warthin, ACC, Ameloblastoma, EGFR, Mesothelioma, UIP, Thymoma）⋯⋯" value="${esc(state.homeSearch)}" />
          ${state.homeSearch ? `<button class="tool-btn" type="button" onclick="clearHomeSearch()">清除</button>` : ""}
        </div>
        <div class="home-legend">
          <button type="button" class="tool-btn" onclick="scrollHomeToTop()" title="回到頁面最上方">回頂端</button>
          <button type="button" class="tool-btn ${state.courseIndexOpen ? "is-active" : ""}" id="btn-toggle-course-index" onclick="toggleCourseIndex()" title="展開／收回本區段課程索引">課程索引</button>
          <span class="legend-item" onclick="scrollToCat(1)"><span class="legend-swatch" style="background:var(--cat1)"></span>LECTURE 正課 (10)</span>
          <span class="legend-item" onclick="scrollToCat(2)"><span class="legend-swatch" style="background:var(--cat2)"></span>LAB 實驗 (4)</span>
        </div>
      </div>
    `;

    for (const c of categories) {
      const list = filtered.filter(x => Number(x.category) === c.id);
      html += `
        <section class="cat-section" id="cat-sec-${c.id}">
          <div class="cat-header cat-${c.id}">
            <div>
              <h2>${c.title}</h2>
              <p class="cat-desc">${c.desc}</p>
            </div>
            <div class="cat-count">共 ${list.length} 堂課</div>
          </div>
      `;
      if (!list.length) {
        html += `<div class="muted-note" style="padding:10px 4px;">此類別沒有符合「${esc(state.homeSearch)}」的課程。</div>`;
      } else {
        html += `<div class="lec-grid">`;
        for (const item of list) {
          const isDone = !!state.mastered[item.id];
          const lec = (window.PATH_MID_LECTURES || {})[item.id];
          const qCount = lec && lec.quizzes ? lec.quizzes.length : 0;
          const footCta = qCount > 0 ? `進入圖譜筆記與考古 →` : `進入完整圖譜筆記 →`;
          html += `
            <article class="lec-card cat-${c.id} ${isDone ? "mastered" : ""}" id="lec-card-${esc(item.id)}" onclick="openLecture('${esc(item.id)}')">
              <div>
                <div class="lec-card-top">
                  <span class="order-tag">日期順序 #${esc(item.id)} ｜ ${esc(item.code)}</span>
                  <span class="diff-text">難度 ${starsText(item.difficulty)}</span>
                </div>
                <h3 class="lec-card-title">${esc(item.title)}</h3>
                <div class="lec-card-zh">${esc(item.short_title || "")}</div>
                <div class="lec-card-meta">授課教師：${esc(item.teacher)} 老師 ｜ 推薦年份：${esc(item.recommended_years || "近年")}</div>
                <div class="lec-card-trend">${formatRichText(item.exam_trend || "", item.id)}</div>
              </div>
              <div class="lec-card-foot">
                <span class="${isDone ? "done-mark" : "todo-mark"}">${isDone ? "✔ 已標記學會" : "尚未閱讀"}</span>
                <span>${footCta}</span>
              </div>
            </article>
          `;
        }
        html += `</div>`;
      }
      html += `</section>`;
    }

    document.getElementById("app-root").innerHTML = html;
    const hInput = document.getElementById("home-search-input");
    if (hInput) {
      hInput.addEventListener("input", (e) => {
        const pos = e.target.selectionStart;
        state.homeSearch = e.target.value;
        renderHome();
        const ni = document.getElementById("home-search-input");
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
    }
  }

  window.scrollToCat = function (cid) {
    window.closeCourseIndex();
    const el = document.getElementById(`cat-sec-${cid}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  window.scrollHomeToTop = function () {
    window.closeCourseIndex();
    showTopbar();
    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  window.toggleCourseIndex = function () {
    state.courseIndexOpen = !state.courseIndexOpen;
    const drawer = document.getElementById("course-index-drawer");
    const backdrop = document.getElementById("course-index-backdrop");
    const btn = document.getElementById("btn-toggle-course-index");
    if (drawer) drawer.classList.toggle("is-open", state.courseIndexOpen);
    if (backdrop) backdrop.classList.toggle("hidden", !state.courseIndexOpen);
    if (btn) btn.classList.toggle("is-active", state.courseIndexOpen);
  };

  window.closeCourseIndex = function () {
    state.courseIndexOpen = false;
    const drawer = document.getElementById("course-index-drawer");
    const backdrop = document.getElementById("course-index-backdrop");
    const btn = document.getElementById("btn-toggle-course-index");
    if (drawer) drawer.classList.remove("is-open");
    if (backdrop) backdrop.classList.add("hidden");
    if (btn) btn.classList.remove("is-active");
  };

  window.openLectureFromIndex = function (id) {
    window.closeCourseIndex();
    window.openLecture(id);
  };

  window.clearHomeSearch = function () {
    state.homeSearch = "";
    renderHome();
  };

  // DOM TreeWalker Highlighting for In-Page Search (Safe across .abbr-term spans)
  function applyInPageHighlights() {
    const rootId = state.mode === "notes" ? "notes-content" : "quiz-list-root";
    const container = document.getElementById(rootId);
    const counterEl = document.getElementById("inpage-counter");
    const jumpEl = document.getElementById("inpage-jumps");

    if (container) {
      container.querySelectorAll("mark.search-hit").forEach(mk => {
        const txtNode = document.createTextNode(mk.textContent);
        mk.parentNode.replaceChild(txtNode, mk);
      });
      container.normalize();
    }

    state.inPageMatches = [];
    const qRaw = state.inPageQuery.trim();
    if (!qRaw || !container) {
      if (counterEl) counterEl.textContent = qRaw ? "0 / 0 處" : "";
      if (jumpEl) jumpEl.innerHTML = "";
      return;
    }

    const qLower = qRaw.toLowerCase();
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || ["SCRIPT", "STYLE"].includes(p.tagName) || p.classList.contains("search-hit")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    let curNode;
    while ((curNode = walker.nextNode())) {
      if (curNode.nodeValue.toLowerCase().includes(qLower)) {
        textNodes.push(curNode);
      }
    }

    const hitTargets = new Map();
    const marks = [];

    for (const tn of textNodes) {
      const val = tn.nodeValue;
      const lowerVal = val.toLowerCase();
      let idx = 0;
      const frag = document.createDocumentFragment();
      while (idx < val.length) {
        const found = lowerVal.indexOf(qLower, idx);
        if (found === -1) {
          frag.appendChild(document.createTextNode(val.slice(idx)));
          break;
        }
        if (found > idx) {
          frag.appendChild(document.createTextNode(val.slice(idx, found)));
        }
        const mk = document.createElement("mark");
        mk.className = "search-hit";
        mk.textContent = val.slice(found, found + qRaw.length);
        frag.appendChild(mk);
        marks.push(mk);
        idx = found + qRaw.length;
      }
      tn.parentNode.replaceChild(frag, tn);
    }

    marks.forEach((mk) => {
      const host = mk.closest(".note-sheet, .quiz-card");
      if (host && host.id) {
        const label = host.getAttribute("data-jump-label") || host.id;
        if (!hitTargets.has(host.id)) hitTargets.set(host.id, label);
      }
    });

    state.inPageMatches = marks;
    if (state.inPageCurHit >= marks.length) state.inPageCurHit = 0;

    if (counterEl) {
      counterEl.textContent = marks.length ? `第 ${state.inPageCurHit + 1} / ${marks.length} 處` : "查無相符";
    }

    if (jumpEl) {
      if (hitTargets.size) {
        const entries = Array.from(hitTargets.entries());
        jumpEl.innerHTML = `<span class="muted-note">命中位置：</span>` +
          entries.map(([id, lbl]) => `<button type="button" class="jump-link" onclick="jumpToSection('${esc(id)}')">${esc(lbl)}</button>`).join("");
      } else {
        jumpEl.innerHTML = `<span class="muted-note">找不到「${esc(qRaw)}」，請嘗試其他中英文關鍵字${state.mode === "quiz" && !state.showAllExplain ? "（或開啟「展開全部題目詳解」搜尋解析內容）" : ""}。</span>`;
      }
    }

    focusCurrentSearchHit(false);
  }

  function focusCurrentSearchHit(shouldScroll) {
    const marks = state.inPageMatches;
    marks.forEach((m, idx) => m.classList.toggle("is-current", idx === state.inPageCurHit));
    const counterEl = document.getElementById("inpage-counter");
    if (counterEl && marks.length) {
      counterEl.textContent = `第 ${state.inPageCurHit + 1} / ${marks.length} 處`;
    }
    if (shouldScroll && marks.length) {
      marks[state.inPageCurHit].scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  window.stepSearchHit = function (delta) {
    const n = state.inPageMatches.length;
    if (!n) return;
    state.inPageCurHit = (state.inPageCurHit + delta + n) % n;
    focusCurrentSearchHit(true);
  };

  window.jumpToSection = function (elId) {
    const el = document.getElementById(elId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  window.clearInPageSearch = function () {
    state.inPageQuery = "";
    state.inPageFilterQuiz = false;
    state.inPageCurHit = 0;
    renderLecture();
  };

  function getQuizTagClass(yearStr) {
    const y = String(yearStr || "");
    if (y.includes("魔法")) return "is-magic";
    if (y.includes("舊老師")) return "is-old";
    return "";
  }

  function quizMatchesQuery(qObj, qLower) {
    if (!qLower) return true;
    const hay = [
      qObj.year,
      qObj.stem,
      qObj.takeaway,
      ...(qObj.options || []).map(o => `${o.label} ${o.text} ${o.explain}`)
    ].join(" ").toLowerCase();
    return hay.includes(qLower);
  }

  function renderQuizCard(q, qi, lid) {
    const picked = state.quizAnswers[`${lid}_${qi}`];
    const showExp = state.showAllExplain || picked !== undefined;
    const ansLabels = (q.options || []).filter(o => o.correct).map(o => o.label).join("、");
    const isOldQuiz = String(q.year || "").includes("舊老師");

    // Collect attached quiz images (supports q.images array OR single q.image)
    const imgs = [];
    if (Array.isArray(q.images) && q.images.length) {
      q.images.forEach(im => {
        if (im && (im.image || im.src)) imgs.push({ image: im.image || im.src, caption: im.caption || "" });
      });
    } else if (q.image) {
      imgs.push({ image: q.image, caption: q.caption || "" });
    }

    const figsHtml = imgs.length
      ? `<div class="quiz-figures-box">` + imgs.map(im => renderFigurePlate(im.image, im.caption, lid)).join("") + `</div>`
      : "";

    // Options show ONLY label + text + status badge (NO inline explanations inside options)
    const optsHtml = (q.options || []).map((o, oi) => {
      let cls = "";
      let badge = "";
      if (showExp) {
        if (o.correct) {
          cls = "correct";
          badge = `<span class="quiz-opt-status">✓ 正解</span>`;
        } else if (picked === oi) {
          cls = "wrong";
          badge = `<span class="quiz-opt-status">✕ 所選錯誤</span>`;
        }
      }
      return `<div class="quiz-opt ${cls}" onclick="pickOption('${esc(lid)}', ${qi}, ${oi})">
        <div><strong>${esc(o.label)}</strong> ${formatRichText(o.text, lid, null, { oldExam: isOldQuiz })}</div>
        ${badge}
      </div>`;
    }).join("");

    // Dedicated per-question explanation panel BELOW all options
    const explainHtml = showExp ? `
      <div class="quiz-explain-panel">
        <div class="quiz-explain-title">【逐項詳解與考點解析】正解：${esc(ansLabels || "見下述")}</div>
        <ul class="quiz-explain-list">
          ${(q.options || []).map(o => `
            <li class="${o.correct ? "is-ans" : ""}">
              <strong>${esc(o.label)} ${o.correct ? "[正解]" : "[解析]"}</strong>：${formatRichText(o.explain || "（詳見課文整理）", lid, null, { oldExam: isOldQuiz })}
            </li>`).join("")}
        </ul>
        ${q.explain_image ? `<div style="margin-top:10px;">${renderFigurePlate(q.explain_image, q.explain_caption || "解析附圖", lid)}</div>` : ""}
        ${q.takeaway ? `<div class="quiz-takeaway"><strong>考點提要：</strong>${formatRichText(q.takeaway, lid, null, { oldExam: isOldQuiz })}</div>` : ""}
      </div>
    ` : "";

    return `
      <article class="quiz-card" id="quiz-q-${qi + 1}" data-jump-label="Q${qi + 1} (${esc(q.year || "考古")})">
        <div class="quiz-card-head">
          <span class="quiz-year-tag ${getQuizTagClass(q.year)}">第 ${qi + 1} 題 ｜ ${esc(q.year || "歷屆考古")}</span>
          ${imgs.length ? `<span class="muted-note">附考題圖片 ${imgs.length} 張（點擊可放大）</span>` : ""}
        </div>
        <div class="quiz-stem">${formatRichText(q.stem, lid, null, { oldExam: isOldQuiz })}</div>
        ${figsHtml}
        <div class="quiz-options-list">${optsHtml}</div>
        ${explainHtml}
      </article>
    `;
  }

  function renderInPageSearchBar(placeholder, ctx) {
    const isQuiz = state.mode === "quiz";
    const isNotes = state.mode === "notes";
    const navButtons = isQuiz
      ? `<button type="button" class="tool-btn" onclick="scrollToTop()" title="回到頁面最上方">回頂端</button>
         <button type="button" class="tool-btn ${state.quizNavOpen ? "is-active" : ""}" id="btn-toggle-quiz-nav" onclick="toggleQuizNav()" title="展開／收回題號表">題號表</button>`
      : (isNotes
        ? `<button type="button" class="tool-btn" onclick="scrollToTop()" title="回到頁面最上方">回頂端</button>
           <button type="button" class="tool-btn ${state.pageNavOpen ? "is-active" : ""}" id="btn-toggle-page-nav" onclick="togglePageNav()" title="展開／收回本堂頁面表">頁面表</button>`
        : "");
    let quizPanelHtml = "";
    if (isQuiz && ctx && Array.isArray(ctx.quizzes)) {
      const lid = ctx.lid;
      const tiles = ctx.quizzes.map((q, qi) => {
        const picked = state.quizAnswers[`${lid}_${qi}`];
        let statusCls = "is-unanswered";
        if (picked !== undefined && q.options && q.options[picked]) {
          statusCls = q.options[picked].correct ? "is-correct" : "is-wrong";
        }
        return `<button type="button" class="quiz-nav-tile ${statusCls}" onclick="jumpToQuiz(${qi + 1})" title="第 ${qi + 1} 題｜${esc(q.year || "歷屆考古")}">${qi + 1}</button>`;
      }).join("");
      quizPanelHtml = `
        <div class="quiz-nav-panel${state.quizNavOpen ? "" : " hidden"}" id="quiz-nav-panel">
          <div class="quiz-nav-head">
            <span class="quiz-nav-legend">
              <span class="qn-dot is-unanswered"></span>未寫
              <span class="qn-dot is-correct"></span>正確
              <span class="qn-dot is-wrong"></span>錯誤
            </span>
            <button type="button" class="quiz-nav-close" onclick="closeQuizNav()" title="收回題號表">✕</button>
          </div>
          <div class="quiz-nav-grid">${tiles}</div>
        </div>
      `;
    }
    return `
      <div class="inpage-search-bar">
        <div class="inpage-search-row">
          <input id="inpage-search-input" type="text" placeholder="${esc(placeholder)}" value="${esc(state.inPageQuery)}" />
          <span class="search-counter" id="inpage-counter"></span>
          ${navButtons}
          <button type="button" class="tool-btn" onclick="stepSearchHit(-1)" title="上一筆 (Shift+Enter)">↑ 上一筆</button>
          <button type="button" class="tool-btn" onclick="stepSearchHit(1)" title="下一筆 (Enter)">↓ 下一筆</button>
          ${isQuiz ? `
            <label class="search-filter-label" title="只顯示包含搜尋關鍵字的題目">
              <input id="inpage-quiz-filter" type="checkbox" ${state.inPageFilterQuiz ? "checked" : ""} onchange="toggleQuizSearchFilter()" />
              僅顯示符合題目
            </label>` : ""}
          <button type="button" class="tool-btn" id="btn-clear-inpage" style="${state.inPageQuery ? "" : "display:none;"}" onclick="clearInPageSearch()">清除</button>
        </div>
        ${quizPanelHtml}
        <div class="search-jump-strip" id="inpage-jumps"></div>
      </div>
    `;
  }

  // LECTURE WORKSPACE (Notes | Quiz | Glossary) — NO left sidebar TOC
  function renderLecture() {
    document.getElementById("btn-back-home").style.display = "inline-block";
    const lec = (window.PATH_MID_LECTURES || {})[state.lectureId];
    if (!lec) {
      document.getElementById("app-root").innerHTML = `<div class="note-sheet">找不到課程 ${esc(state.lectureId)}</div>`;
      return;
    }

    const meta = lec.meta;
    const lid = meta.id;
    const cat = Number(meta.category);
    const quizzes = lec.quizzes || [];
    const sections = paginateSections(lec.sections || [], meta, quizzes);
    const lecAbbrs = collectLectureAbbrs(lec);
    const isDone = !!state.mastered[lid];
    const totalCount = (window.PATH_MID_CATALOG || []).length || 14;
    const prevId = Number(lid) > 1 ? String(Number(lid) - 1).padStart(2, "0") : null;
    const nextId = Number(lid) < totalCount ? String(Number(lid) + 1).padStart(2, "0") : null;

    let bodyHtml = "";

    if (state.mode === "notes") {
      const sheetsHtml = sections.map((s, i) => {
        const isIntroOrTakeaway = s.layout === "intro_cover" || s.layout === "intro_strategy" || s.layout === "clinical_takeaways";
        const isLowSheet = !isIntroOrTakeaway && (Boolean(s.low_priority) || isLowPriorityText(s.title || ""));
        const skipBadge = isLowSheet ? `<span class="card-badge is-skip" style="margin-left:8px;vertical-align:middle;">僅供參考／今年略過或舊師範圍</span>` : "";
        return `
        <section class="note-sheet cat-${cat}-sheet${isLowSheet ? " is-low-priority-sheet" : ""}" id="sec-${i + 1}" data-jump-label="第 ${i + 1} 頁：${esc(stripMarkup(s.title || ""))}">
          <div class="note-sheet-head">
            <div>
              <h2 class="note-sheet-title">${String(i + 1).padStart(2, "0")}. ${formatRichText(s.title || meta.title, lid, null, { inlineOnly: true })}${skipBadge}</h2>
              ${s.subtitle ? `<div class="note-subtitle">${formatRichText(s.subtitle, lid, null, { inlineOnly: true })}</div>` : ""}
            </div>
            <span class="page-folio">第 ${i + 1} / ${sections.length} 頁${s.source_ref ? ` ｜ ${esc(s.source_ref)}` : ""}</span>
          </div>
          ${renderSectionBody(s, meta)}
        </section>`;
      }).join("");

      const pageNavItems = sections.map((s, i) => {
        const isIntroOrTakeaway = s.layout === "intro_cover" || s.layout === "intro_strategy" || s.layout === "clinical_takeaways";
        const isLowTile = !isIntroOrTakeaway && (Boolean(s.low_priority) || isLowPriorityText(s.title || ""));
        return `
        <button type="button" class="page-nav-tile${isLowTile ? " is-low" : ""}" onclick="jumpToPage(${i + 1})">
          <span class="page-nav-num">${String(i + 1).padStart(2, "0")}</span>
          <span class="page-nav-title">${esc(stripMarkup(s.title || meta.title))}</span>
        </button>`;
      }).join("");

      bodyHtml = renderInPageSearchBar("頁面內搜尋本份筆記關鍵字、頁數主題、臨床徵象、藥物或機轉⋯⋯", { lid, sections }) + `
        <div class="page-nav-backdrop${state.pageNavOpen ? "" : " hidden"}" id="page-nav-backdrop" onclick="closePageNav()"></div>
        <aside class="page-nav-drawer${state.pageNavOpen ? " is-open" : ""}" id="page-nav-drawer" aria-label="本堂講義頁面表">
          <div class="page-nav-head">
            <strong>本堂講義頁面表（共 ${sections.length} 頁）</strong>
            <button type="button" class="page-nav-close" onclick="closePageNav()" title="收回頁面表">✕</button>
          </div>
          <div class="page-nav-list">${pageNavItems}</div>
        </aside>
        <div class="notes-workspace">
          <div id="notes-content">${sheetsHtml}</div>
        </div>
      `;
    } else if (state.mode === "quiz") {
      const qLower = state.inPageQuery.trim().toLowerCase();
      const visibleQuizzes = quizzes
        .map((q, idx) => ({ q, idx }))
        .filter(({ q }) => !state.inPageFilterQuiz || quizMatchesQuery(q, qLower));

      const emptyQuizHtml = quizzes.length === 0
        ? `<div class="note-sheet muted-note">本堂無獨立共筆或歷屆考古題（已依現有投影片完整整理核心重點，可直接閱讀「完整講義筆記」與「本堂縮寫總表」）。</div>`
        : `<div class="note-sheet muted-note">沒有符合「${esc(state.inPageQuery)}」的考古題。</div>`;

      bodyHtml = renderInPageSearchBar("在考古題庫內搜尋年份、題幹關鍵字、選項或詳解內容⋯⋯", { lid, quizzes }) + `
        <div class="quiz-toolbar">
          <div>
            <strong>歷屆考古題完整練習</strong>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="tool-btn ${state.showAllExplain ? "is-active" : ""}" onclick="toggleShowAllExplain()" ${quizzes.length === 0 ? "disabled" : ""}>
              ${state.showAllExplain ? "✔ 已展開全部詳解（考前速背模式）" : "展開全部題目詳解"}
            </button>
            <button type="button" class="tool-btn" onclick="resetQuiz('${esc(lid)}')" ${quizzes.length === 0 ? "disabled" : ""}>清除本堂作答</button>
          </div>
        </div>
        <div id="quiz-list-root">
          ${visibleQuizzes.length
            ? visibleQuizzes.map(({ q, idx }) => renderQuizCard(q, idx, lid)).join("")
            : emptyQuizHtml}
        </div>
      `;
    } else if (state.mode === "glossary") {
      const gq = state.glossarySearch.trim().toLowerCase();
      const filteredAbbr = lecAbbrs.filter(a => !gq || `${a.tok} ${a.en} ${a.zh}`.toLowerCase().includes(gq));
      bodyHtml = `
        <section class="note-sheet">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;">
            <div>
              <h2 class="note-sheet-title" style="margin:0;">本堂英文縮寫原文與繁體中文對照表</h2>
              <div class="muted-note">本堂共收錄 ${lecAbbrs.length} 個醫學縮寫（依本堂語境自動確認消歧義）</div>
            </div>
            <input id="lec-glossary-search" type="text" class="editorial-input" style="max-width:340px;" placeholder="篩選本堂縮寫、英文原文或中文⋯⋯" value="${esc(state.glossarySearch)}" />
          </div>
          <div class="book-table-wrap">
            <table class="book-table">
              <thead><tr><th style="width:160px;">縮寫</th><th style="width:42%;">英文原文（Full Name）</th><th>繁體中文解釋與重點</th></tr></thead>
              <tbody>` + filteredAbbr.map(a => `
                <tr>
                  <td>${esc(a.tok)}${a.isOverride ? '<span class="ctx-tag">本堂專義</span>' : ""}</td>
                  <td>${esc(a.en)}</td>
                  <td>${esc(a.zh)}</td>
                </tr>`).join("") + `
              </tbody>
            </table>
          </div>
        </section>
      `;
    }

    const html = `
      <header class="lec-mast cat-${cat}">
        <div class="lec-mast-row">
          <div>
            <div class="lec-kicker">日期順序 #${esc(lid)} ｜ ${esc(meta.cat_label)} ｜ ${esc(meta.code)}</div>
            <h1>${esc(meta.title)}</h1>
            <div class="lec-mast-sub">今年授課教師：${esc(meta.teacher)} 老師 ｜ 難度：${starsText(meta.difficulty)} ｜ 建議考古年份：${esc(meta.recommended_years || "近年")}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${prevId ? `<button type="button" class="tool-btn" onclick="openLecture('${prevId}')">← 上一堂 (#${prevId})</button>` : ""}
            ${nextId ? `<button type="button" class="tool-btn" onclick="openLecture('${nextId}')">下一堂 (#${nextId}) →</button>` : ""}
          </div>
        </div>
      </header>

      <nav class="mode-bar">
        <div class="tab-group">
          <button type="button" class="mode-tab ${state.mode === "notes" ? "active" : ""}" onclick="setMode('notes')">完整講義筆記 (${sections.length} 頁)</button>
          <button type="button" class="mode-tab ${state.mode === "quiz" ? "active" : ""}" onclick="setMode('quiz')">考古題練習 (${quizzes.length} 題)</button>
          <button type="button" class="mode-tab ${state.mode === "glossary" ? "active" : ""}" onclick="setMode('glossary')">本堂縮寫總表 (${lecAbbrs.length} 個)</button>
        </div>
        <button type="button" class="mode-tab ${isDone ? "master-done" : ""}" onclick="toggleMastered('${esc(lid)}')">
          ${isDone ? "✔ 已標記學會（點擊取消）" : "☐ 標記這堂課已讀完"}
        </button>
      </nav>

      ${bodyHtml}
    `;

    document.getElementById("app-root").innerHTML = html;

    const ipInput = document.getElementById("inpage-search-input");
    if (ipInput) {
      ipInput.addEventListener("input", (e) => {
        const pos = e.target.selectionStart;
        state.inPageQuery = e.target.value;
        state.inPageCurHit = 0;
        const clr = document.getElementById("btn-clear-inpage");
        if (clr) clr.style.display = state.inPageQuery ? "" : "none";
        if (state.mode === "quiz" && state.inPageFilterQuiz) {
          renderLecture();
          const ni = document.getElementById("inpage-search-input");
          if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
        } else {
          applyInPageHighlights();
        }
      });
      ipInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          window.stepSearchHit(e.shiftKey ? -1 : 1);
        }
      });
    }

    const gs = document.getElementById("lec-glossary-search");
    if (gs) {
      gs.addEventListener("input", (e) => {
        const pos = e.target.selectionStart;
        state.glossarySearch = e.target.value;
        renderLecture();
        const ni = document.getElementById("lec-glossary-search");
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
    }

    if (state.inPageQuery && (state.mode === "notes" || state.mode === "quiz")) {
      applyInPageHighlights();
    }
  }

  function updateTopbarVisibility() {
    if (typeof window === "undefined" || typeof document === "undefined" || !document.body || !document.body.classList) return;
    const curY = Math.max(0, window.scrollY || window.pageYOffset || 0);
    const docEl = document.documentElement;
    const scrollH = Math.max(
      docEl ? docEl.scrollHeight : 0,
      document.body ? document.body.scrollHeight : 0
    );
    const viewH = window.innerHeight || (docEl ? docEl.clientHeight : 800);
    const atTop = curY <= 36;
    const atBottom = (curY + viewH) >= (scrollH - 64);
    if (atTop || atBottom) {
      document.body.classList.remove("topbar-is-hidden");
    } else {
      document.body.classList.add("topbar-is-hidden");
    }
  }

  function showTopbar() {
    if (typeof document !== "undefined" && document.body && document.body.classList) {
      document.body.classList.remove("topbar-is-hidden");
    }
  }

  function initSmartTopbar() {
    if (typeof window === "undefined" || typeof window.addEventListener !== "function") return;
    let ticking = false;
    function schedule() {
      if (!ticking) {
        ticking = true;
        const run = () => {
          updateTopbarVisibility();
          ticking = false;
        };
        if (typeof window.requestAnimationFrame === "function") {
          window.requestAnimationFrame(run);
        } else {
          run();
        }
      }
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    updateTopbarVisibility();
  }

  window.openLecture = function (id) {
    if (state.view === "home") {
      state.homeScrollY = Math.max(0, window.scrollY || window.pageYOffset || 0);
      state.lastHomeLectureId = id;
    }
    state.view = "lecture";
    state.lectureId = id;
    state.mode = "notes";
    state.inPageQuery = "";
    state.inPageFilterQuiz = false;
    state.inPageCurHit = 0;
    state.quizNavOpen = false;
    state.pageNavOpen = false;
    state.courseIndexOpen = false;
    state.glossarySearch = "";
    const cat = Number(((window.PATH_MID_LECTURES || {})[id] || { meta: {} }).meta.category);
    state.showAllExplain = false;
    showTopbar();
    renderLecture();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.setMode = function (m) {
    state.mode = m;
    state.inPageCurHit = 0;
    state.quizNavOpen = false;
    state.pageNavOpen = false;
    state.courseIndexOpen = false;
    showTopbar();
    renderLecture();
  };

  window.toggleQuizNav = function () {
    state.quizNavOpen = !state.quizNavOpen;
    const panel = document.getElementById("quiz-nav-panel");
    const btn = document.getElementById("btn-toggle-quiz-nav");
    if (panel) panel.classList.toggle("hidden", !state.quizNavOpen);
    if (btn) btn.classList.toggle("is-active", state.quizNavOpen);
  };

  window.closeQuizNav = function () {
    state.quizNavOpen = false;
    const panel = document.getElementById("quiz-nav-panel");
    const btn = document.getElementById("btn-toggle-quiz-nav");
    if (panel) panel.classList.add("hidden");
    if (btn) btn.classList.remove("is-active");
  };

  window.jumpToQuiz = function (num) {
    window.closeQuizNav();
    let el = document.getElementById(`quiz-q-${num}`);
    if (!el && state.inPageFilterQuiz) {
      state.inPageFilterQuiz = false;
      renderLecture();
      el = document.getElementById(`quiz-q-${num}`);
    }
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  window.scrollToTop = function () {
    window.closeQuizNav();
    window.closePageNav();
    showTopbar();
    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  window.togglePageNav = function () {
    state.pageNavOpen = !state.pageNavOpen;
    const drawer = document.getElementById("page-nav-drawer");
    const backdrop = document.getElementById("page-nav-backdrop");
    const btn = document.getElementById("btn-toggle-page-nav");
    if (drawer) drawer.classList.toggle("is-open", state.pageNavOpen);
    if (backdrop) backdrop.classList.toggle("hidden", !state.pageNavOpen);
    if (btn) btn.classList.toggle("is-active", state.pageNavOpen);
  };

  window.closePageNav = function () {
    state.pageNavOpen = false;
    const drawer = document.getElementById("page-nav-drawer");
    const backdrop = document.getElementById("page-nav-backdrop");
    const btn = document.getElementById("btn-toggle-page-nav");
    if (drawer) drawer.classList.remove("is-open");
    if (backdrop) backdrop.classList.add("hidden");
    if (btn) btn.classList.remove("is-active");
  };

  window.jumpToPage = function (num) {
    window.closePageNav();
    const el = document.getElementById(`sec-${num}`);
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  window.toggleMastered = function (id) {
    state.mastered[id] = !state.mastered[id];
    saveMastered();
    renderLecture();
  };

  window.pickOption = function (lid, qi, oi) {
    state.quizAnswers[`${lid}_${qi}`] = oi;
    renderLecture();
  };

  window.toggleShowAllExplain = function () {
    state.showAllExplain = !state.showAllExplain;
    renderLecture();
  };

  window.toggleQuizSearchFilter = function () {
    state.inPageFilterQuiz = !state.inPageFilterQuiz;
    state.inPageCurHit = 0;
    renderLecture();
  };

  window.resetQuiz = function (lid) {
    Object.keys(state.quizAnswers).forEach(k => {
      if (k.startsWith(lid + "_")) delete state.quizAnswers[k];
    });
    state.showAllExplain = false;
    renderLecture();
  };

  document.getElementById("btn-home").addEventListener("click", () => {
    state.view = "home";
    state.quizNavOpen = false;
    state.pageNavOpen = false;
    state.courseIndexOpen = false;
    showTopbar();
    renderHome();
    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
  document.getElementById("btn-back-home").addEventListener("click", () => {
    const returningId = state.lectureId;
    const savedY = state.homeScrollY;
    const sameLec = returningId && returningId === state.lastHomeLectureId;
    state.view = "home";
    state.quizNavOpen = false;
    state.pageNavOpen = false;
    state.courseIndexOpen = false;
    renderHome();
    const restoreScroll = () => {
      if (sameLec && savedY > 0) {
        if (typeof window.scrollTo === "function") window.scrollTo(0, savedY);
      } else if (returningId) {
        const card = document.getElementById(`lec-card-${returningId}`);
        if (card && typeof card.scrollIntoView === "function") {
          card.scrollIntoView({ behavior: "auto", block: "center" });
        } else if (savedY > 0 && typeof window.scrollTo === "function") {
          window.scrollTo(0, savedY);
        }
      }
      updateTopbarVisibility();
    };
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(restoreScroll);
    } else {
      restoreScroll();
    }
  });
  document.getElementById("btn-toggle-abbr").addEventListener("click", () => {
    state.inlineAbbr = !state.inlineAbbr;
    localStorage.setItem(ABBR_MODE_KEY, state.inlineAbbr ? "1" : "0");
    updateAbbrBtn();
    if (state.view === "lecture") renderLecture();
    else renderHome();
  });
  document.getElementById("btn-open-dict").addEventListener("click", () => window.openDictModal());
  document.getElementById("dict-search-input").addEventListener("input", (e) => {
    state.dictSearch = e.target.value;
    renderDictModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      window.closeLightbox();
      window.closeDictModal();
      window.closeQuizNav();
      window.closePageNav();
      window.closeCourseIndex();
      hidePopover();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f" && state.view === "lecture" && (state.mode === "notes" || state.mode === "quiz")) {
      const inp = document.getElementById("inpage-search-input");
      if (inp) {
        e.preventDefault();
        inp.focus();
        inp.select();
      }
    }
  });

  updateProgressBadge();
  updateAbbrBtn();
  initSmartTopbar();
  renderHome();
})();
