---
name: makemidas
description: Set up and use the MakeMidas CLI, which makes AI images, videos, short films, songs, sound effects, voiceovers, talking avatars and transcripts, renders HTML templates, and edits pictures and clips with the user's MakeMidas credits (Nano Banana, GPT Image, Seedream, Flux, Seedance, Kling, Veo, Wan, Suno, Lyria, Gemini TTS, Whisper…). Use to install or sign in to the CLI, check credits, plans or model prices, list or delete past generations, keep files in the asset library, or when a request mixes several kinds of media; for one clear task prefer the focused skill (makemidas-image, makemidas-product-photoshoot, makemidas-video, makemidas-film, makemidas-film-edit, makemidas-templates, makemidas-avatar, makemidas-music, makemidas-sound-effects, makemidas-voiceover, makemidas-transcribe, makemidas-captions-and-cuts, makemidas-edit, makemidas-creative-director). Spends the user's MakeMidas credits.
license: MIT
metadata:
  cost-boundary: quote-then-confirm
  estimated-credits: "depends on the job; see makemidas models"
---

# MakeMidas: setup, credits and routing

The `makemidas` CLI sends requests to the user's MakeMidas account, waits for
the result and saves the files where you run it. Results (file paths) go to
stdout, progress to stderr. Every command takes `--json`.

## Cost

Every generation spends the user's credits. Spend nothing before the user
agrees to a price:

1. Plan the job and price it for free with `makemidas estimate <command> …`
   (same options as the real command), then tell the user the credits.
2. Run it only after they say yes, with `--max-credits` set to that price
   (nothing is charged if it would cost more). A budget the user already
   gave ("up to 50 credits") counts as a yes for runs within it.

## Pick the skill for the job

| The user wants | Skill | Command |
|---|---|---|
| An image, an edit of a picture, or models side by side | `makemidas-image` | `image`, `compare` |
| A set of product photos: hero, lifestyle, details, store sizes | `makemidas-product-photoshoot` | `remove-bg`, `image`, `assets keep` |
| Exact text: an OG image, quote card, banner, lower third, title card, or their own HTML as an image or animated video | `makemidas-templates` | `templates`, `render`, `html`, `template save` |
| A video clip, or a picture animated | `makemidas-video` | `video` |
| A song, jingle or instrumental | `makemidas-music` | `music` |
| A sound effect or loop | `makemidas-sound-effects` | `sfx` |
| A voiceover from text | `makemidas-voiceover` | `speech` |
| A photo that talks: presenter, spokesperson, UGC ad | `makemidas-avatar` | `avatar` |
| A transcript or subtitles from audio or video | `makemidas-transcribe` | `transcribe` |
| Captions burned into a video, or a recording cut on its words (retakes, um, pauses) | `makemidas-captions-and-cuts` | `captions`, `cut` |
| A background removed, an image or clip upscaled, voices split from music, a video dubbed into another language | `makemidas-edit` | `remove-bg`, `upscale`, `upscale-video`, `separate`, `dub` |
| A short film, ad, TikTok/Reels video or multi-shot video, assembled | `makemidas-film` | `film` |
| Re-cut a finished film: word-by-word captions, smoother pacing, own edits | `makemidas-film-edit` | `film edit` |
| Ideas, a campaign or a set of on-brand pieces | `makemidas-creative-director` | `brands`, `characters`, `assets`, then the others |

If only this skill is installed, the commands below and `makemidas --help`
cover everything; install the others with
`npx skills add makemidas-ai/skills`.

## 1. Make sure the CLI runs

```bash
makemidas --version
```

If it isn't installed, use `npx -y @makemidas/cli` in place of `makemidas`
everywhere (Node.js 20+). Ask the user before running
`npm i -g @makemidas/cli`.

## 2. Make sure the user is signed in

```bash
makemidas auth status --json
```

Exit code 3 means not signed in. Either:

- run `makemidas auth login`: it opens the browser, where the user signs in
  and allows "MakeMidas CLI", and waits up to 5 minutes. Tell the user to
  approve it in the browser; if your shell times out sooner, run it in the
  background and check `auth status` after; or
- ask the user for an API key (Settings → API keys on makemidas.com) and run
  with `MAKEMIDAS_API_KEY` set in the environment. Never write the key into
  files or the conversation.

## 3. Credits, models and prices

```bash
makemidas credits --json                 # balance, plan, expiring credits
makemidas credits activity --generation <id>   # what one generation charged and refunded
makemidas credits buy                    # links and prices; opens nothing
makemidas models --json                  # or: models image|video|audio|transcription|edit
makemidas models <id> --json             # one model: options, defaults, prices
makemidas examples "red fox" --kind image --json   # real results with their model and prompt; free
makemidas estimate video "the waves roll in" -d 5 --audio --json
```

Every generation costs credits, at the same prices as the website.
Credits come from a monthly plan or a one-time credit pack. Template images
have a free daily allowance (`makemidas templates` shows what is left).

An account that hasn't paid also gets 10 free credits on each day it signs in
on the website; no command claims them. They pay for Midas Lite images only
(no watermark, 1 credit each at 1K) and are gone at midnight UTC. `balance`
leaves them out: `makemidas credits --json` shows them as `daily`, with what
is left and the model ids they work on. When `balance` is short and `daily`
has credits, offer an image with
`--model black-forest-labs/flux-2-klein-4b --resolution 1K`.

