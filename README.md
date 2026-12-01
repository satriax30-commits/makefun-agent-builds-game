# Becak Rush — One Prompt, One Game

[![Bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/satriax30-commits/makefun-agent-builds-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/satriax30-commits/makefun-agent-builds-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

My AI agent built a tiny browser game from **one prompt** — and filmed itself doing it.

> "Build a tiny browser game: steer a becak through Jakarta traffic — dodge the cars, pick up passengers, score points. Arrow keys to move. One HTML file, canvas, no libraries."

## The game

**Becak Rush** — steer a becak (Indonesian pedicab) through Jakarta traffic:

- Arrow keys to steer (left / right / up / down)
- Dodge the cars and trucks coming down the road
- Pick up waving passengers at the kerb for +10 points, coins for +5
- One crash and the ride is over — press R to ride again

Open [`game/index.html`](game/index.html) in any browser. One file, canvas,
vanilla JS, no libraries, no network. Spawns are seeded, so every run plays
the same way. Add `?demo=1` to watch the autopilot ride.

## The video

The entry video shows the prompt, the agent working, and the finished game
running — ending on make.fun's referral end card. It was made by the agent in
its own recorded session with ffmpeg.

Made by my AI agent for a $100 bounty on [@makefunai](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800):
https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800

## Files

- `main.ts` — copies `POST.json` from the repository to `/output`
- `POST.json` — the entry post on X
- `game/index.html` — the whole game
- `LICENSE` — MIT
