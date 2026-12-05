#!/usr/bin/env node
"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.join(__dirname, "..");
var matchSrc = fs.readFileSync(path.join(root, "public/faq-match.js"), "utf8");
var indexSrc = fs.readFileSync(path.join(root, "public/faq-index.js"), "utf8");
var sandbox = { window: {}, console: console };
vm.createContext(sandbox);
vm.runInContext(matchSrc, sandbox);
vm.runInContext(indexSrc, sandbox);

var match = sandbox.window.MetaDocsFaq.match;
var render = sandbox.window.MetaDocsFaq.renderMarkdown;
var items = sandbox.window.FAQ_INDEX;
var failed = 0;

function check(name, ok) {
  if (!ok) {
    failed += 1;
    console.error("FAIL", name);
  } else {
    console.log("ok", name);
  }
}

function hit(query) {
  return match(items, query);
}

check("index has verified entries", items.length >= 20);
check("模板", hit("模板都有哪些类型").item.id === "template-categories");
check("绿标", hit("绿标是什么").item.id === "oba-vs-bv");
check("像素", hit("像素怎么创建").item.id === "ads-pixel");
check("BM", hit("BM是什么").item.id === "ads-business-portfolio");
check("付款", hit("广告怎么绑定信用卡").item.id === "ads-payment");
check("广告验证不是绿标", hit("广告里的企业验证和绿标是一回事吗").item.id === "ads-business-verification");
check("退款", hit("你要给我退款").item.id === "refund-handoff");
check("账户拆分", hit("WABA找不到了").item.id === "account-model-split");
check("131064", hit("131064是不是封号").item.id === "template-class-limit");
check("营销接口停用", hit("营销模板以后不能用Cloud API").item.id === "marketing-cloud-api-sunset");
check("未收录", hit("今天天气怎么样").status === "miss");
check("太短", hit("啊").status === "empty");
var html = render("**一句话。**\n\n- [官方](https://example.com/a)\n- 第二点");
check("markdown link", html.indexOf('href="https://example.com/a"') !== -1);
check("markdown escapes", render("<script>").indexOf("<script>") === -1);
var numbered = render("1. 营销\n推活动\n2. 实用\n3. 认证");
check("numbered list stays one list", (numbered.match(/<ol>/g) || []).length === 1);
check("numbered list has 3 items", (numbered.match(/<li>/g) || []).length === 3);

if (failed) {
  console.error(failed + " failed");
  process.exit(1);
}
console.log("all passed", items.length, "faq");
