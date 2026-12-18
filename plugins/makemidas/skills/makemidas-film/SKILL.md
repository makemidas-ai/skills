---
name: makemidas-film
description: Make a short film, ad, short vertical social video (TikTok, Reels, Shorts) or multi-shot video with the MakeMidas CLI film projects - a brief becomes a script and storyboard, the user approves the first frames and then the film at the credits shown, and MakeMidas generates every shot (Seedance, Kling, Veo...), talking shots lip-synced to a cast character, the voiceover and music, burns in subtitles, adds title and end cards and name captions, and assembles one MP4; or download the pieces and a timeline to cut it yourself with ffmpeg. Use when the user wants a short film, a video ad, a TikTok or Reels video, a trailer, a product story, an explainer with several scenes, or a storyboard turned into video; also for "做一部短片", "做个广告片", "短视频", "分镜", "多镜头视频". For one clip use makemidas-video. Spends the user's MakeMidas credits, approved stage by stage.
license: MIT
metadata:
  cost-boundary: staged-confirm
  estimated-credits: "a few for the script, then each stage at the price film get shows"
---

# Short films with MakeMidas

A film project runs in stages, and each paid stage runs only at a price the
user approved:

1. **Storyboard**: the chosen text model writes a script and a list of shots
   (charged by the tokens it writes, usually a few credits).
2. **Frames**: an image model draws each shot's first frame.
3. **Film**: a video model animates each frame, a voiceover model reads the
   narration, a music model scores it, and MakeMidas assembles the film
   (assembly is free).

## Cost

Each paid stage runs only at a price the user approved:

1. Writing the script and storyboard costs a few credits: say so, and cap it
   with `--max-credits`.
2. `makemidas film get <id>` shows the next stage's price. Ask the user, and
   approve only after they say yes, with `--quoted-credits <n>`. A budget
   the user already gave ("up to 50 credits") counts as a yes for runs
   within it.

## Before you start

1. `makemidas --version` (0.4.0 or later has `--style`, subtitles, cards
   and talking shots; 0.3.0 has `film`). If missing, use
   `npx -y @makemidas/cli` in its place (Node.js 20+).
2. `makemidas auth status --json`; exit 3 means signed out: `makemidas auth
   login`, or `MAKEMIDAS_API_KEY` from the user. Never print the key.
3. Videos need a plan or credit pack. `makemidas credits --json` shows the
   balance.

## 1. Write the brief and the storyboard

A good brief says what the film is for, who watches it, the story beats, the
look (palette, light, lens, era), the shape (`9:16` for Reels/TikTok/Shorts,
`16:9` for YouTube, `1:1` for feeds) and any line of narration. If the user
gave only a topic, write the brief with them first; for a brand, read it
(`makemidas brands default`) and follow the makemidas-creative-director
skill.

```bash
makemidas film new "<brief>" --seconds 20 --aspect 9:16 --max-credits 40 --json
```

- `--seconds` 10-120 (about how long; the model picks clip lengths the video
  model makes). Left out: 30, or 15 for a social video.
- `--style social` for TikTok, Reels or Shorts: the script is written to
  stop the scroll (a format viewers know with one surprise, a question in
  the first two seconds, no pitch; the product may appear as a prop, but no
  logo or claim), vertical 9:16, about 15 seconds, subtitles on. `--style
  film` (default) tells a story.
