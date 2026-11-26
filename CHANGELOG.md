# Changelog

## 0.1.0 - 2026-11-26

- 首个版本：`file_search` 本地文件全文搜索。
- 默认搜索 Code 目录、桌面、下载、DSH 工作区（Windows 用 `D:\Code`，其他平台用 `~/Code`）。
- 自动跳过 `.git`、`node_modules`、`__pycache__`、虚拟环境、构建产物、隐藏目录与二进制文件。
- 支持中文关键词、`ext` 扩展名过滤、命中上下文行、每个文件多段命中。
- 测试：`node scripts/test.mjs`（9 项全过）；自检：`node scripts/selfcheck.mjs`。
