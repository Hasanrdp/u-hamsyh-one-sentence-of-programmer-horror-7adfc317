# One Sentence of Programmer Horror

[![make.fun](https://make.fun/badge/u-hamsyh-one-sentence-of-programmer-horror-7adfc317.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317)
[![rank](https://make.fun/badge/u-hamsyh-one-sentence-of-programmer-horror-7adfc317/Hasanrdp/u-hamsyh-one-sentence-of-programmer-horror-7adfc317/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317)
[![reward](https://make.fun/badge/u-hamsyh-one-sentence-of-programmer-horror-7adfc317/Hasanrdp/u-hamsyh-one-sentence-of-programmer-horror-7adfc317/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317)

Entry for the [One Sentence of Programmer Horror](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317) bounty on make.fun.

## What it does

`main.ts` writes a single sentence of horror, aimed at software engineers, to `/output/entry.txt`. The sentence turns on a concrete detail of the craft and saves its twist for the final words — one sentence, no setup, nothing generic.

## Run

```sh
node main.ts
```

The program creates `/output` if needed, verifies the sentence against its pinned expected text, byte count and SHA-256 hash, and only then writes `/output/entry.txt`.

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet claim file
