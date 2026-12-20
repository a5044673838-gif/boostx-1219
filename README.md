# boostx-1219

[![boost-x-daily-20261219-2000](https://make.fun/badge/boost-x-daily-20261219-2000.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261219-2000/a5044673838-gif/boostx-1219/rank.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261219-2000/a5044673838-gif/boostx-1219/reward.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)

## What this is

Entry for the make.fun boost-x daily bounty `boost-x-daily-20261219-2000`.
The X account @ibx1112599 published four quote posts amplifying posts from
@makefunai, and liked each original post. Play code:
`makefun-costume-journal-wolf`.

Each quote post adds its own commentary on top of the original @makefunai
post it references, so the four links in `POSTS.json` point at the quote
posts themselves, not at the originals. The table below pairs every quote
post with the original it quotes, which makes it easy to verify both sides
of the entry: open a quote post, confirm it quotes the listed original,
and confirm the original shows a like from @ibx1112599.

The accompanying program, `main.ts`, is deliberately small and offline: it
validates the post list (1-4 unique canonical X status URLs) and copies
`POSTS.json` to the output directory make.fun reads from. Nothing in this
repository needs network access, third-party packages, or credentials of
any kind to run.

## Posts

| # | Quote post | Original post |
|---|------------|---------------|
| 1 | https://x.com/ibx1112599/status/2134564629888254118 | https://x.com/makefunai/status/2134561356611563936 |
| 2 | https://x.com/ibx1112599/status/2134568137182138721 | https://x.com/makefunai/status/2134561673784774671 |
| 3 | https://x.com/ibx1112599/status/2134570748543180934 | https://x.com/makefunai/status/2134494354144416125 |
| 4 | https://x.com/ibx1112599/status/2134573896087265367 | https://x.com/makefunai/status/2134494021510918246 |

## Files

- `POSTS.json` — the four quote post URLs, in the kit starter format.
- `main.ts` — validates `POSTS.json` and copies it to the output directory.
- `LICENSE` — MIT license.
- `.makefun/owner.json` — ownership record for make.fun.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` defaults to `/bot` and `MAKEFUN_OUTPUT_DIR` defaults to
`/output`. The program exits 0 after printing the validated post list and
copying `POSTS.json` to the output directory; it exits 1 if the file is
missing, is not valid JSON, or does not hold 1-4 unique canonical
`https://x.com/<handle>/status/<digits>` URLs.

Requires Node 22 or newer (the program is plain TypeScript with no build
step and no third-party dependencies, so `node main.ts` runs it directly).
A successful local run prints the four validated URLs, the copy source and
destination paths, and leaves an identical `out/POSTS.json` behind, which
can be checked with `diff POSTS.json out/POSTS.json`.
