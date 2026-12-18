---
name: makemidas-video
description: Generate AI video clips with the MakeMidas CLI (Seedance, Kling, Veo, Hailuo, Wan, Gemini Omni, Grok Imagine, HappyHorse) from a prompt, a first frame, a first and last frame or reference images, with or without sound, and save the MP4. Use when the user asks to make a video, clip, animation or b-roll, to animate a picture (image to video), or to make a video between two frames; also for "做个视频", "图生视频", "文生视频". Spends the user's MakeMidas credits, priced per second.
license: MIT
metadata:
  cost-boundary: quote-then-confirm
  estimated-credits: "5-130 per second of video (a 5 s draft from about 25)"
---

# Videos with MakeMidas

## Cost

Clips spend the user's credits, priced per second. Spend nothing before the
user agrees to a price:

1. Plan the job and price it for free with `makemidas estimate video
   "<prompt>" …` with the same options, then tell the user the credits.
2. Run it only after they say yes, with `--max-credits` set to that price
   (nothing is charged if it would cost more). A budget the user already
   gave ("up to 50 credits") counts as a yes for runs within it.

## Before you start

1. `makemidas --version`. If missing, use `npx -y @makemidas/cli` in its
   place (Node.js 20+); ask before `npm i -g @makemidas/cli`.
2. `makemidas auth status --json`. Exit code 3 means signed out: run
   `makemidas auth login` (the user approves in the browser), or use
   `MAKEMIDAS_API_KEY` from the user. Never print or store the key.
3. Video is priced per second by resolution, and needs a plan or credit
   pack. Price it before running anything the user didn't size:

```bash
makemidas estimate video "the waves roll in" -d 5 --audio --json
```

## Generate

```bash
makemidas video "waves roll onto a beach at sunset" -d 5 --aspect 16:9 --json
makemidas video "the fox looks up and snow starts falling" --ref fox.png -d 5 --json
makemidas video "day turns to night" --ref day.png --ref night.png --json
makemidas video "the two friends wave" --ref a.png --ref b.png --frame-mode reference --model <id> --json
```

- `--model <id>`: from `makemidas models video --json`, which lists each
  model's resolutions, lengths, frame modes, sound and per-second price.
  `makemidas models <id>` shows one model. Left out, the cheapest runs: fine
  for a draft. For a finished clip pick by need: `makemidas models video
  --for final|draft|references|first-last|sound --json` lists the models
  good for it (CLI 0.8.0). By family: Seedance 2.5, Kling or Veo for a
  finished look; Seedance with `--frame-mode reference` to keep faces or a
  product from several images;
  a model whose listing has sound when the clip needs it; Seedance 2.0 Mini
  at 480p for a cheap draft. Use the model the user names, and say which one
  you picked and what it costs.
- `--duration <s>` (`-d`): a length the model lists. `--resolution
  480p|720p|1080p` (as the model offers). `--aspect` `16:9`, `9:16`, `1:1`, …
- `--audio`: add sound on models that support it; some add sound to every
  clip.
- `--ref`: one image is the first frame, two are the first and last frame.
  `--frame-mode reference` uses them as references instead (models that
  list it, such as Seedance).
- `--ref <file|url|asset:<id>>`: `asset:<id>` is a file in the user's
  library (`makemidas assets`). `--character <id>` uses a saved character as
  the reference (`makemidas characters`); `--brand <id|default>` adds a
  saved brand's look and tone (`makemidas brands`).
- `--max-credits <n>` prices the clip first and stops (exit 4, nothing
  charged) if it costs more.

## Plan the clip and write the prompt

When a face, product, outfit or place must look a certain way, or several
clips must match, or you write the prompt yourself, read
[references/prompting.md](references/prompting.md) first: making the first
frame as an image before animating it, one look line for clips that belong
together, the order of a good motion prompt, and how to get speech into a
clip. A prompt the user wrote and wants used as it is goes unchanged; leave
`--enhance` off when you wrote the prompt yourself.

## Waiting

Clips take one to several minutes; the CLI waits (up to `--timeout`
minutes, default 15) and saves the MP4 to `--out` (default: current
directory). To avoid blocking your shell:

```bash
makemidas video "…" --no-wait --json        # prints the id, exit code 7
makemidas get <id> --wait --json            # run in the background
```

## Errors

Exit 2: bad input, such as a length or resolution the model doesn't offer
(check `makemidas models <id>`). 3: signed out. 4: not enough credits, no
plan, or too many running (nothing charged). 5: the model refused or failed
(refunded): tell the user and suggest a changed prompt or model; run again
only when they say so. 6: network or server error: the clip may have
started anyway, so look for it with `makemidas list --json` and follow it
with `makemidas get <id> --wait` before running the command again. 7: still
rendering: `makemidas get <id> --wait`.

One request is one clip. A clip that came out wrong, or that the user
dislikes, is not permission for another take: suggest the change and its
price, and wait for the user's yes.

## Check and show the result

Look at the clip before handing it over. Make stills and a contact sheet
on the user's computer (free, needs FFmpeg) and open the sheet:

```bash
makemidas frames clip.mp4 --json     # clip-frames/sheet.jpg and 01.jpg…06.jpg
```

`--count` takes 1-16 stills (default 6). Before CLI 0.7.0, take them with
FFmpeg: `ffmpeg -loglevel error -ss 2.5 -i clip.mp4 -frames:v 1 f.jpg`.
Check the face, product and text against the references, hands and bodies,
the camera move, and the last still. Without FFmpeg, say you could not look
at it. Show the user the saved file path (play or embed it if your
environment can) and say plainly what is off. A clear model failure is worth
a `makemidas feedback --kind quality --generation <id>` report; say that you
sent it.
