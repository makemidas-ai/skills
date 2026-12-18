---
name: makemidas-edit
description: Remove the background from a photo, upscale an image (2x, 4x, 8x or sharpen), upscale a short video clip to 1080P, 2K or 4K, split audio into a voice track and a background track, or dub a video into another language with the MakeMidas CLI, and save the result. Use when the user wants a transparent PNG/WebP or cutout, a product photo on no background, a bigger or sharper image, a higher resolution video, clean dialogue without the music or noise, the background without the voices, or a video translated with its voices kept; also for "抠图", "去背景", "高清放大", "视频放大", "人声分离", "视频翻译", "配音翻译". Spends the user's MakeMidas credits.
license: MIT
metadata:
  cost-boundary: quote-then-confirm
  estimated-credits: "2-15 per image; 2-8 per second of video; 16 per minute to split audio; 96 per minute to dub"
---

# Edits with MakeMidas

## Cost

Edits spend the user's credits. Spend nothing before the user agrees to a
price:

1. Plan the job and price it for free with `makemidas estimate
   remove-bg|upscale|upscale-video|separate|dub <file>`, then tell the user
   the credits.
2. Run it only after they say yes, with `--max-credits` set to that price
   (nothing is charged if it would cost more). A budget the user already
   gave ("up to 50 credits") counts as a yes for runs within it.

## Before you start

1. `makemidas --version`. If missing, use `npx -y @makemidas/cli` in its
   place (Node.js 20+); ask before `npm i -g @makemidas/cli`.
2. `makemidas auth status --json`. Exit code 3 means signed out: run
   `makemidas auth login` (the user approves in the browser), or use
   `MAKEMIDAS_API_KEY` from the user. Never print or store the key.
3. Edits spend credits: `makemidas models edit --json` lists the prices, and
   `makemidas estimate remove-bg|upscale|upscale-video|separate|dub <file>`
   prices one. `separate` and `dub` need CLI 0.13.0.

## Remove a background

```bash
makemidas remove-bg product.jpg --json          # saves a transparent WebP
```

## Upscale an image

```bash
makemidas upscale photo.png --scale 4 --json    # 1 sharpens at the same size; default 2
```

The price depends on the output size; check with
`makemidas estimate upscale photo.png --scale 4`.

## Upscale a video

```bash
makemidas upscale-video clip.mp4 --resolution 4K --json   # 1080P, 2K (default) or 4K
```

MP4 or MOV, up to 60 seconds; priced per second of the clip. It runs in the
background on the server: the CLI waits and saves the result, or use
`--no-wait` and `makemidas get <id> --wait`.

## Split audio into voice and background

```bash
makemidas estimate separate interview.mp3 --json
makemidas separate interview.mp3 --max-credits 20 --json
```

Saves two MP3s: `…-voice.mp3` (speech and singing) and `…-background.mp3`
(music, effects and ambience). Takes MP3, WAV, M4A, AAC or OGG, up to 50 MB
and 5 minutes; for a video, take its sound out first
(`ffmpeg -i clip.mp4 -vn sound.mp3`). It suits interviews, recordings and a
clip's own sound: copyrighted songs are refused and refunded.

## Dub a video into another language

```bash
makemidas models bytedance/seed-audio-1.5-dub --json     # its languages
makemidas estimate dub demo.mp4 --language fr --json
makemidas dub demo.mp4 --language fr --max-credits 100 --json
```

Translates the speech on its original timing and keeps each speaker's
voice, the music and the effects. MP4 or MOV, up to 50 MB and 5 minutes;
`--language` is required (en, zh, fr, de, ja, ko, pt-BR …); use only codes
the model lists (Spanish is not offered for now).
It costs several times what a split does, so say the price and get a yes
first, and dub into one language before doing the rest. You cannot hear the
result: ask the user, or someone who speaks the language, to check it.
Words on screen and burned-in captions are not translated.

Both are priced per minute of the file, by the second, with a minimum. Use
only recordings the user has the rights to, and dub a person's voice only
with their consent.

Inputs can be files or links. `--out <dir>`, `--force`, `--no-download` and
`--max-credits <n>` work as on every generating command.

A talking video from a photo and a voice track is the makemidas-avatar
skill (`makemidas avatar`).

## Errors

Exit 2: bad input (unsupported or too large file, clip too long). 3: signed
out. 4: not enough credits (nothing charged). 5: failed (refunded): tell the
user. 6: network or server error: it may have started anyway, so look for it
with `makemidas list --json` and fetch it with `makemidas get <id> --wait`
before running the command again. 7: still running.