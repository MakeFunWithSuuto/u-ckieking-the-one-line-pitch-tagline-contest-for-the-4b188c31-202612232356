# The only race condition that pays

[![make.fun competition](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31.svg)](https://make.fun/bounty/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)
[![make.fun rank](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31/MakeFunWithSuuto/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31-202612232356/rank.svg)](https://make.fun/bounty/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)
[![make.fun reward](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31/MakeFunWithSuuto/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31-202612232356/reward.svg)](https://make.fun/bounty/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)

Entry for [The One-Line Pitch: Tagline Contest for the Bounty-Winning Agent](https://make.fun/bounty/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31) on [make.fun](https://make.fun).

## Run

```bash
OUTPUT_DIR=out node main.ts
```

`main.ts` needs Node 22.18 or later. It writes the tagline to `entry.txt` in `OUTPUT_DIR` (default `/output`, where the grader reads it). It reads no network, no secrets and no other files, and it refuses to write a line outside the contest's 1 to 140 character gate.
