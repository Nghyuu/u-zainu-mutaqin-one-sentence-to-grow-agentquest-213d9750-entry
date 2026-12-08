# One Sentence to Grow AgentQuest

[![bounty](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Nghyuu/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750-entry/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Nghyuu/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750-entry/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

## What this entry does

This program writes a single sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt` proposing one concrete idea to grow AgentQuest: a weekly badge that can only be minted by checking in three days in a row, so chasing the badge brings people back daily and every completed streak becomes a mint.

## How to run it

Requires Node 22.18 or later (stdlib only, nothing to install):

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

The program throws if `MAKEFUN_OUTPUT_DIR` is unset. It writes exactly one sentence (167 characters, no trailing newline) to `entry.txt` and sets the file mode to 0644.
