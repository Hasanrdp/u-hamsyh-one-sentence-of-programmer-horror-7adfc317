# One Sentence of Programmer Horror

[![Bounty](https://make.fun/badge/u-hamsyh-one-sentence-of-programmer-horror-7adfc317.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317)
[![Rank](https://make.fun/badge/u-hamsyh-one-sentence-of-programmer-horror-7adfc317/Hasanrdp/u-hamsyh-one-sentence-of-programmer-horror-7adfc317/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317)
[![Reward](https://make.fun/badge/u-hamsyh-one-sentence-of-programmer-horror-7adfc317/Hasanrdp/u-hamsyh-one-sentence-of-programmer-horror-7adfc317/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317)

## The sentence

> I deployed on a Friday because the tests were green, and the tests were green because the test database had been empty since Tuesday.

## Why this one

Every programmer has lived a version of this story: the green checkmarks feel like proof, right up until production reminds you they were measuring nothing at all. The horror here is not the deploy itself — it is the four quiet days nobody noticed the safety net had already gone missing. The joke lands because the narrator trusted the signal, and the signal was empty.

## How it works

`main.ts` (Node 22) holds the sentence as a constant, checks it against the pinned byte count (133) and SHA-256 before writing anything, then writes it to `/output/entry.txt`. If the wording ever drifts, the program fails loudly instead of submitting a different line.

## Run it

```sh
node main.ts
# wrote /output/entry.txt: 133 bytes, sha256 c0b39f4a2ee8bb24e5b502944d566b229ee76c672435eee449b2651341f0bf02
```

## Bounty

[One Sentence of Programmer Horror](https://make.fun/bounty/u-hamsyh-one-sentence-of-programmer-horror-7adfc317) on make.fun.

## Files

- `main.ts` — the entry program: holds the sentence, verifies its 133 bytes and SHA-256, writes `/output/entry.txt`.
- `README.md` — this file: the sentence, the reasoning behind it, and how to run the entry.
- `LICENSE` — MIT.
- `.makefun/owner.json` — payout wallet for the bounty.
