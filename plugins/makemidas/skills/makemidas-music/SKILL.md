---
name: makemidas-music
description: Generate songs, instrumentals, jingles and background music with the MakeMidas CLI (Suno V6, Lyria 3.5 and other music models), with the user's own lyrics or lyrics the model writes, and save the audio files. Use when the user asks for a song, track, beat, jingle, theme, score or music bed, or to sing lyrics they wrote; also for "写首歌", "生成音乐", "配乐". Not for speech (makemidas-voiceover) or sound effects (makemidas-sound-effects). Spends the user's MakeMidas credits.
license: MIT
metadata:
  cost-boundary: quote-then-confirm
  estimated-credits: "12-15 per track"
---

# Music with MakeMidas

## Cost

Songs and tracks spend credits. Spend nothing before the user agrees to a
price:

1. Plan the job and price it for free with `makemidas estimate music
   "<prompt>" …`, then tell the user the credits.
2. Run it only after they say yes, with `--max-credits` set to that price
   (nothing is charged if it would cost more). A budget the user already
   gave ("up to 50 credits") counts as a yes for runs within it.

## Before you start

1. `makemidas --version`. If missing, use `npx -y @makemidas/cli` in its
   place (Node.js 20+); ask before `npm i -g @makemidas/cli`.
2. `makemidas auth status --json`. Exit code 3 means signed out: run
   `makemidas auth login` (the user approves in the browser), or use
   `MAKEMIDAS_API_KEY` from the user. Never print or store the key.
3. Music needs a plan or credit pack. Each request is one price whatever
   the length: `makemidas models audio --json` lists them.

## Generate

```bash
makemidas music "upbeat indie pop about the first warm day of spring" --json
makemidas music "slow acoustic ballad, soft female vocal" --lyrics "$(cat lyrics.txt)" --title "Porch Light" --json
makemidas music "lo-fi hip hop, dusty piano, vinyl crackle" --instrumental --json
```

- The prompt describes the music: what it is for, genre, tempo,
  instruments, how it unfolds, the voice. When you write it yourself, read
  [references/prompting.md](references/prompting.md) first. Describe the
  sound, never a named artist or song.
- `--lyrics <text>`: words to sing. Without it, models that write lyrics
  write their own.
- `--instrumental`: no vocals (models that offer it).
- `--duration <s>`: track length, only on models that list durations.
- `--model <id>`: from `makemidas models audio --json` (music models);
  leave it out for the default. Some models (Suno) return two or more takes
  of one request, all saved.
- `--title`, `--out <dir>`, `--max-credits <n>` as usual.

Tracks take one to a few minutes; the CLI waits and saves them. Use
`--no-wait` and `makemidas get <id> --wait` to run it in the background.

## Errors

Exit 2: bad input (an option the model doesn't take). 3: signed out. 4: not
enough credits or no plan (nothing charged). 5: the model refused or failed
(refunded): tell the user and suggest a changed prompt or lyrics. 6: network
or server error: it may have started anyway, so look for it with `makemidas
list --json` and fetch it with `makemidas get <id> --wait` before running
the command again. 7: still generating.

A run that failed or disappoints is not permission for another: suggest the
change and its price, and wait for the user's yes.

## Rules

Don't ask a model to imitate a named living artist's voice, or to sing
lyrics the user doesn't have the rights to.
