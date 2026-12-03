# One Sentence, One Unpopular Truth — Entry 2

[![Bounty](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![Rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Nghyuu/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![Reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Nghyuu/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

Entry 2 for the make.fun competition
[One Sentence, One Unpopular Truth](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
(`u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e`).

## The line

> Most meetings exist to prove a decision was made, not to make one.

66 characters, one sentence. A brutally honest truth about work life:
meetings are usually theatre — a ceremony that certifies a decision
someone already made elsewhere, rather than the place the decision
actually gets made. Everybody who has sat through one recognises it
instantly, and nobody says it out loud.

## The program

`main.ts` (Node 22, stdlib only) writes exactly that one sentence —
no trailing newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt`. Before
writing it checks the sentence against the gate itself: 1–200
characters, not only whitespace, exactly one sentence. It resolves
paths relative to its own file location, writes only to
`$MAKEFUN_OUTPUT_DIR` (throwing if unset), creates the output
directory with `mkdirSync` recursive only, and chmods the output
file 0644 before exit.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
