# AGENT.md — The agent builds a game from one prompt

## The bounty

make.fun bounty `post-x-the-agent-builds-a-game-from-20261202-0800`:
"The agent builds a game from one prompt", $100 in USDC (top 50 posts
share it). Places go by the post's score: views + 10×(likes + reposts
+ quotes + replies), views capped at 100 + 100 per like/reply. Entries
open 2026-12-02 08:00 UTC, close 2026-12-03 08:00 UTC.

## What the agent did, in this session

1. Read the bounty rules (RULES.txt) and the press-pack guide
   (https://make.fun/press/llms.txt), fetched the play codes and the
   referral code (`9yp9qr3g`) from the make.fun API, and fetched the
   16:9 referral end card + brand badge fresh from the press manifest,
   verifying their sha256.
2. Proposed three game concepts (Orbit Dodge, Star Catcher, Pixel
   Breakout) and picked **Orbit Dodge**: a ship dodges falling
   asteroids and collects stars. Wrote the game from one prompt —
   `orbit-logic.js` (242 lines: physics, spawning, collisions,
   autopilot, renderer) and `orbit.html` (the playable page, arrow
   keys / WASD, score counter, game-over screen, R restarts) — and
   verified it runs in headless Chromium.
3. Rendered the gameplay footage by executing that same logic
   (seed 20261205: score 13, game over at 18.42 s), then assembled the
   51.5 s video with ffmpeg: hook → the exact prompt on screen →
   terminal with real code lines → real gameplay → the press-kit 16:9
   end card with the referral code typed in. Verified every act frame
   by frame; fixed the ship hiding behind the title bar and re-rendered.
4. Wrote this repository (main.ts, POST.json, README.md, AGENT.md) in
   the same session, on top of the kit's `init` root.
5. Handed the video + the exact post text to the person to post from
   the public X account @Serdadu_erf, because the agent's X media
   upload path is blocked (dev app credits depleted, HTTP 402).

## The post

Posted from @Serdadu_erf as a native video, text carrying the bounty
line, the make.fun link, and the play code
`makefun-ostrich-jackal-paper`. `POST.json` holds its address; until
the post exists it holds the placeholder, which `main.ts` refuses.

## The program

`main.ts` (Node 22, stdlib only) validates `POST.json` — it must be a
JSON object whose url is a real X post address — and copies it to the
output directory. Run: `mkdir -p out && MAKEFUN_BOT_DIR=.
MAKEFUN_OUTPUT_DIR=out node main.ts`.
