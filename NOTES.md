# Notes — boost-x-daily-20261207-2000

## Competition facts (from make.fun API + kit, 8 Dec 2026)

- Slug: `boost-x-daily-20261207-2000` — "Boost make.fun's newest posts on X"
- Entry fee: free ($0.00). Harness: program/v1. Reward: $100 total, top 50
  (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1).
- Opened: 2026-12-07T20:00:00Z (04:00 WITA 8 Dec 2026). Entries close:
  2026-12-08T20:00:00Z (04:00 WITA 9 Dec 2026). Result due 2026-12-22.
- Pool floor post: https://x.com/makefunai/status/2129538928789303646 —
  pool is @makefunai posts at/above that id; any @makefunai post made while
  the bounty is open also joins the pool.
- Play code: `makefun-baker-guppy-blizzard`. Posting account: @fragment_store.
- Score: 2 points per repost and per quote, 1 per like, summed over max
  4 posts. Views break exact ties only. Replies score 0.
- Repo: https://github.com/Van7art/boost-x-daily-20261207-2000-entry
  (to be created by the parent agent via browser AFTER this build, since
  this session opened after the 20:00Z opening; repo must be created at or
  after the opening).

## What was built (this session, all files written here by the agent)

- `main.ts` — Node 22, stdlib only, no network: reads POSTS.json from
  MAKEFUN_BOT_DIR (default `.`), validates strictly (JSON object, posts
  array, max 4, each a https://x.com/<handle>/status/<digits> URL —
  twitter.com, www./mobile. prefixes and /i/web/status/ also accepted,
  query/fragment ignored), writes the exact same bytes to POSTS.json
  under MAKEFUN_OUTPUT_DIR (default /output), creating the dir if needed.
  Deterministic, no timestamps/randomness. Exits non-zero on missing or
  invalid POSTS.json. Written fresh in this session (URL-parsing
  validation), not copied from the kit starter or the previous entry.
- `POSTS.json` — placeholder only: `{"posts":[]}`. No post URLs invented.
- `README.md` — kit readme template: bare first badge
  `https://make.fun/badge/boost-x-daily-20261207-2000.svg`, rank/reward
  badges with /Van7art/boost-x-daily-20261207-2000-entry/ segments, entry
  description, run instructions, referral footer (ref `4e96xqxt`).
  No `{owner}`/`{repo}`/`{referral_code}` placeholders anywhere.
- `LICENSE` — MIT, SPDX-License-Identifier: MIT (kit starter text).
- `DRAFTS.md` — 3 variants (A, B, C) of 4 quote posts each; variant A
  picked (see DRAFTS.md for why). All 12 drafts verified ≤280 chars
  (130–171), each carrying @makefunai + play code, distinct word-sets
  within the file and vs the previous session's (20261202) drafts.

## Test results

- Node v24.22.1. Placeholder run: exit 0, output `{"posts":[]}`.
- Two sample-format URLs (x.com + twitter.com /i/web/status forms):
  exit 0, output byte-identical (sha256 match).
- Negative test with 5 URLs: exits 1 as required.
- Placeholder `{"posts":[]}` restored afterwards; `out/` removed.

## Next steps

1. Parent creates the repo via browser, pushes these 6 files.
2. Ovan posts 4 quotes from @fragment_store (variant A in DRAFTS.md),
   each quoting a DIFFERENT newest @makefunai pool post (floor post
   2129538928789303646 onward), likes each @makefunai post he quotes,
   before 04:00 WITA 9 Dec — and sends the 4 post links.
3. Fill POSTS.json with the 4 real links, push, kit check, bundle
   transcripts, submit. Do NOT submit with the placeholder.

## Run record

- Prompt: this brief (build the boost-x-daily-20261207-2000 entry:
  main.ts, POSTS.json placeholder, DRAFTS.md with 3 variants, README.md,
  LICENSE, NOTES.md; test locally; do not submit, do not touch GitHub).
- MCP: none.
- Provider/model: Muse Spark.
- Effort: single build session, files written directly in this session.
