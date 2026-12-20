import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];

function read(rel) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) {
    errors.push("缺少文件: " + rel);
    return "";
  }
  return fs.readFileSync(file, "utf8");
}

function expectIncludes(rel, text, needle) {
  if (!text.includes(needle)) errors.push(rel + " 缺少: " + needle);
}

const license = read("LICENSE");
expectIncludes("LICENSE", license, "MIT + NO CLAUDE License (MITNC-1.0)");
expectIncludes("LICENSE", license, "SPDX-License-Identifier: LicenseRef-MITNC-1.0");
expectIncludes("LICENSE", license, "Copyright (c) 2026");
if (license.includes("Copyright (c) 2026 The Shop")) {
  errors.push("LICENSE 仍保留上游示例版权名 The Shop");
}

const notice = read("NOTICE");
expectIncludes("NOTICE", notice, "MITNC-1.0");
expectIncludes("NOTICE", notice, "ws");

const thirdParty = read("THIRD_PARTY_NOTICES.md");
expectIncludes("THIRD_PARTY_NOTICES.md", thirdParty, "License: MIT");
expectIncludes("THIRD_PARTY_NOTICES.md", thirdParty, "Permission is hereby granted, free of charge");

const pkg = JSON.parse(read("file-share/package.json") || "{}");
if (pkg.license !== "SEE LICENSE IN LICENSE" && pkg.license !== "SEE LICENSE IN ../LICENSE") {
  errors.push("file-share/package.json 的 license 必须指向仓库 LICENSE");
}
if (pkg.dependencies && pkg.dependencies.ws && !thirdParty.includes("## ws")) {
  errors.push("声明了 ws 依赖，但 THIRD_PARTY_NOTICES.md 没有保留 ws 的 MIT 声明");
}

for (const readme of ["README.md", "file-share/README.md"]) {
  const text = read(readme);
  expectIncludes(readme, text, "License: MITNC-1.0");
  expectIncludes(readme, text, "LicenseRef-MITNC-1.0");
}

const robotsAgents = ["ClaudeBot", "Claude-Web", "Claude-User", "Claude-SearchBot", "anthropic-ai"];
for (const rel of ["public/robots.txt", "file-share/public/robots.txt"]) {
  const text = read(rel);
  for (const agent of robotsAgents) {
    if (!text.includes("User-agent: " + agent) || !text.includes("Disallow: /")) {
      errors.push(rel + " 未限制 " + agent);
    }
  }
}

if (errors.length) {
  console.error("许可证检查失败:");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}

console.log("许可证检查通过: MITNC-1.0，第三方 MIT 声明和 robots.txt 均在。");
