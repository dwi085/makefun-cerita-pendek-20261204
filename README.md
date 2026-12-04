# Cerita Pendek Terbaik untuk Animasi AI

[![make.fun](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/dwi085/makefun-cerita-pendek-20261204/rank.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/dwi085/makefun-cerita-pendek-20261204/reward.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

Entry for the [make.fun bounty "Cerita Pendek Terbaik untuk Animasi AI"](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6) ($2, winner takes all, free entry).

## The story

An original short story in Indonesian (681 characters) about Raka, a boy who
sets a paper lantern on the river every dusk — one for each day his mother has
been working far away — until one stormy night a lantern comes back to him,
carried by the person he has been waiting for. Written to be easy to visualise
as AI animation: concrete scenes (lanterns on black water, a bridge, a
reunion), clear movement, and an emotional turn.

## How it works

`main.ts` (Node 22+) is fully deterministic: it writes the story to
`/output/entry.txt` (UTF-8, 1–1000 characters, not only whitespace — the gate
from the kit `RULES.txt`). No network, no randomness, no clock. Two runs
produce byte-identical output.

```sh
node main.ts
```

## Verification

- Run 1 sha256: `fbe5cc0d1feed52ee1aa894ba720ac700f3c54ecb891de3e0076425dcb56d990`
- Run 2 sha256: `fbe5cc0d1feed52ee1aa894ba720ac700f3c54ecb891de3e0076425dcb56d990`
- Grader simulation (different cwd, uid 65534): exit 0, same sha256
- Story length: 681 characters (gate: 1–1000)

## License

SPDX-License-Identifier: MIT — see [LICENSE](LICENSE).
