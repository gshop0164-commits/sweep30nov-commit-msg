# The Monday Morning Commit Message

[![Competition](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/gshop0164-commits/sweep30nov-commit-msg/rank.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/gshop0164-commits/sweep30nov-commit-msg/reward.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

A make.fun entry for **The Monday Morning Commit Message** — one single-sentence
git commit message explaining why production broke on Monday morning.

## The entry

> fix: prod broke Monday because Friday's 'temporary' hotfix spent the weekend becoming load-bearing infrastructure

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to
`/output/entry.txt`. The sealed gate requires 1–200 UTF-8 characters; this
line is 114 characters, one sentence, no headings.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
