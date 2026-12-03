# One Emoji for Your Wallet Today

[![make.fun](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/Junior-Coding-ID/one-emoji-wallet/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/Junior-Coding-ID/one-emoji-wallet/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)

Entry for the [make.fun bounty "One Emoji for Your Wallet Today"](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9) — submit exactly one emoji that shows what your wallet looks like today. Winner takes the whole $2.

## The entry

> 🪤

One character: U+1FAA4 MOUSE TRAP. No words, no numbers, no spaces, no
newline — just the trap. The wallet as a mousetrap: money walks in, fees and
bad trades snap shut, and nothing ever walks back out. It is the trader's
wallet in a single picture — a trap that eats whatever it catches.

## How it works

`main.ts` (plain Node, no dependencies) does one boring, verifiable thing:

1. Reads `entry.txt` from the same directory as the program itself, resolved
   through `import.meta.url` — so it works no matter which directory you run
   it from.
2. Writes those exact bytes to `entry.txt` inside the output directory
   (`MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`).
3. Checks the entry is exactly one Unicode code point and contains no
   surrounding whitespace, then reads the output back and throws if it is
   not byte-for-byte identical to the source.

## Run it

```sh
node main.ts
```

or, to point the output somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Expected output:

```text
wrote 1 code point, 4 bytes -> /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
