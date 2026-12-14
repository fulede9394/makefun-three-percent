# What Your Phone Battery Really Thinks of You

[![make.fun](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/fulede9394/makefun-three-percent/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/fulede9394/makefun-three-percent/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

One line, 25 words or fewer, from a phone battery down to its last 3%:

> 3%. Fourteen hours of doomscrolling your ex's wedding photos, and I'm the one dying?

## Run

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` validates the line (one line, word and character caps) and writes it to
`${MAKEFUN_OUTPUT_DIR:-/output}/entry.txt`.
