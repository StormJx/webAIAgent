/* 免费体验次数。
 * 现在：每台浏览器 localStorage 计 5 条，不登录。
 * 预留：把 window.TRIAL_ACCOUNT_QUOTA_ENDPOINT 设成账号接口后，
 * 改为向该地址读写次数。约定：
 *   GET  endpoint        -> { used: number, limit: number }
 *   POST endpoint        -> 同上，body 为 { "event": "consume" }
 * 未设置 endpoint 时不会发任何请求。
 */
(function (root) {
  "use strict";

  var LIMIT = 5;
  var STORAGE_KEY = "meta-docs-qa-trial-v1";

  function endpoint() {
    return root.TRIAL_ACCOUNT_QUOTA_ENDPOINT || null;
  }

  function readLocal() {
    var used = 0;
    try {
      used = parseInt(root.localStorage.getItem(STORAGE_KEY) || "0", 10);
    } catch (err) {
      used = 0;
    }
    if (!isFinite(used) || used < 0) used = 0;
    if (used > LIMIT) used = LIMIT;
    return { used: used, limit: LIMIT, source: "browser" };
  }

  function writeLocal(used) {
    try {
      root.localStorage.setItem(STORAGE_KEY, String(used));
    } catch (err) {
      /* 隐私模式写不进时，这次会话仍按内存次数走，刷新会重置。 */
    }
  }

  function memoryFallback(state) {
    root.__trialQuotaMemory = state;
  }

  function read() {
    if (root.__trialQuotaMemory) return root.__trialQuotaMemory;
    return readLocal();
  }

  function consume() {
    var state = read();
    if (state.used >= state.limit) return state;
    var next = { used: state.used + 1, limit: state.limit, source: state.source };
    if (state.source === "browser") writeLocal(next.used);
    memoryFallback(next);
    /* 账号接口留位：设置 endpoint 后由 trial.js 在消费后同步。 */
    next.pendingSync = Boolean(endpoint());
    return next;
  }

  root.MetaDocsTrialQuota = {
    LIMIT: LIMIT,
    STORAGE_KEY: STORAGE_KEY,
    endpoint: endpoint,
    read: read,
    consume: consume,
    remaining: function (state) {
      var current = state || read();
      return Math.max(0, current.limit - current.used);
    }
  };
})(typeof window !== "undefined" ? window : this);
