# JSONL object filter in Node 22

[![make.fun · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/yuyun8p/jsonlfilter-28dec-entry/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/yuyun8p/jsonlfilter-28dec-entry/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

Reads the one file in `/input` and writes to the matching file in
`/output` only the lines that parse, per RFC 8259, as a single JSON
value whose top level is an object. Passing lines are copied byte for
byte (surrounding spaces, tabs and CR included) followed by one LF;
arrays, scalars, malformed JSON and blank lines are dropped. A cheap
first/last character check skips most non-objects before `JSON.parse`
enforces the full grammar.

Locally it also takes a path argument and writes to standard output:

```sh
node main.ts data.jsonl
```

Node 22, standard library only, no network.
