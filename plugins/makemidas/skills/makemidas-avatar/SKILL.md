---
name: makemidas-avatar
description: Make a talking avatar video with the MakeMidas CLI - lip-sync one portrait photo (or a saved character) to a voice track with InfiniteTalk or Kling AI Avatar 2.0 - for a spokesperson, presenter, UGC-style product ad, course host or explainer; makes the voiceover first with makemidas-voiceover when the user has only a script. Use when the user wants a photo to talk, an AI presenter or avatar, a talking head, a lip-synced video, or a UGC ad with a person speaking to camera; also for "数字人", "对口型", "让照片说话", "口播视频". Not for re-syncing the lips of an existing video or cloning a voice. Spends the user's MakeMidas credits, priced per second of voice.
license: MIT
metadata:
  cost-boundary: quote-then-confirm
  estimated-credits: "about 10 per second of voice"
---

# Talking avatars with MakeMidas

`makemidas avatar` turns a still portrait and a voice track into an MP4 as
long as the track, with the lips synced to it. The speech is the track
exactly as given; nothing is re-voiced.

## Cost

Talking avatars spend credits per second of voice. Spend nothing before the
user agrees to a price:

1. Plan the job and price it for free with `makemidas estimate avatar
   <photo> <voice> …`, then tell the user the credits.
2. Run it only after they say yes, with `--max-credits` set to that price
   (nothing is charged if it would cost more). A budget the user already
   gave ("up to 50 credits") counts as a yes for runs within it.

## Before you start

1. `makemidas --version` (0.4.0 or later has `avatar`). If missing, use
   `npx -y @makemidas/cli` in its place (Node.js 20+); ask before
   `npm i -g @makemidas/cli`.
2. `makemidas auth status --json`. Exit 3 means signed out: `makemidas auth
   login`, or `MAKEMIDAS_API_KEY` from the user. Never print or store the
   key.
3. `makemidas models edit --json` lists the avatar models and their price
   per second.

## 1. The voice track

If the user has only a script, make the voiceover first (see
makemidas-voiceover) and keep the file:

```bash
makemidas speech "Hi, I'm Ada. Let me show you around." --voice Kore --delivery "warm, upbeat" -o . --json
```

The track can be MP3, WAV, M4A, AAC or OGG, up to 50 MB and 5 minutes, a
file or a public link. Keep it to what the model takes:
`kie/infinitetalk` up to 15 seconds (480p or 720p),
`kwaivgi/kling-ai-avatar` up to 5 minutes (720p).

## 2. The portrait

One clear, front-facing photo of one person (or a mascot with a face),
mouth visible, at the shape of the video: tall for Reels and TikTok. For a
consistent presenter use a saved character (`makemidas characters --json`)
with `--character <id>` instead of a photo. For a UGC ad, make the still
first with makemidas-image: the presenter (`--character <id>`) holding the
product (`--ref product.jpg`), `--aspect 9:16`, a prompt like "the person
holds the product near their face and smiles at the camera".

For a new presenter with no photo, make the portrait first with
makemidas-image, front-facing, mouth closed. Describe them as the user did;
where the looks are left open, an attractive young adult, about 20 to 30,
fresh and natural, with clear, smooth skin and a look of their own
(heritage, hair, clothes). No wrinkles, acne or "skin texture" nobody asked
for.

## 3. Price it, then make it

```bash
makemidas estimate avatar ada.png line.wav -r 720p --json
makemidas avatar ada.png line.wav -r 720p --direction "smiles, nods once" --max-credits 60 --json
makemidas avatar line.mp3 --character <id> --json
```

Say the price and get a yes before a long track. `--direction` describes
expression and movement (up to 1,000 characters). `-m` picks the model;
left out, the first one on sale is used. The CLI uploads both files, waits
(`--timeout <min>`, default 15) and saves `makemidas-<id>-1.mp4`; with
`--no-wait`, fetch it later with `makemidas get <id> --wait`. Talking
avatars are never watermarked.

## Rules and errors

- Only animate people who agreed to it: the user, or someone who gave
  consent. Never a public figure or a private person without consent.
- Exit 2: bad input (a track too long for the model, a wrong format, both a
  photo and `--character`). 3: signed out. 4: not enough credits or over
  `--max-credits` (nothing charged). 5: failed (refunded): tell the user and
  suggest a change; run again only on their yes. 6: network or server
  error: it may have started anyway, so look for it with `makemidas list
  --json` and fetch it with `makemidas get <id> --wait` before running the
  command again. 7: still rendering.
- A short film with several talking shots belongs in makemidas-film
  (talking shots in the storyboard).
- In ChatGPT, Claude or another MCP client, the MCP tool
  `make_talking_avatar` does the same.
