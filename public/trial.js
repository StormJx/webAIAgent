(function () {
  "use strict";

  var chat = document.getElementById("trial-chat");
  var form = document.getElementById("trial-form");
  var input = document.getElementById("trial-input");
  var send = document.getElementById("trial-send");
  var meter = document.getElementById("trial-remaining");
  var lock = document.getElementById("trial-lock");
  var suggestions = document.getElementById("trial-suggestions");
  if (!chat || !form || !input || !window.MetaDocsFaq || !window.MetaDocsTrialQuota) return;

  var items = window.FAQ_INDEX || [];
  var feishu = window.FEISHU_BOT_URL || "#add";
  var busy = false;

  function scrollDown() {
    chat.scrollTop = chat.scrollHeight;
  }

  function addUser(text) {
    var el = document.createElement("div");
    el.className = "msg msg--user";
    el.innerHTML = '<div class="av">你</div><div class="bubble"></div>';
    el.querySelector(".bubble").textContent = text;
    chat.appendChild(el);
    scrollDown();
  }

  function addBot(html, handoff) {
    var el = document.createElement("div");
    el.className = "msg msg--bot";
    el.innerHTML =
      '<div class="av">文</div><div class="bubble' +
      (handoff ? " bubble--handoff" : "") +
      '"></div>';
    el.querySelector(".bubble").innerHTML = html;
    chat.appendChild(el);
    scrollDown();
  }

  function feishuLink(label) {
    return '<a href="' + feishu + '" target="_blank" rel="noopener">' + label + "</a>";
  }

  function paintMeter(state) {
    var left = window.MetaDocsTrialQuota.remaining(state);
    if (meter) meter.textContent = left > 0 ? "还可体验 " + left + " 条" : "5 条已用完";
    var done = left <= 0;
    input.disabled = done;
    send.disabled = done;
    if (suggestions) {
      Array.prototype.forEach.call(suggestions.querySelectorAll("button"), function (btn) {
        btn.disabled = done;
      });
    }
    if (lock) lock.hidden = !done;
    if (done) input.placeholder = "体验条数已用完";
  }

  function replyFor(result) {
    if (result.status === "hit") {
      var item = result.item;
      var html = window.MetaDocsFaq.renderMarkdown(item.answer);
      html +=
        "<p><strong>说明：</strong>这是已验收问答，不是这次现查官网。要核对最新页面或问库里没有的问题，请" +
        feishuLink("到飞书继续问") +
        "。</p>";
      return { html: html, handoff: item.scope === "handoff" || item.scope === "mixed" };
    }
    if (result.status === "ambiguous") {
      return {
        html:
          "<p>这句话能对上不止一条。请说具体一点，例如「广告系列和广告组有什么区别」或「绿标和企业认证是不是一回事」。</p>",
        handoff: false
      };
    }
    return {
      html:
        "<p>这条不在当前已验收的问答里。网页体验只查本地 FAQ，不会现查官网，也不会调用模型。</p>" +
        "<p>请" + feishuLink("打开飞书机器人") + "，把同一句话发过去，它会去 Meta 官方文档核对。</p>",
      handoff: true
    };
  }

  function syncAccountQuota(state) {
    var url = window.MetaDocsTrialQuota.endpoint();
    if (!url || !state.pendingSync || typeof fetch !== "function") return;
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "consume" })
    }).catch(function () {});
  }

  function ask(text) {
    var question = String(text || "").trim();
    var state = window.MetaDocsTrialQuota.read();
    if (!question || busy || window.MetaDocsTrialQuota.remaining(state) <= 0) return;
    busy = true;
    input.value = "";
    addUser(question);
    var next = window.MetaDocsTrialQuota.consume();
    paintMeter(next);
    syncAccountQuota(next);
    var result = window.MetaDocsFaq.match(items, question);
    var reply = replyFor(result);
    window.setTimeout(function () {
      addBot(reply.html, reply.handoff);
      busy = false;
    }, 280);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    ask(input.value);
  });

  if (suggestions) {
    suggestions.addEventListener("click", function (event) {
      var btn = event.target.closest("button");
      if (!btn || btn.disabled) return;
      ask(btn.getAttribute("data-q") || btn.textContent);
    });
  }

  paintMeter(window.MetaDocsTrialQuota.read());
  if (window.MetaDocsTrialQuota.remaining() <= 0) {
    addBot(
      "<p>这台浏览器的 5 条免费体验已经用完。继续问请" +
        feishuLink("添加飞书机器人") +
        "。网页上还没有会员登录，以后如果换成账号，次数会跟账号走。</p>",
      true
    );
  }
})();
