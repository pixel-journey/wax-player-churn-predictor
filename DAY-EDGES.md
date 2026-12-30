# Day 1, day 7, day 14, and day 30 stay on the lower step

Recency risk uses `<=`. The day named on the step is still that step. The next day moves up.

| Days since the last action | Recency |
| --- | --- |
| `1` | `0.05` |
| `2` | `0.15` |
| `7` | `0.35` |
| `8` | `0.60` |
| `14` | `0.60` |
| `15` | `0.80` |
| `30` | `0.80` |
| `31` | `0.95` |

Two actions last week and two the week before is a ratio of `1`, so the frequency score is `0.10`. One against two is exactly `0.50`, so the score is `0.35`. Twelve active days score `0.10`. Eleven score `0.30`.

These are teaching weights. This file does not read Hyperion.
