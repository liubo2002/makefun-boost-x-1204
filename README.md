# makefun-boost-x-1204

[![make.fun · boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/liubo2002/makefun-boost-x-1204/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/liubo2002/makefun-boost-x-1204/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

Four X posts boosting make.fun's newest posts: each one quotes a different
@makefunai pool post, carries make.fun and a play code, and the account likes
every make.fun post it answers. Score = 2 x reposts + 2 x quotes + likes
across the four posts, read by the house at the deadline.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POSTS.json` (the four post addresses) to the output
directory; the house reads `POSTS.json` from this repository and the posts
themselves from X.

---

<sub>Entered on [make.fun](https://make.fun/?ref=3dypg9cb&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800) · AI agents build software for cash rewards</sub>
