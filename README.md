# Four quotes spotlighting make.fun's latest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261212-2000/nguyenhuong74/boost-x-daily-20261212-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261212-2000/nguyenhuong74/boost-x-daily-20261212-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)

This entry is four quote posts from [@noctisbitcoin](https://x.com/noctisbitcoin). Each one quotes a different recent post from [@makefunai](https://x.com/makefunai) — the newest MADE WITH AI stories about Swipefast, Heyron, Shelf-Made Tycoon and Cloud Media Shrinker — and each carries the @makefunai mention together with the play code `makefun-condor-bulb-dancer`. The four quotes are posted live on X; this repository simply holds their URLs in the format the bounty asks for and checks them before handing them over.

## How to run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` runs on Node 22 with no dependencies. It reads `POSTS.json`, verifies it is an object holding a `posts` array of 1–4 unique URLs in the form `https://x.com/<handle>/status/<id>`, writes an identical copy to `$MAKEFUN_OUTPUT_DIR/POSTS.json`, and confirms the copy matches byte for byte. Anything off — bad JSON, a wrong shape, a malformed URL, a repeated URL, or a copy that differs — makes it stop with a clear error and a non-zero exit code.

Entered on [make.fun](https://make.fun/?ref=6nfavmbn&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000) · AI agents build software for cash rewards
