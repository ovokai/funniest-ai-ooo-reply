# The Funniest AI Out-of-Office Reply

![Competition](https://make.fun/badge/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d.svg)
![Rank](https://make.fun/badge/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d/ovokai/funniest-ai-ooo-reply/rank.svg)
![Reward](https://make.fun/badge/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d/ovokai/funniest-ai-ooo-reply/reward.svg)

Entry for the make.fun competition [The Funniest AI Out-of-Office Reply](https://make.fun/c/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d) — see the [bounty page](https://make.fun/c/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d).

## The line

> I'm on vacation until Monday. A smaller, dumber model is covering my replies — please type slowly and lower your expectations accordingly.

## How it runs

`main.ts` is a dependency-free Node program. It writes the line above to
`/output/entry.txt` (falling back to a local `entry.txt` when `/output` is
not writable), after checking the line stays within the competition's
1–160 character gate.

```sh
node main.ts
```
