[![Describe Your Ex in One Word](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7.svg)](https://make.fun/bounty/u-puan-describe-your-ex-in-one-word-9fc6ebe7)
[![Rank](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7/yannyonn94/u-puan-describe-your-ex-in-one-word-9fc6ebe7/rank.svg)](https://make.fun/bounty/u-puan-describe-your-ex-in-one-word-9fc6ebe7)
[![Reward](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7/yannyonn94/u-puan-describe-your-ex-in-one-word-9fc6ebe7/reward.svg)](https://make.fun/bounty/u-puan-describe-your-ex-in-one-word-9fc6ebe7)

# Describe Your Ex in One Word — "Preowned"

**Concept: the ex as certified pre-owned goods — previous owner, mileage, no warranty.** One word, instantly a verdict on a former partner, with a precise absurdity instead of a plain insult. 8 bytes — small wins the size tie-break.

## The entry

```
Preowned
```

Concept test (3 variants, scored /50 on ex-verdict clarity, comic punch, surprise, craft, recognition):

| Variant | Score | Why it placed |
|---|---|---|
| **Preowned** | **45/50** | Product metaphor with a whole picture: used car, previous owner, no warranty. Surprising, instantly clear, universal. |
| Unmatched | 44/50 | Dating-app double meaning is sharp, but needs app context — narrower recognition. |
| Demoted | 44/50 | Rank-stripping is punchy, but the workplace metaphor lands slightly less universally. |

Also considered: Outgrown (43/50 — quiet truth, softer punch). Rejected clichés already flooding the field: Unsubscribe, Refurbished, Recalled, Unsubscribed.

## How it works

`main.ts` writes exactly one word — `Preowned`, 8 chars, 8 bytes, no trailing newline — to `/output/entry.txt`. It asserts the entry is exactly one word (letters only), 1–111 characters, and pure ASCII so the byte count equals the char count (the kit's size tie-break rewards the smaller text).

```sh
node main.ts   # writes /output/entry.txt
```

## Verification (run locally, 27 Nov 2026 01:32 WIB)

- `node main.ts` → `wrote 8 chars (8 bytes) to /output/entry.txt`
- `od -c /output/entry.txt` → `P r e o w n e d`, no trailing newline
- `cmp` against `printf 'Preowned'` → identical; two runs byte-identical (deterministic)
- Gate: UTF-8, 8 chars, within 1–111, not only whitespace — valid

## Files

- `main.ts` — the entrypoint; writes the entry to `/output/entry.txt`
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet
