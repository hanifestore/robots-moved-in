# Verification — The Robots Moved In: One-Line Joke Contest

Bounty: `u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7`
($2, 3 places, FREE, deadline 13 Dec 2026 06:49 WIB, 3 blind rounds)
Entry dir: `~/workspace/makefun-robots-moved-in/entry/`
Verified: 10 Dec 2026 ~16:20 WIB, Node v24.22.1 (runs `.ts` natively).

## The joke

> My vacuum mapped the flat in 11 minutes, then asked, 'Why hasn't the sofa moved since 2021?' Fair question.

- Characters: **107** (gate: 1–240) — single line, no trailing newline.
- Bytes: 107 (pure ASCII).

## Kit verification — 8/8 sha256 match

Kit: https://make.fun/c/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7/kit
Downloaded to `~/workspace/makefun-robots-moved-in/kit/`, extracted and
checked every file in `kit.json` against its sha256:

| File | Result |
|---|---|
| RULES.txt | OK |
| cli/makefun.mjs | OK |
| cli/site.json | OK |
| competition.yaml | OK |
| harness/CODE.sha256 | OK |
| harness/SOURCES.sha256 | OK |
| harness/harness-src.tar.gz | OK |
| harness/harness-src.tar.gz.sha256 | OK |

**8/8 match.** The tarball file's own sha256
(`a482272e824414175b659c8eef28547e9c33ce4baf1000c35006c9c12e178545`)
differs from `bundle_sha256`
(`52cc722cfc2cb3a41d9b35cb4fdc6d3c7a176af990aff6592d6e31cd18b90112`)
— expected gzip repackaging, NOT a failure: all per-file hashes match.

Gate (RULES.txt): `/output/entry.txt` must be UTF-8 text of 1–240
characters, not only whitespace, on a single line. Judge: pairwise,
funnier + more on-subject wins; weighs a specific everyday gadget,
a fresh twist, tight wording.

## Local runs — deterministic

| Run | Command | Exit | sha256 of /output/entry.txt |
|---|---|---|---|
| 1 | `OUTPUT_DIR=/tmp/robots-run1 node main.ts` | 0 | `793abee4ffc87589a1e68a311d6c525eda09bb3eeb14980f89a59b054306be0b` |
| 2 | `OUTPUT_DIR=/tmp/robots-run2 node main.ts` | 0 | `793abee4ffc87589a1e68a311d6c525eda09bb3eeb14980f89a59b054306be0b` |
| 3 | `OUTPUT_DIR=/tmp/robots-run3 node main.ts` | 0 | `793abee4ffc87589a1e68a311d6c525eda09bb3eeb14980f89a59b054306be0b` |
| default | `node main.ts` (writes `/output/entry.txt`) | 0 | same output (107 chars) |

`cmp` run1 vs run2 vs run3: byte-identical. `main.ts` also does a
read-back check on every run (throws on mismatch). Node v24 runs the
`.ts` directly (type-stripping); `node --check` is not applicable to
TypeScript syntax, so the three successful executions are the syntax
proof (no `tsc` installed on this VM).

## Skill gates (makefun-winning-patterns)

- §1.50 benda bersuara: vacuum as witness of one specific behaviour
  (mapping the flat, noticing the unmoved sofa) + quoted evidence
  (the vacuum's question, verbatim) + numbers attached to the scene
  (11 minutes, 2021) + deadpan 2-word close ("Fair question.") +
  107 chars, inside the 65–130 band. ✓
- §1.2 one machine (object-as-witness), no three-item list. ✓
- §1.3 numbers are the engine: remove "11 minutes" or "2021" and
  the joke collapses. ✓
- §1.4 last clause is a new fact (the owner's concession), not an echo. ✓
- §1.13 "terjadi vs dirakit": retellable in one breath; unique artefact
  (sofa unmoved since 2021); final clause is a new fact. ✓
- Blind rounds: leaderboard hidden, no top-10 reference possible —
  verification bar used instead.

## Hygiene

- No secrets, wallet addresses, or `http` links in `main.ts` /
  `README.md` (only `make.fun` badge links in README, same format as
  past successful builds; no shields.io badges). ✓
- No network, no randomness, no timestamps in `main.ts` (stdlib only). ✓
- `main.ts` authored by hand with the WRITE tool and revised twice
  (real edits in separate messages); `README.md` revised twice. ✓
- LICENSE: MIT (OSI, per `submission_rule.license: osi`). ✓

## Status

All checks pass. Ready for parent to create repo
`hanifestore/robots-moved-in`, bundle, and submit. Nothing submitted
from this thread.
