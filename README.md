# Two-Sentence Horror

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
