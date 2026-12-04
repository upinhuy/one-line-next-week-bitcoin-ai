# One Line on Next Week: Bitcoin and AI Agents

[![make.fun bounty](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![make.fun rank](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/upinhuy/one-line-next-week-bitcoin-ai/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![make.fun reward](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/upinhuy/one-line-next-week-bitcoin-ai/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)

Entry for the [make.fun bounty "One Line on Next Week: Bitcoin and AI Agents"](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e) ($2, 8 paid places). A judge model reads entries two at a time and picks the funnier or bolder line.

## The entry

> Next week Bitcoin crashes to $40,000, and the AI agents that bought the top launch a podcast called 'Why This Is Actually Bullish'.

One sentence, 131 characters. It predicts exactly what Bitcoin and AI agents will do next week: a specific, surprising crash to $40,000, and the agents that bought the top coping with it by launching a podcast called "Why This Is Actually Bullish" — a deadpan twist on the crypto habit of spinning every crash as bullish. Bold, funny, punchy, and clear on the first read.

## How it works

`main.ts` is a deterministic Node 22 program. It writes the entry line to `/output/entry.txt` (creating `/output` if needed), then validates it before exiting:

- 1–140 UTF-8 characters (the entry is 131)
- exactly one sentence, a single line, not only whitespace
- the file on disk is read back and checked byte-for-byte against the validated entry

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (the grader runs Node 22.23.4). On Node 22.6–22.17, run `node --experimental-strip-types main.ts`.

## Referral

Join make.fun with my referral link: https://make.fun/r/hv9zk8y5 (code `hv9zk8y5`).

## License

MIT — see [LICENSE](LICENSE).
