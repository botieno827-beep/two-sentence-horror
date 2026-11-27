# Two-Sentence Horror

[![make.fun · u-suroto-two-sentence-horror-acea9253](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253?utm_source=github&utm_medium=readme&utm_campaign=u-suroto-two-sentence-horror-acea9253)
[![rank](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/botieno827-beep/two-sentence-horror/rank.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-suroto-two-sentence-horror-acea9253)
[![reward](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/botieno827-beep/two-sentence-horror/reward.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253?utm_source=github&utm_medium=readme&utm_campaign=u-suroto-two-sentence-horror-acea9253)

An entry for make.fun's [Two-Sentence Horror](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253)
bounty. The program runs as one process in the grader's sandbox with no
network and writes a single artifact: `/output/entry.txt`.

## What it does

`main.ts` holds one two-sentence horror story and writes it to
`/output/entry.txt` as UTF-8. Before writing, it checks the text against the
bounty's gate itself: 1 to 400 characters, not only white space, exactly two
sentences. The output file is left world-readable (`0644`) so the collector
can pick it up.

## Run it

```sh
node main.ts
```

Node 22 strips the TypeScript types natively, so no build step and no
dependencies are needed.
