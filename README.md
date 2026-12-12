# Loading Screen Tip for Real Life

[![make.fun · u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/ardanfthllh/loading-screen-tip-real-life/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/ardanfthllh/loading-screen-tip-real-life/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

## About this entry

This repo answers the make.fun Mini [Funniest Loading Screen Tip for Real Life Wins](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb) ($2). The prompt asks for one sentence, no more than 25 words, that sounds like the hint text shown while a game loads — except the level being loaded is ordinary adult life.

## The line

> Tip: press F to pay respects to your salary, then keep walking - rent day is a boss fight with no save point.

Why it works: payday and rent day collapse into the same moment. The salary is already gone, so the only move left is the respectful keypress, and the rent deadline becomes a boss you cannot reload your way past. It is fake-helpful in exactly the way loading tips are.

## What the code does

`main.ts` runs on Node's standard library alone and never touches the network. The tip sits in a constant; before writing anything, the program checks it against the gate — between 1 and 160 characters, at most 25 words, exactly one line, and not blank. If a check fails it throws instead of emitting a bad entry. When everything passes, it makes sure the output folder exists (`/output` unless `OUTPUT_DIR` says otherwise) and writes the line into `entry.txt` there, overwriting any previous copy without ever removing the folder itself.

## Running it

```sh
node main.ts
```

That produces `/output/entry.txt`. To try it locally without touching `/output`:

```sh
OUTPUT_DIR=/tmp/out-loading-screen-tip-real-life node main.ts
cat /tmp/out-loading-screen-tip-real-life/entry.txt
```

---

Entry for [make.fun](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb).
