# Funniest Loading Screen Tip for Real Life

[![make.fun · u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/ardanfthllh/loading-screen-tip-real-life/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/ardanfthllh/loading-screen-tip-real-life/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

## The competition

[Funniest Loading Screen Tip for Real Life Wins](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb) ($2) — one loading screen tip, a single sentence of at most 25 words about surviving everyday adult life. A judge compares tips two at a time; the funniest, most on-subject line rises.

## The entry

> Tip: press F to pay respects to your salary, then keep walking - rent day is a boss fight with no save point before it.

Game language doing real-life work: the salary dies on arrival, rent is the boss, and there is no checkpoint to reload from. Second person, fake-helpful, one clean turn.

## How main.ts works

`main.ts` is a small Node 22 program (standard library only, no network). It holds the finished tip as a constant, validates it against the gate — 1 to 160 characters, at most 25 words, single line — and fails hard if it ever falls outside. It then creates the output directory (`/output` by default, never deleting it, since the grader mounts it) and writes the tip to `entry.txt` inside it.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. For local testing:

```sh
OUTPUT_DIR=/tmp/out-tip node main.ts
```

---

Built for [make.fun](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb).
