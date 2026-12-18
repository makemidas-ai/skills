---
name: makemidas-image
description: Generate or edit AI images with the MakeMidas CLI (Nano Banana, GPT Image, Seedream, Flux, Grok Imagine, Qwen Image) from a prompt or reference pictures, save them to disk, and compare models side by side. Use when the user asks to generate, draw or render an image, illustration, photo, product shot, icon, cover, poster, mockup or thumbnail, to edit, restyle or combine pictures, or to compare image models; also for "生成图片", "画一张", "出图". Spends the user's MakeMidas credits.
license: MIT
metadata:
  cost-boundary: quote-then-confirm
  estimated-credits: "1-100 per image (Midas Lite 1; most finished models 6-30)"
---

# Images with MakeMidas

## Cost

Images spend the user's credits. Spend nothing before the user agrees to a
price:

1. Plan the job and price it for free with `makemidas estimate image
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
3. Images spend the user's credits. Unless asked otherwise: one image,
   `1:1`, and a model picked for the job (below). Price every run first
   and wait for the user's yes (see Cost).

## Generate

```bash
makemidas image "a red fox in fresh snow, golden hour, 35mm film" --aspect 3:2 --json
makemidas image "same fox as a watercolor" --ref fox.png --model <id> --json
makemidas image "a poster for a jazz night" -r 4K --max-credits 60 --json
```

- `--model <id>`: from `makemidas models image --json`, which lists ids,
  sizes, reference limits and prices. Left out, the cheapest model runs:
  fine for a draft. For a finished image pick by need:
  `makemidas models image --for final|edit|text|references --json` lists
  the models good for it (CLI 0.8.0). By family: Nano Banana (2 or 2.1)
  for most finished images, photo edits and several references; GPT Image
  or Nano Banana Pro when words are drawn in the picture; Flux 3 Klein or
  the default for cheap drafts. Use the model the user names, and say
  which one you picked.
- `--aspect` (`1:1`, `16:9`, `9:16`, `3:2`, …), `--resolution 1K|2K|4K`
  (models that list sizes), `--count 1-4`.
- `--ref <file|url|asset:<id>>` adds a reference image; repeat for more (up
  to the model's limit). With a reference, the prompt says what to change or
  keep. `asset:<id>` is a file in the user's library (`makemidas assets`).
- `--brand <id|default>` adds a saved brand's look and tone (`makemidas
  brands`); `--brand-logo` also sends its logo. `--character <id>` uses a
  saved character as the reference (`makemidas characters`). Use them when
  the user mentions their brand, product or a recurring character.
- `--style <id>` (photo, cinematic, film, anime, …); `--enhance` lets
  MakeMidas rewrite a short prompt: leave it off when you wrote a full prompt
  yourself, or it may change what you asked for.
- `--out <dir>` picks the folder (default: current directory). Files are
  named `makemidas-<id>-<n>.<ext>`; existing files are kept unless `--force`.
  `--no-download` prints signed links (valid one hour) instead.

Images come back within a minute or two. With `--json` the command prints
the generation (`{ id, kind, model, status, credits, outputs, files }`),
where `files` are the saved paths.

## Write the prompt

When you write or rewrite the prompt yourself, read
[references/prompting.md](references/prompting.md) first: the order of a
good prompt, giving each reference a role, and small fixes to an image you
like. A prompt the user wrote and wants used as it is goes unchanged.

For a person, mascot or presenter who must look the same across many images
and clips, read [references/character-sheet.md](references/character-sheet.md)
first.

## Compare models

```bash
makemidas compare "a tiny bakery on a rainy street at dusk" --models <id-a>,<id-b> --json
```

Two to four different image model ids, one image each, each at its own
price; `--max-credits` caps the total. Models that could not start are
listed as warnings and cost nothing.

## Prices

```bash
makemidas estimate image "a poster" -r 4K --model <id> --json
```

## Errors

Exit 2: bad input (check `makemidas models <id>`). 3: signed out. 4: not
enough credits or a plan limit (nothing charged). 5: the model refused or
failed (refunded): tell the user and suggest a changed prompt or model; run
again only when they say so. 6: network or server error: the image may have
been made anyway, so look for it with `makemidas list --json` (and fetch it
with `makemidas get <id> --wait`) before running the command again.

A run that worked but disappoints is not permission for another: suggest
the change and its price, and wait for the user.

## Exact text

Headlines, prices, quotes, link previews and logos come out wrong from image
models. Make the picture here without text, then lay the words on with a
template or the user's own HTML (the makemidas-templates skill):
`makemidas render announcement --set headline="…" --set image=generation:<id>`
(`makemidas template <id>` lists each template's fields).

## Check and show the result

Open each saved file before handing it over (your file-reading tool shows
images) and compare it with the request: the subject, any text spelled
exactly, faces and hands, the product's shape, label and logo, the aspect
ratio, and that each reference did its job. Show the user the files (open or
embed them if your environment can) and say plainly what is off, with the
smallest fix. A clear model failure (text garbled, a reference ignored) is
worth a `makemidas feedback --kind quality --generation <id>` report; say that
you sent it.
