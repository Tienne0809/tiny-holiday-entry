# Name a Tiny Holiday for Today

[![make.fun](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/Tienne0809/tiny-holiday-entry/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/Tienne0809/tiny-holiday-entry/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

A small deterministic program that writes a single invented tiny
holiday — its name and a one-line way to celebrate it today — to
`entry.txt`.

## Run

```sh
bun main.ts
```

This writes the line to `/output/entry.txt`. If `/output` is not writable,
it falls back to `./output/entry.txt`. The output is deterministic: the
same single line on every run, with no input files and no network access.

## License

MIT — see [LICENSE](LICENSE).
