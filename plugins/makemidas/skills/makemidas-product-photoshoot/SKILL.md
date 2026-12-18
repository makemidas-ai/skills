---
name: makemidas-product-photoshoot
description: Shoot a consistent set of product images with the MakeMidas CLI from one or more photos of the real product - a hero shot, lifestyle scenes, details, in-hand scale and a flat lay that share one light, palette and look, keep the product's shape, colors, label and logo, and fit the store or channel (Amazon, Shopify, Instagram, ads). Plans the shot list and its credit cost first, makes and approves a style anchor, then the rest, checks every image against the product, and keeps the finished set in the asset library. Use when the user wants product photos, an e-commerce or listing image set, a product photoshoot, catalog or packshot images, lifestyle shots of their product, or images for a launch; also for "产品图", "商品主图", "电商图", "一套产品图", "产品摄影", "场景图". For one image use makemidas-image. Spends the user's MakeMidas credits.
license: MIT
metadata:
  cost-boundary: quote-then-confirm
  estimated-credits: "about 6-30 per image; the whole shot list is priced first"
---

# Product photoshoot with MakeMidas

A photoshoot is a set: every image shows the same product, exactly, in one
look. The work is mostly planning and checking; the generating is the easy
part.

## Cost

Every image spends credits, and a set is several images. Spend nothing
before the user agrees to a price:

1. Plan the job and price it for free with one `makemidas estimate image …`
   per shot, added up for the whole shot list, then tell the user the
   credits.
2. Run it only after they say yes, with `--max-credits` set to that price
   (nothing is charged if it would cost more). A budget the user already
   gave ("up to 50 credits") counts as a yes for runs within it.

## Before you start

1. `makemidas --version` (0.10.0 or later for `--keep`). If missing, use
   `npx -y @makemidas/cli` in its place (Node.js 20+); ask before
   `npm i -g @makemidas/cli`.
2. `makemidas auth status --json`. Exit code 3 means signed out: run
   `makemidas auth login` (the user approves in the browser), or use
   `MAKEMIDAS_API_KEY` from the user. Never print or store the key.
3. Every image spends credits, and a set is several images. Nothing is
   generated before the user approves the shot list and its price.

## 1. Gather

- **The product.** One to three real photos: front, an angle, the label up
  close. Sharp, evenly lit, the whole product in frame. Without a real photo
  there is no product to keep, only a guess: say so and ask for one. A
  product kept before is in the library: `makemidas assets --q "<name>"`.
- **A clean cutout.** A busy photo makes a weak reference. Remove its
  background first (a few credits) and keep it:

  ```bash
  makemidas remove-bg bottle.jpg --keep --tag bottle --json
  ```

  From then on the product is `--ref asset:<id>`.
- **Where the images go.** The store or channel sets the sizes and the shot
  list ([references/channels.md](references/channels.md)).
- **The brand.** `makemidas brands --json`; with a saved brand,
  `--brand <id|default>` brings its palette and tone. Otherwise ask for the
  mood in a few words, or offer two.

## 2. Plan the set, then ask

Propose a shot list (four to six images is a good first set) from the
shots in [references/shot-list.md](references/shot-list.md), one line
each: the shot, the scene in a few words, the aspect ratio. Add the model
and the price:

```bash
makemidas models image --for references --json
makemidas estimate image "<hero prompt>" --ref asset:<id> --model <id> -a 4:5 --json
```

For the model: Nano Banana 2.1 keeps a product from references well and is
not expensive; GPT Image 2.6 Sunburst or Nano Banana Pro when the label's
words must come out readable; a free draft model (Seedream 5.0 Flash,
Flux 3 Klein) to try scenes before the real run. One model for the whole
set: switching models changes the look.

Show the list with the total (price per image × images, plus a fix or two)
and wait for the user's yes.

## 3. Make the style anchor first

The hero image sets the light, palette, surface and lens for everything
after it. Write one **look line** for the set and reuse it word for word in
every prompt, for example:

