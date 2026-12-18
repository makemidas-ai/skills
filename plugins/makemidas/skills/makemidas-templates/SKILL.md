---
name: makemidas-templates
description: Make images and short videos where the text must come out exact - link preview (OG) images, quote cards, announcement posts, product promos, title cards, transparent lower thirds and stat cards - from MakeMidas HTML templates, or render the user's own HTML and CSS to a PNG, WebP or a CSS-animated MP4 and save it as a reusable template with fill-in fields, with the MakeMidas CLI. Use when the user wants an OG image, social card, quote graphic, banner with exact wording, lower third, title card, "HTML to image", "screenshot this HTML", or an animated text video; also for "做封面图", "金句卡片", "字幕条", "HTML 转图片". The first renders each day are free; later images and every video spend MakeMidas credits. For pictures without exact text use makemidas-image.
license: MIT
metadata:
  cost-boundary: quote-then-confirm
  estimated-credits: "first template images each day free, then 1 per image; videos 1 per started 5 seconds"
---

# Templates and HTML with MakeMidas

Image models redraw text and get it wrong. Templates are HTML pages rendered
in a browser, so every word, font and color comes out exactly as given, in
about a second. The user's default brand fills colors, fonts and logo.

## Cost

The first template images each day are free; later images and every video
spend credits. Spend nothing before the user agrees to a price:

1. Price it for free: `makemidas credits` shows the free renders left
   today; after them an image costs 1 credit, and a video 1 credit per
   started 5 seconds. Tell the user the credits when it is not free.
2. Render a paid image or any video only after they say yes. A budget the
   user already gave ("up to 50 credits") counts as a yes for renders
   within it.

## Before you start

1. `makemidas --version` (0.4.0 or later has `templates`, `render` and
   `html`). If missing, use `npx -y @makemidas/cli` in its place (Node.js
   20+); ask before `npm i -g @makemidas/cli`.
2. `makemidas auth status --json`. Exit 3 means signed out: `makemidas auth
   login` (the user approves in the browser), or `MAKEMIDAS_API_KEY` from
   the user. Never print or store the key.

## Prices

- Images: the first 10 renders each UTC day are free (100 on a paid plan),
  templates and HTML together, then 1 credit each. `makemidas templates`
  ends with how many free renders are left today.
- Videos: 1 credit per started 5 seconds (2-15 seconds), no free allowance.
  Say the price before rendering a video.

## 1. Fill a built-in template

```bash
makemidas templates --json            # ids, categories, sizes, video support
makemidas template quote-card         # its fields as --set lines, sizes, defaults
makemidas render quote-card --set quote="Make it simple." --set author="Ada Lovelace" --size portrait --json
```

Built-ins: `quote-card`, `announcement`, `og-image`, `product-promo`,
`title-card`, `lower-third` (transparent) and `stat-card`; run `makemidas
template <id>` for the fields before filling one, and never guess field ids.

- `--set field=value` per field. Text is used as written. Image fields take
  `asset:<id>` (from `makemidas assets`), `generation:<id>[/<n>]` (an image
  made earlier), `background:<id>` (built-in photos the field lists),
  `brand-image:<id>`, or a local JPG, PNG or WebP (kept in the asset library
  first). An empty value clears a field.
- Size: `--size square|portrait|story|landscape|og` (each template lists
  the ones it supports), or `--width W --height H` (200-2048).
- `--format png|webp`, `--scale 2` for a sharper image.
- `--brand <id>` uses another saved brand, `--brand none` none; left out,
  the default brand applies.

Animated templates (title card, lower third, quote card, stat card; `video`
is set in `makemidas templates --json`) render as videos:

```bash
makemidas render title-card --set title="Episode 3" --video --seconds 4 --json
makemidas render lower-third --set name="Ada Lovelace" --set role="Founder" --video --format mov
```

`--format mov` (ProRes 4444) keeps a transparent template's alpha for
editing software; an MP4 of it sits on `--matte #rrggbb` (chroma green by
default).

## 2. Render the user's own HTML

```bash
makemidas html card.html --css card.css --size og --json
cat card.html | makemidas html - --width 1080 --height 1350
makemidas html intro.html --video --seconds 6 --size landscape --json
```

Write the page for the viewport size. Rules the server enforces:

- No JavaScript runs. Motion comes from CSS animations: with `--video` they
  play from the start over the length (5 seconds by default, 2-15);
  `html[data-motion]` is set and `--mm-seconds` holds the length. An
  animation that never stops fills at most 10 seconds.
- Images: data URLs, or the user's files as `asset:<id>` and
  `generation:<id>[/<index>]` in `src` or `url()`. Upload a local image
  first with `makemidas assets upload <file> --json` and use its id.
- Fonts: Google Fonts (`<link>` or `@import` of
  `fonts.googleapis.com/css2`). Every other URL is removed.
- At most 512 KB of HTML and CSS and 3,000 elements. `--transparent` keeps
  unpainted areas transparent.

Render once, look at the image (open the saved file), and fix the layout
before rendering variants.

## 3. Save a page as a template

When the user will reuse a design with new text, save it with fields:

```bash
makemidas template save card.html --css card.css --name "Launch card" --fields fields.json --width 1200 --height 630 --json
makemidas render <saved-id> --set title="Spring sale" --set photo=asset:<id>
makemidas template update <saved-id> card.html      # or --name, --fields, --css
makemidas template delete <saved-id> --yes          # only when the user asks
```

Placeholders in the page: a text field fills the element with
`data-var-text="<id>"`, an image field sets `<img data-var-src="<id>">`, a
color field sets the CSS variable `--<id>`, a choice sets `data-<id>` on
`<html>`. `fields.json` is a list such as:

```json
[
  { "id": "title", "type": "text", "label": "Title", "default": "Hello", "maxLength": 80 },
  { "id": "accent", "type": "color", "label": "Accent", "default": "#ff5a1f" },
  { "id": "photo", "type": "image", "label": "Photo" },
  { "id": "layout", "type": "choice", "label": "Layout", "default": "left",
    "options": [{ "value": "left", "label": "Left" }, { "value": "right", "label": "Right" }] }
]
```

Saving is free; an account keeps up to 100 templates. Saved templates list
in `makemidas templates custom` and render like built-ins, also as videos.

## Errors

Exit 2: bad input (unknown template or field, a page over its limits, a size
the template doesn't take); read the message, it names the field. 3: signed
out. 4: no free renders left and not enough credits. 5: the render failed.
6: network or server error: a video render may have started anyway, so look
for it with `makemidas list --json` before running it again; an image render
can be retried once. 7: a video still rendering: `makemidas get <id>
--wait`.

In ChatGPT, Claude or another MCP client, the MCP tools `list_templates`,
`render_template_image`, `render_template_video`, `render_html_image`,
`render_html_video`, `save_template`, `get_template` and `delete_template`
do the same.
