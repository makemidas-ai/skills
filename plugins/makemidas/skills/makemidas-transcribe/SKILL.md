---
name: makemidas-transcribe
description: Transcribe audio or video to text with timestamps and speakers using the MakeMidas CLI (Whisper, Whisper Turbo and Nemotron), from a local file or a link, and save it as TXT, SRT, VTT or JSON. Use when the user wants a transcript, subtitles or captions file, meeting or interview notes from a recording, or the text of a podcast or video; also for "转写", "语音转文字", "字幕". Spends the user's MakeMidas credits, priced by the recording's length.
license: MIT
metadata:
  cost-boundary: quote-then-confirm
  estimated-credits: "6-50 per hour of audio"
---

# Transcripts with MakeMidas

## Cost

Transcripts spend credits by the recording's length. Spend nothing before
the user agrees to a price:

1. Plan the job and price it for free with `makemidas estimate transcribe
   <file>`, then tell the user the credits.
2. Run it only after they say yes, with `--max-credits` set to that price
   (nothing is charged if it would cost more). A budget the user already
   gave ("up to 50 credits") counts as a yes for runs within it.

## Before you start

1. `makemidas --version`. If missing, use `npx -y @makemidas/cli` in its
   place (Node.js 20+); ask before `npm i -g @makemidas/cli`.
2. `makemidas auth status --json`. Exit code 3 means signed out: run
   `makemidas auth login` (the user approves in the browser), or use
   `MAKEMIDAS_API_KEY` from the user. Never print or store the key.
3. Transcription is priced by the length of the recording:

```bash
makemidas estimate transcribe interview.m4a --json
```

## Transcribe

```bash
makemidas transcribe interview.m4a --json                  # saves a .txt
makemidas transcribe talk.mp4 --format srt --out subs --json
makemidas transcribe https://example.com/episode.mp3 -o -  # print the text
makemidas transcribe meeting.wav -m nvidia/nemotron-3.5-transcribe --json
```

- Input: a local file (MP3, WAV, M4A, AAC, FLAC, OGG, Opus, WEBM, MP4 or
  MOV, up to 100 MB and 60 minutes), a link the server downloads, or a
  `fileId` an earlier upload printed in `--json`.
- `--format txt|srt|vtt|json` (default `txt`); `-o -` prints the
  transcript on stdout; `--title` names it. The JSON holds `text`,
  `segments` (`start`, `end`, `speaker`, `text`) and `words` (`word`,
  `start`, `end`, `speaker`), from every model: every word's time, for
  word-by-word captions or a cut on a word (`makemidas captions` and
  `makemidas cut`, the makemidas-captions-and-cuts skill).
- `-m, --model`: the default is `openai/whisper-large-v2`, strongest on
  names and non-English audio; `nvidia/nemotron-3.5-transcribe` is faster
  and cheaper; `openai/whisper-large-v3-turbo` is the cheapest, but takes
  only MP3, M4A, WAV, FLAC or OGG up to 25 MB and does not label speakers.
  All time every word.
  `makemidas models transcription --json` lists them with prices.

Uploaded files are deleted after 7 days. The CLI waits for the transcript;
`--no-wait` and `makemidas get <id> --wait` run it in the background.

## Errors

Exit 2: bad input (an unsupported or too long file). 3: signed out. 4: not
enough credits (nothing charged). 5: failed (refunded): tell the user. 6:
network or server error: it may have started anyway, so look for it with
`makemidas list --json` and fetch it with `makemidas get <id> --wait` before
running the command again. 7: still running.

## Rules

Only transcribe recordings the user has the right to process, and treat
transcripts of other people's conversations as private.
