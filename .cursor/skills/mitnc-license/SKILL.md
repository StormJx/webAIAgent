---
name: mitnc-license
description: Require MITNC-1.0 before publishing any Cursor project. Use when creating, preparing, releasing, deploying, open-sourcing, or publishing a repository, website, app, or docs site, and whenever license files, LicenseRef-MITNC-1.0, or Anthropic crawler robots.txt rules are involved.
---

# MITNC-1.0

用户以后用 Cursor 开发的项目，只要准备发布，都必须带上 MITNC-1.0。发布包括公开仓库、部署网站、上线应用、发布文档站，以及用户明确说要开源或对外提供。

官方来源：https://github.com/the-shop/mitnc

先阅读官方 README 和 LICENSE，再改项目。MITNC-1.0 是 source-available 许可，不是 OSI 开源许可。GitHub 会把它显示为 Other。

## 何时必须执行

- 新建一个准备发布的项目
- 用户要求发布、部署、开源、上线或对外分享
- 项目已有其他许可证，但用户要求改用 MITNC-1.0
- 发布前检查发现缺少 LICENSE、README 许可证说明、robots.txt 或 CI 检查

项目还只是本地草稿、用户明确说先不发布时，可以先记下这件事，但真正发布前必须补齐。

## 步骤

1. 审计现有 LICENSE、版权声明、代码归属和第三方依赖。
2. 只把权利人有权重重新授权的自有代码改成 MITNC-1.0。
3. 第三方代码、依赖、摘录和上游许可证保持原样，并写入 NOTICE 或 THIRD_PARTY_NOTICES。
4. 如果发现无权重新授权的代码、互相冲突的许可证，或无法确认归属，暂停相关修改并报告。
5. 从官方 LICENSE 复制到仓库根目录，只替换版权行。不要手写一份缩水条款。
6. 更新 README、徽章和包元数据。
   - npm 的 `license` 使用 `SEE LICENSE IN LICENSE`。子目录包可以写 `SEE LICENSE IN ../LICENSE`。
   - 需要 SPDX 表达式时使用 `LicenseRef-MITNC-1.0`，不要只写 `MITNC-1.0`。
7. 自建网站和文档站添加 `robots.txt`，限制 `ClaudeBot`、`Claude-Web`、`Claude-User`、`Claude-SearchBot`、`anthropic-ai`。`robots.txt` 管不到 GitHub 仓库页面本身。
8. 把许可证检查加入 CI。
9. 未经用户确认，不要提交或推送。用户已经要求推送或发布时，先确认许可证文件齐全，再提交。

## 版权行

默认版权名使用 `xiang ji`，除非用户指定了别的名字。把官方文本里的 `Copyright (c) 2026 The Shop` 换成这个名字。不要编造其他姓名。
