/* 网页免费体验的 FAQ 匹配与轻量 Markdown。只读已验收索引，不请求模型。 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.MetaDocsFaq = api;
})(typeof window !== "undefined" ? window : this, function () {
  "use strict";

  var STOP = {
    "什么": 1, "怎么": 1, "如何": 1, "一下": 1, "请问": 1,
    "吗": 1, "呢": 1, "的": 1, "是": 1, "有": 1, "哪些": 1
  };

  function norm(value) {
    return String(value || "").toLowerCase().replace(/\s+/g, "");
  }

  function addTerm(bag, text, weight) {
    var token = norm(text);
    if (token.length < 2 || STOP[token]) return;
    var prev = bag[token];
    if (!prev || weight > prev) bag[token] = weight;
  }

  function scoreItem(item, query) {
    var terms = {};
    (item.keywords || []).forEach(function (term) { addTerm(terms, term, 3); });
    (item.aliasKeys || []).forEach(function (term) { addTerm(terms, term, 5); });
    (item.aliasValues || []).forEach(function (term) { addTerm(terms, term, 3); });
    (item.questionPatterns || []).forEach(function (term) { addTerm(terms, term, 4); });
    addTerm(terms, item.question, 2);

    var score = 0;
    Object.keys(terms).forEach(function (term) {
      var weight = terms[term];
      if (query === term) score += 24 + weight * term.length;
      else if (query.indexOf(term) !== -1) score += weight * Math.max(4, Math.min(term.length, 16));
      else if (term.indexOf(query) !== -1 && query.length >= 2) score += weight;
    });
    return score;
  }

  function match(items, rawQuery) {
    var query = norm(rawQuery);
    if (query.length < 2) return { status: "empty" };
    var ranked = (items || []).map(function (item) {
      return { item: item, score: scoreItem(item, query) };
    }).filter(function (row) { return row.score > 0; });
    ranked.sort(function (a, b) { return b.score - a.score; });
    if (!ranked.length || ranked[0].score < 8) return { status: "miss" };
    var best = ranked[0];
    var second = ranked[1] ? ranked[1].score : 0;
    if (query.length <= 3 && second > 0 && best.score < second * 1.35) {
      return { status: "ambiguous", item: best.item, score: best.score };
    }
    return { status: "hit", item: best.item, score: best.score };
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function inline(value) {
    var text = escapeHtml(value);
    text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, function (_, label, url) {
      return '<a href="' + url + '" target="_blank" rel="noopener">' + label + "</a>";
    });
    text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return text;
  }

  function renderMarkdown(source) {
    var lines = String(source || "").replace(/\r\n/g, "\n").split("\n");
    var html = [];
    var list = null;

    function closeList() {
      if (!list) return;
      html.push(list === "ol" ? "</ol>" : "</ul>");
      list = null;
    }

    lines.forEach(function (line) {
      var trimmed = line.trim();
      if (!trimmed) {
        closeList();
        return;
      }
      var heading = trimmed.match(/^#{1,4}\s+(.*)$/);
      if (heading) {
        closeList();
        html.push("<p><strong>" + inline(heading[1]) + "</strong></p>");
        return;
      }
      var ordered = trimmed.match(/^\d+\.\s+(.*)$/);
      if (ordered) {
        if (list !== "ol") {
          closeList();
          html.push("<ol>");
          list = "ol";
        }
        html.push("<li>" + inline(ordered[1]) + "</li>");
        return;
      }
      var bullet = trimmed.match(/^[-*]\s+(.*)$/);
      if (bullet) {
        if (list !== "ul") {
          closeList();
          html.push("<ul>");
          list = "ul";
        }
        html.push("<li>" + inline(bullet[1]) + "</li>");
        return;
      }
      if (list) {
        html[html.length - 1] = html[html.length - 1].replace(
          /<\/li>$/,
          "<br>" + inline(trimmed) + "</li>"
        );
        return;
      }
      html.push("<p>" + inline(trimmed) + "</p>");
    });
    closeList();
    return html.join("");
  }

  return { match: match, renderMarkdown: renderMarkdown, norm: norm };
});