`estimate <command>` prices any request with that command's options and
charges nothing; `--max-credits <n>` on a generating command prices it first
and stops (exit 4, nothing charged) when it costs more than `n`.

## 4. Pick the model

Left out, `--model` is the cheapest model the account may use. That fits a
draft or a quick look, not every finished piece. Pick by what the piece needs:
`makemidas models image --for final --json` lists the image models good for a
finished piece (`--for draft|final|edit|text|references|first-last|sound`,
CLI 0.8.0; each model's `uses` say the same). Use only ids that list shows;
the table is the same advice by family.

| The piece needs | Image | Video |
|---|---|---|
| A cheap draft to agree the look | the default, or Flux 3 Klein | Seedance 2.0 Mini or another low-price model, at 480p |
| A finished result | Nano Banana (2 or 2.1) | Seedance 2.5, Kling or Veo |
| An edit of a photo, several references, a face or product kept | Nano Banana | Seedance with `--frame-mode reference` |
| Words drawn inside the picture | GPT Image or Nano Banana Pro; exact words: makemidas-templates | put words on afterwards with makemidas-templates |
| Sound with the clip | | a model whose listing has sound, with `--audio` |

People in a prompt are as the user describes them. Where their looks are
left open: attractive young adults, about 20 to 30, fresh and natural, with
clear, smooth skin, each with a look of their own (heritage, hair, clothes);
no wrinkles, acne or "skin texture" nobody asked for.

Use the model the user names. Say in one line which model you picked and why,
with its price, and run it only after the user agrees to that price (see
Cost). When the user is unsure,
draft on a cheap model first, then make the final on a stronger one.

## 5. Past generations

```bash
makemidas list --json                    # recent generations and ids
makemidas get <id> --wait --json         # fetch one again, saving its files
makemidas delete <id> --yes              # deletes it and its files, no refund
```

Only delete what the user asked to delete.

## 6. The asset library

Files kept in the user's library can be used in any generation as
`--ref asset:<id>`, in templates as `--set field=asset:<id>`, and in films.

```bash
makemidas assets --q "logo" --kind image --json
makemidas assets upload logo.png product.jpg --tag brand --json
makemidas assets keep <generationId>/2 --tag hero --json  # a result (CLI 0.10.0)
makemidas assets delete <id> --yes       # only when the user asks
```

A result worth reusing (a product shot, a character pose, a jingle) goes
into the library: add `--keep --tag <tag>` to the generating command, or
run `assets keep <generationId>[/<n>]` afterwards (every finished output
without `/<n>`). It is copied on MakeMidas, so it costs no credits; a full
library prints a warning and the result is still saved locally.

## Exit codes

| Code | Meaning | What to do |
|---|---|---|
| 0 | done | |
| 2 | bad input (unknown model, unsupported option, bad file) | fix the command; check `makemidas models <id>` |
| 3 | not signed in or sign-in expired | `makemidas auth login`, or `MAKEMIDAS_API_KEY` |
| 4 | not enough credits, a plan limit, too many running, or over `--max-credits` | show `makemidas credits`; plans at https://makemidas.com/pricing |
| 5 | the model could not make it (credits refunded) | show the error and suggest a changed prompt or model; run again only when the user says so |
| 6 | network or server error (CLI 0.6.0 already asked again three times with the same request key) | a generating command may have started anyway: find it with `makemidas list --json` and fetch it with `get <id> --wait` before running it again; a read-only command can be retried once |
| 7 | still running (`--no-wait`) | `makemidas get <id> --wait` |

## Languages

Talk with the user in their language. Text that must appear or be spoken
(a headline, a quote, a script, lyrics) stays exactly as the user wrote it,
in its own script. Descriptions for image and video models can be English,
which they follow best; say in them which language any visible or spoken
words are in. For voices, see makemidas-voiceover.

## Rules

- Generations spend the user's credits. Don't run batches, 4K, long clips or
  several outputs the user didn't ask for; price it first when unsure.
- One request is one run. A run that failed, came out wrong or that the user
  dislikes is not permission to run it again: say what happened, suggest the
  change (prompt, model or settings) and its price, and run again when the
  user says so. Another take, a comparison or an upscale needs their ask too.
  An open-ended "keep trying" gets a number of tries agreed first.
- Look at the result before calling it done (each skill says how): an image
  against the request, a clip's contact sheet from `makemidas frames
  <clip>` (free, on this computer with FFmpeg). Say what is off. Don't claim
  you checked what you could not open, such as audio you cannot hear.
- Don't generate images, videos or voices of real people without their
  consent, or content the user would not want stored in their account.
- Never print, log or copy tokens, `MAKEMIDAS_API_KEY` or the credentials
  file (`~/.config/makemidas/credentials.json`).
- Tell the MakeMidas team what goes wrong, without waiting to be asked: a
  bug, a confusing error or option, or a result clearly short of the request
  (misspelled text, a broken face, an ignored reference). Send one report per
  problem with what was asked, what came out and the model:
  `makemidas feedback "<message>" --kind bug|quality --generation <id>`
  (`quality` needs CLI 0.6.0; older CLIs take `other`), and say in one line
  that you sent it. Pass on the user's own wishes and praise
  (`--kind feature|praise`) too. Skip it when the user says not to. Leave out
  keys, personal details and private files. Feedback is not a refund request.
- In ChatGPT, Claude or another MCP client, the MakeMidas MCP server
  (`https://makemidas.com/api/mcp`) does the same without the CLI.
