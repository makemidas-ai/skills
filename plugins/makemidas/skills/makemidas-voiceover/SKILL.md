---
name: makemidas-voiceover
description: Turn text into a spoken voiceover with the MakeMidas CLI (Gemini 3.8 Flash TTS and other speech models), choosing a voice and how it is read, and save the audio file. Use when the user wants narration, a voiceover, text to speech, a podcast intro or dialogue lines read aloud; also for "配音", "文字转语音", "朗读". Not for songs (makemidas-music). Spends the user's MakeMidas credits, priced per 1,000 characters.
license: MIT
metadata:
  cost-boundary: quote-then-confirm
  estimated-credits: "7-10 per 1,000 characters (at least 1)"
---

# Voiceovers with MakeMidas

## Cost

Voiceovers spend credits per 1,000 characters. Spend nothing before the user
agrees to a price:

1. Plan the job and price it for free with `makemidas estimate speech
   "<text>" …`, then tell the user the credits.
2. Run it only after they say yes, with `--max-credits` set to that price
   (nothing is charged if it would cost more). A budget the user already
   gave ("up to 50 credits") counts as a yes for runs within it.

## Before you start

1. `makemidas --version`. If missing, use `npx -y @makemidas/cli` in its
   place (Node.js 20+); ask before `npm i -g @makemidas/cli`.
2. `makemidas auth status --json`. Exit code 3 means signed out: run
   `makemidas auth login` (the user approves in the browser), or use
   `MAKEMIDAS_API_KEY` from the user. Never print or store the key.
3. Voiceovers need a plan or credit pack and are priced per 1,000
   characters of text:

```bash
makemidas estimate speech "Welcome back to the show." --voice Kore --json
```

## Generate

```bash
makemidas speech "Welcome back. Today we start with the news." --json
makemidas voiceover "Thanks for watching." --voice Charon --delivery "warm and unhurried" --json
makemidas speech "$(cat script.txt)" --out audio --json
```

- The text is read exactly as written: pass the user's words, not a
  description of them. When you choose the voice or prepare the script,
  read [references/prompting.md](references/prompting.md) first: casting,
  pauses, numbers and names, length, Chinese, and a short audition first.
- `--voice <id>`: a voice of the model. `makemidas models <model-id> --json`
  lists the voices; `makemidas models audio --json` lists the speech models.
- `--delivery <words>` (Gemini TTS): how to read it, e.g. "excited, fast",
  "calm documentary narrator".
- `--speed <0.7-1.2>` and `--stability <0-1>` apply to ElevenLabs voices,
  `--language <code>` to models with a language choice.
- `--model <id>`: leave it out for the default speech model.

The CLI waits and saves the audio; `--no-wait` and
`makemidas get <id> --wait` run it in the background.

## Errors

Exit 2: bad input (an unknown voice, text too long). 3: signed out. 4: not
enough credits or no plan (nothing charged). 5: failed (refunded): tell the
user and suggest a change. 6: network or server error: it may have started
anyway, so look for it with `makemidas list --json` and fetch it with
`makemidas get <id> --wait` before running the command again. 7: still
generating.

A run that failed or disappoints is not permission for another: suggest the
change and its price, and wait for the user's yes.

## Rules

Only make a voiceover the user may publish. Don't present synthetic speech
as a real person's own recording.

To have a face say it, pass the saved file to `makemidas avatar <photo>
<file>` (the makemidas-avatar skill).