- Finish: `--subtitles on|off` burns the voiceover in as subtitles;
  `--title-card` and `--end-card` take `on`, `off` or a title, for an
  animated card at the film's size (its text defaults to the film title and
  the brand name; 1 credit per started 5 seconds each, approved with the
  film); `--lower-thirds on` shows each speaker's name the first time they
  speak (within the day's free template renders).
- Cast: `--characters <id,…>` adds up to 4 saved characters (`makemidas
  characters --json`); shots can then use them by `characterId`.
- Cheapest useful settings for a first cut: `--video-model
  bytedance/seedance-2.0-mini -r 480p --frame-model
  black-forest-labs/flux-3-image-klein --music-model none`. Better looks
  cost more; check `makemidas models video --json` for per-second prices.
- Other settings: `--text-model`, `--speech-model`, `--voice <id|default>`,
  `--music-model`, `--music-prompt`, `--transition cut|fade|crossfade`,
  `--clip-audio`, `--brand <id|none>` (left out: the default brand),
  `--avatar-model` (talking shots).
- If the script model is not served in the user's region, the write fails
  with its credits returned and a suggested model: rerun with
  `--text-model <suggested>`.
- `--no-write` creates the project without writing; `makemidas film write
  <id> --max-credits 40` writes (or rewrites) it later.

Show the user the script and the shots (`makemidas film get <id>`), and
offer changes. Before you edit the shots, or when the user wants only a
plan, read [references/storyboard.md](references/storyboard.md). The script
model also returns a self-check
(`settings.storyboardCheck` in `film get <id> --json`: the question the
opening raises, the shot that pays it off, the one surprise, the feeling, a
one-sentence retell). Read it: if it says there is no surprise or the
answer to the opening is obvious, rewrite the brief and write again before
approving frames. To edit, write the whole storyboard to a JSON file (a list of
shots with `prompt` and `duration`; keep each shot's `id` to keep its frame)
and run `makemidas film update <id> --file shots.json`. Shot prompts work best
in English, self-contained, repeating the same character and style words in
every shot.

A talking shot (`"type": "talking"`, with a `characterId` from the cast and
a `voiceover` line) has that character say the line to camera: its frame is
drawn facing the camera and the avatar model lip-syncs it in place of a
video clip, priced per second of the line. A line longer than the avatar
model takes is refused, so split long lines over shots.

## 2. Approve the frames

`makemidas film get <id> --json` gives `next` and `pendingCredits`. **Tell
the user the price and wait for their yes**, then:

```bash
makemidas film approve <id> frames --quoted-credits <pendingCredits> --wait --json
```

Frames start within a minute. Show them (`shots[].frame.url`) and redo any
the user dislikes: `makemidas film redo <id> <shot-number> frame
--max-credits 20`.

## 3. Approve the film

Again show the price (`pendingCredits`) and wait for a yes:

```bash
makemidas film approve <id> film --quoted-credits <pendingCredits> --wait -o . --json
```

`--wait` follows the clips, the voiceover, the music and the assembly
(default 15 minutes, `--timeout <min>`), and saves `film-<id>.mp4` (and
`film-<id>.srt` when it has subtitles) when it is done. Assembling is free,
up to 5 renders per film in any 24 hours; a change to subtitles or music or
a redone shot renders again. To not block your shell, leave out `--wait`
and run `makemidas film get <id> --wait -o .` later (in the background).
While the film assembles, poll every 5-10 seconds: each check moves the
render along. Before showing the film, look at a contact sheet of it:
`makemidas frames film-<id>.mp4 --count 9` (free, needs FFmpeg), then open
`film-<id>-frames/sheet.jpg`.

- Redo one piece: `makemidas film redo <id> <shot> clip|voice --max-credits
  <n>` (a frame redo after approval also remakes that clip). After approval
  only the voiceover model and voice can change: `makemidas film update <id>
  --speech-model <id> --voice <id>`, then redo the voice.
- Paused (out of credits, exit 4): the user tops up, then `makemidas film
  resume <id>`.

## A better cut, on the user's computer

When the film is done and the user wants nicer captions (word by word,
the spoken word lit), smoother pacing where a line outruns its shot, or any
edit MakeMidas doesn't make, follow the makemidas-film-edit skill: `makemidas
film edit <id>` writes a HyperFrames project from the same pieces, rendered
locally for free.

## Cut it yourself

```bash
makemidas film download <id> --pieces -o ./cut
```

saves every clip (`title-card`, `clip-<n>`, `end-card`), voiceover and the
music and `timeline.json` (each piece's `kind`, `start`, `duration` and
local `file`, plus `transition` and a `howTo`). A clip marked `talking`
already carries its line as sound: keep its sound and skip that voiceover,
or the other way round. Trim
each clip to its duration, join them (`concat`, or `xfade` for fades), lay
each voiceover at its start (`adelay`), put the music under at about 0.3
volume (`amix`), and encode H.264 + AAC. Do this when the user wants their
own music, a different cut or an edit MakeMidas doesn't make.

To share the film, the user asks for a share link on the film's page on
makemidas.com (`webUrl`); links go live after a review.

## Prices and rules

- Never pass `--quoted-credits` the user hasn't agreed to. Without
  `--quoted-credits` or `--max-credits`, paid steps print the price and exit 2;
  a changed price answers `price_changed` and charges nothing.
- Exit codes: 2 bad input or nothing to approve, 3 signed out, 4 not enough
  credits / paused / over `--max-credits`, 5 a piece or the assembly failed,
  6 network, 7 still working. After 6, run `makemidas film get <id> --json`
  to see what started before approving or redoing anything again.
- A failed or disliked shot is not permission to redo it: show it, suggest
  the fix and its price, and run `film redo` when the user says so.
- Don't put real people in films without their consent.
- In ChatGPT, Claude or another MCP client, the MakeMidas MCP tools
  `create_film_project`, `get_film_project`, `update_storyboard`,
  `approve_film_project`, `redo_film_shot` and `assemble_film` do the same.