> Soft daylight from a large window on the left, pale oak and warm
> off-white linen, muted sage accents, 50mm lens at f/4, calm and premium.

```bash
makemidas image "<hero prompt with the look line>" --ref asset:<product-id> \
  --model <id> -a 4:5 -r 2K --out shoot/<product> --json
```

Give the reference its role in the prompt: "Image 1 is the exact product:
keep its shape, proportions, colors, label text and logo." Prompt order and
wording: the makemidas-image skill's prompting guide.

Check the hero (step 5) and show it. Go on only when the user likes it; a
change to the hero is cheaper now than to six images later. Then keep it,
so every later shot can point at it (free):

```bash
makemidas assets keep <hero-generation-id> --tag <product> --tag shoot --json
```

## 4. Make the rest from the anchor

Every later shot takes the product and the approved hero, with roles:

```bash
makemidas image "Image 1 is the exact product: keep its shape, colors, \
label and logo. Image 2 sets the light, palette and surfaces only; take \
nothing else from it. <the shot>. <the look line>" \
  --ref asset:<product-id> --ref asset:<hero-asset-id> \
  --model <id> -a 4:5 -r 2K --out shoot/<product> --json
```

- One shot per command: each prompt is about one scene.
- Same model, resolution and look line in every one. A shot for another
  channel changes only the aspect ratio.
- Props support the product, never compete: fewer, smaller, in the palette.
- People: hands and partial figures keep the eye on the product. A face
  that must recur across images needs a saved character (makemidas-image,
  character sheet). A face the user left open is an attractive young adult,
  fresh and natural, with clear, smooth skin and an even tone; no wrinkles,
  pores or "skin texture" nobody asked for.

## 5. Check every image

Open each file and hold it against the product photo:

- **Product:** shape, proportions, color, the count of parts (caps, handles,
  buttons), material, label text letter by letter, logo. A redrawn label
  or a changed shape is a failed shot, however good the scene is.
- **Set:** same light direction, palette and finish as the hero; the
  product about the same size across shots unless the shot says otherwise.
- **Picture:** hands and fingers, reflections, shadows that agree with the
  light, no stray text or second product.

Fix one thing at a time with the image as the reference: "Keep everything
else exactly the same. Make the label match image 2." (`--ref` the saved
file first, then `asset:<product-id>`). Say what you are fixing and its
price, and wait for a yes before each paid fix. Two failed fixes of a
label: say so and offer to lay the real label or the words on with a
template instead.

## 6. Deliver

- Keep the other approved images in the library under the hero's tags, so
  the next campaign, video or template finds the set:

  ```bash
  makemidas assets keep <generationId> --tag <product> --tag shoot
  ```

  (or add `--keep --tag <product>` to the generating commands from the
  start, and delete the rejects with `makemidas assets delete <id>`).
- Name the files by shot for the user (`01-hero.png`, `02-lifestyle.png`, …)
  and list them with the channel each is for.
- Price, badge and button belong on a template, not in the photo:
  `makemidas render product-promo --set image=generation:<id> --set name="…"
  --set price="…"` (makemidas-templates).
- A larger file for print or zoom: `makemidas upscale <file> --scale 2`
  (makemidas-edit).
- Motion next: the hero as the first frame of a clip (makemidas-video).

## Honest limits

- Generated images show a product that was never photographed in that
  scene. Marketplaces want the main image to be the real product: use the
  real photo's cutout on white for it (references/channels.md), and the
  generated shots for the rest.
- Small print, ingredient lists and barcodes come out wrong. Keep them out
  of frame, turned away, or soft.
- Don't put someone else's brand, a celebrity or a trademarked character in
  a shot without the user's rights to it.

## Errors

Exit 2: bad input (check `makemidas models <id>`, the model's aspect ratios
and reference limit). 3: signed out. 4: not enough credits or a plan limit
(nothing charged): stop and tell the user how many shots are left. 5: the
model refused or failed (refunded): change the prompt or model, with the
user's yes. 6: network or server error: look for the image with
`makemidas list --json` before running it again. A full library when keeping
only warns; the images are still saved locally.
