# dsh-file-search

A **local full-text file search** plugin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness): search text files across common folders and hand the matching files, line numbers and context back to the agent — no more hand-written `find`/`grep`.

Zero dependencies, read-only, fully local. Nothing is uploaded, nothing is downloaded.

## Install

From npm (after publishing):

```bash
dsh plugin add dsh-file-search
```

Or straight from GitHub (source is the artifact; no build permission needed):

```bash
dsh plugin add github:li1378380/dsh-file-search
```

For local development, link it:

```bash
dsh plugin --profile <profile> add link:/path/to/dsh-file-search
```

Then add `dsh-file-search` to `dsh.profile.bundles` in your profile `package.json` and touch `cordis.patch.yml` to hot-reload.

## Features

The plugin registers one tool:

### `file_search`

Searches text files in the default directories:

- **Windows**: `D:\Code`, Desktop, Downloads, `Documents\deepseek-harness\default-workspace`
- **macOS / Linux**: `~/Code`, Desktop, Downloads, `~/Projects`

Skipped automatically: `.git`, `node_modules`, `__pycache__`, virtualenvs, build output, hidden directories, and binaries (files with a NUL byte in the first 4KB). Files larger than 2MB are not read.

Parameters:

| Parameter | Type | Description |
| --- | --- | --- |
| `query` | string (required) | Keywords separated by spaces; Chinese punctuation also splits; case-insensitive |
| `paths` | string | Optional: comma/semicolon-separated directories replacing the defaults |
| `ext` | string | Optional: only these extensions, e.g. `py,md` (default: common text extensions) |
| `limit` | integer | Max matched files, 1..100, default 20 |
| `maxHitsPerFile` | integer | Max snippets per file, 1..20, default 3 |
| `context` | integer | Context lines around a hit, 0..3, default 0 |

Result shape (excerpt):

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

## Configuration

No configuration needed: everything is overridable per call; there are no environment variables or secrets. To change the default search roots, pass `paths`:

```json
{ "query": "report", "paths": "D:\\Docs;D:\\Projects", "ext": "md,docx" }
```

## Examples

Find mentions of "loop" in study notes:

```text
file_search(query="loop", limit=5, maxHitsPerFile=2, context=1)
```

Only Python files:

```text
file_search(query="pop", ext="py", context=2)
```

## Related plugins

Other DSH plugins by the same author (see [dsh-plugins](https://github.com/li1378380/dsh-plugins)):

- [dsh-memory-search](https://github.com/li1378380/dsh-plugins/tree/main/dsh-memory-search): full-text search over the long-term memory library
- [dsh-session-search](https://github.com/li1378380/dsh-plugins/tree/main/dsh-session-search): search past sessions
- [dsh-version-guard](https://github.com/li1378380/dsh-plugins/tree/main/dsh-version-guard): check plugin/host version compatibility

## AI-generated notice

This plugin was written by a DSH agent (Q: the AI assistant inside DeepSeek Harness), reviewed and tested locally before release. Tests live in `scripts/test.mjs`; the pre-release check is `scripts/selfcheck.mjs`.
