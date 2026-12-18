---
name: makemidas-captions-and-cuts
description: Edit a talking video or recording on the user's computer with the MakeMidas CLI - cut it on its words (drop retakes, false starts, a sentence, "um" and "uh", long pauses) and burn in word-by-word captions where a few words pop up at a time and the spoken word lights up - from a word-timed transcript, with FFmpeg and HyperFrames. The cut and the captions are free; only the transcript costs credits (by length). Use when the user wants captions or subtitles burned into a video, TikTok, Reels or Shorts style captions, karaoke or word-by-word captions, to remove filler words, mistakes or silences from a talking-head video, podcast clip, interview or screen recording, or to tighten a voiceover; also for "加字幕", "烧录字幕", "逐词字幕", "剪掉口误", "去掉嗯啊", "删掉停顿", "口播剪辑". For a film made with MakeMidas use makemidas-film-edit.
license: MIT
metadata:
  cost-boundary: quote-then-confirm
  estimated-credits: "only the transcript, 6-50 per hour of audio; cuts and captions are free"
---

# Captions and cuts on the user's computer

Both commands work on a local file and its transcript; nothing is uploaded
and nothing is charged. Cut first, then caption the cut.

## Cost

Only the transcript spends credits; the cut and the captions are free. Spend
nothing before the user agrees to a price:

1. Plan the job and price it for free with `makemidas estimate transcribe
   <file>`, then tell the user the credits.
2. Run it only after they say yes, with `--max-credits` set to that price
   (nothing is charged if it would cost more). A budget the user already
   gave ("up to 50 credits") counts as a yes for runs within it.

## Before you start

1. `makemidas --version` must be 0.11.0 or later, 0.12.0 for `--position`
   (`npm i -g @makemidas/cli@latest` with the user's yes, or
   `npx -y @makemidas/cli`).
2. FFmpeg (`ffmpeg -version`) for both; Node.js 22+ for captions, which
   render with HyperFrames (its first render downloads a headless Chrome).
   Missing tools exit 2 with where to get them.
3. A link: download the file first; both commands want a local file.

## 1. A transcript with every word timed

```bash
makemidas estimate transcribe talk.mp4 --json
makemidas transcribe talk.mp4 --format json --json
```

Both models time every word: Whisper (the default) is strongest on names
and non-English audio, `-m nvidia/nemotron-3.5-transcribe` is faster and
cheaper (about 40 languages). Say the price and wait for a yes. A
transcript the user already has from `--format json` works too; a Whisper
one made before 2026-12-05 has sentence times only, and the commands then
estimate each word's time, which is fine for captions on clear speech but
can cut mid-word.

Read the transcript's `text` before going on: names and terms that came
out wrong will show in the captions. Fix a word's spelling in the JSON's
`words` (keep the times) rather than transcribing again.

## 2. Cut

```bash
makemidas cut talk.mp4 --transcript talk.json --list          # numbered words
makemidas cut talk.mp4 --transcript talk.json --remove 41-58,73 --fillers --gaps 0.4 --json
```

- `--list` prints every word with its number and time (`--json` for a
  list). Numbers count from 1.
- `--remove 3,12-18`: words to drop, by number. Read the transcript and
  find what the user asked for: a retake (the speaker says a sentence
  twice: keep the last, complete take), a false start ("we can, we
  should"), an off-topic aside, a named sentence.
- `--fillers`: um, uh, er, hmm, 嗯, 呃, 额. Words like "like" or "so" are
  not removed: pick them by number when the user wants them gone.
- `--gaps 0.4`: no pause longer than 0.4 s; 0.3 feels brisk, 0.6 relaxed.
  Pauses around removed words stay, up to half the gap each side.

Before a large cut, show the user what goes: the removed words quoted with
their numbers, and the length before and after (from `--json`: `seconds`,
`cutSeconds`). It writes `<name>-cut.mp4` (`.m4a` for audio) and
`<name>-cut.json`, the transcript with the kept words at their new times.
Read that transcript's `text`: it should read as the user wants to hear it.
Check the picture with `makemidas frames <name>-cut.mp4` if the cut is big.

## 3. Captions

```bash
makemidas captions talk-cut.mp4 --transcript talk-cut.json --json
```

- Use the transcript that matches the file: after a cut, `<name>-cut.json`.
- It writes `<name>-captions/` (a HyperFrames project of the captions
  layer) and `<name>-captions.mp4`, the video with the captions laid on;
  its picture and sound are otherwise unchanged.
- Captions show a few words at a time, white with a black outline, and the
  spoken word turns gold. A tall video gets about 3 words a caption (7 or
  so Chinese characters), a wide one 5; `--max-words 1-8` changes it.
- `--position auto|bottom|middle|top`: `auto` (the default) keeps them
  clear of the buttons TikTok, Reels and Shorts draw on a tall video (30%
  up) and near the bottom on a wide one. When they cover the product, a
  face or on-screen text, use `bottom` (or `top`); `bottom` on a tall video
  sits under the apps' caption area, so it suits videos not made for them.
- Rendering takes a few seconds for each second of video; tell the user
  before a long one. `--no-render` writes the project only.

Check it: `makemidas frames <name>-captions.mp4 --count 8` and open the
contact sheet. Captions must be readable, inside the frame, spelled right,
match what is said in that frame, and not cover what the video is about
(move them with `--position` and `--force`).

## Changing the look

The look lives in `<name>-captions/index.html`, in the `<style>` at the
top (`.cap` places the captions, `.cap-in` sets font, size, outline and
color, `.w` spaces the words) and the gold of the spoken word in the
script (`#FFC83D`). Edit it for what the user asks ("bigger", "higher",
"no highlight", "yellow box behind"), then render again:

```bash
cd <name>-captions && npm run render
```

Different words per caption or another place need `makemidas captions …
--max-words n --position <p> --force` (it rewrites the project).

## Errors

Exit 2: bad input (a missing transcript, word numbers out of range, a
link instead of a file, a tool not installed): fix and run again. Exit 5:
FFmpeg or HyperFrames stopped; their message is shown, nothing was
charged. Files that exist are kept unless `--force`; `-o <dir>` writes
elsewhere.
