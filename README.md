# dsh-file-search

给 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 用的**本地文件全文搜索**插件：在常用目录里搜文本文件内容，把命中文件、行号和上下文交还给 agent，省去每次手写 `find`/`grep`。

零依赖、只读、纯本地——不上传任何文件，不联网。

## 安装

从 npm 安装（发布后）：

```bash
dsh plugin add dsh-file-search
```

或者直接从 GitHub 安装（源码即产物，无需构建授权）：

```bash
dsh plugin add github:li1378380/dsh-file-search
```

本地开发时用 link 挂载：

```bash
dsh plugin --profile <profile> add link:/path/to/dsh-file-search
```

装好后把 `dsh-file-search` 加进 profile `package.json` 的 `dsh.profile.bundles`，改一下 `cordis.patch.yml` 触发热加载即可。

## 功能

插件注册一个工具：

### `file_search`

在默认目录里全文搜索文本文件：

- **Windows**：`D:\Code`、桌面、下载、`Documents\deepseek-harness\default-workspace`
- **macOS / Linux**：`~/Code`、桌面、下载、`~/Projects`

自动跳过：`.git`、`node_modules`、`__pycache__`、虚拟环境、构建产物、隐藏目录，以及二进制文件（前 4KB 含 NUL 字节的跳过）。单文件超过 2MB 不读。

参数：

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `query` | string（必填） | 关键词，空格分隔；中文标点也能当分隔符；不区分大小写 |
| `paths` | string | 可选，逗号/分号分隔的目录列表，替换默认目录 |
| `ext` | string | 可选，只搜这些扩展名，如 `py,md`（默认常见文本类型） |
| `limit` | integer | 返回文件数上限，1..100，默认 20 |
| `maxHitsPerFile` | integer | 每个文件最多几段命中，1..20，默认 3 |
| `context` | integer | 命中行前后带几行，0..3，默认 0 |

返回结构（节选）：

```json
{
  "ok": true,
  "query": "for",
  "scannedFiles": 124,
  "matchedFiles": 66,
  "truncated": true,
  "elapsedMs": 1612,
  "results": [
    {
      "path": "D:\\Code\\hello.py",
      "hits": [
        {
          "line": 3,
          "snippet": "→    3 | for i in range(3):"
        }
      ]
    }
  ]
}
```

## 配置

不需要额外配置：所有行为通过调用参数覆盖，没有环境变量或密钥。想换默认搜索目录，直接传 `paths`：

```json
{ "query": "报告", "paths": "D:\\Docs;D:\\Projects", "ext": "md,docx" }
```

## 示例

找学习笔记里提到「循环」的地方：

```text
file_search(query="循环", limit=5, maxHitsPerFile=2, context=1)
```

只搜 Python 文件：

```text
file_search(query="pop", ext="py", context=2)
```

## 相关插件

同一作者的其他 DSH 插件（自用合集，见 [dsh-plugins](https://github.com/li1378380/dsh-plugins)）：

- [dsh-memory-search](https://github.com/li1378380/dsh-plugins/tree/main/dsh-memory-search)：长期记忆库全文搜索
- [dsh-session-search](https://github.com/li1378380/dsh-plugins/tree/main/dsh-session-search)：历史会话搜索
- [dsh-version-guard](https://github.com/li1378380/dsh-plugins/tree/main/dsh-version-guard)：检查插件与宿主版本兼容

## AI 生成声明

本插件由 DSH agent（DeepSeek Harness 内的 AI 助手）编写，经人工审阅与本地测试后发布；测试用例见 `scripts/test.mjs`，发布前自检见 `scripts/selfcheck.mjs`。
