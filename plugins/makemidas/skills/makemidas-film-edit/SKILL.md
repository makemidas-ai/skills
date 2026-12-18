---
name: makemidas-film-edit
description: Re-cut a finished MakeMidas film on the user's computer with HyperFrames - word-by-word captions that pop in and light up the spoken word, clips slowed with a gentle push-in where a voiceover line runs longer than its shot (instead of a frozen frame), a music bed under the voice - then keep editing in plain words ("bigger captions", "quieter music", "captions in Chinese style") and render a 1080p MP4. Free: it reuses the clips, voiceover and music already made, nothing is generated. Use when the user wants a better cut, nicer or animated subtitles, word-by-word captions, TikTok-style captions, smoother pacing, or to edit, re-time or restyle a film made with makemidas-film or on makemidas.com; also for "精剪", "重新剪辑", "字幕不好看", "逐词字幕", "卡拉OK字幕", "画面定格太生硬". To make a new film use makemidas-film; for captions or cuts on any other video, makemidas-captions-and-cuts.
license: MIT
metadata:
  cost-boundary: free
  estimated-credits: "0"
---

# Re-cut a film with MakeMidas and HyperFrames

MakeMidas assembles every film on its servers in one fixed style. This skill
cuts the same film again on the user's computer, where you can shape it:
captions that pop in a few words at a time with the spoken word lit,
shots that slow down and push in when their line runs long, and any change
the user asks for. Nothing is generated or charged.

It uses [HyperFrames](https://hyperframes.heygen.com) (open source, by
HeyGen): a video is an HTML page with timed clips and a GSAP timeline,
rendered frame by frame in headless Chrome and encoded with FFmpeg.

## Cost

Free: this skill spends no credits. Everything runs on the user's computer.

## Before you start

1. `makemidas --version`: 0.5.0 or later has `film edit`. If it is missing
   or older, use `npx -y @makemidas/cli@latest` in its place.
2. `makemidas auth status --json`; exit 3 means signed out: `makemidas auth
   login` (the user approves in the browser), or `MAKEMIDAS_API_KEY` from the
   user. Never print the key.
3. Rendering needs Node.js 22+ and FFmpeg (`node --version`, `ffmpeg
   -version`). Without FFmpeg, ask before installing it (`brew install
   ffmpeg` on macOS, the package manager elsewhere). The first render
   downloads a headless Chrome (about 150 MB): say so first.
4. The film id: from the user (the film page on makemidas.com shows it, and
   so does the prompt it offers), or `makemidas film list`. Every clip,
   voiceover and the music must be made (`next` is `assemble`, `assembling`
   or `done`); before that `film edit` exits 2 and says what it waits for.

## 1. Make the project

```bash
makemidas film edit <film-id> -o . --json
```

writes `film-<id8>-edit/`:

- `assets/`: every clip (`clip-<n>.mp4`, `title-card`, `end-card`), each
  voiceover (`voice-<n>`), the music and the caption font.
- `kit.json`: the timeline. Each clip's `start`, `seconds` and
  `playbackRate` (below 1 when its line runs longer than the shot: it plays
  slower and holds its last frame for the rest); each voiceover's `text`,
  measured `seconds` and `words` with the second each is heard (estimated
  from the line and the track, within about 0.2 s); `captions`, the words in
  groups of up to four; the music's volume.
- `index.html`: the film as a HyperFrames composition, ready to render.
- `package.json`: `npm run render`, `npm run preview`, `npm run check`,
  pinned to one HyperFrames release.

## 2. Render and show it

```bash
cd film-<id8>-edit
npm run check     # lint and layout checks; warnings about reading time are expected
npm run render    # renders/film.mp4
```

A 20-second 1080x1920 film renders in about a minute. Before the full
render, check a few frames when you changed the layout:

```bash
npx --yes hyperframes@0.10.11 snapshot --at 1.5,7,12 --no-end -o snaps
```

and look at `snaps/contact-sheet.jpg`. Show the user the MP4 (or a frame)
and ask what to change.

## 3. Change it

Edit `index.html` and render again. Where things are:

| The user wants | Change |
|---|---|
| Bigger or smaller captions, another font weight, outline | `.cap-in` in the `<style>`: `font-size`, `-webkit-text-stroke`, `text-shadow` |
| Another highlight colour | the `#FFC83D` in the word tweens (`color: '#FFC83D'`) |
| Captions higher or lower | `.cap { bottom: … }`. In 9:16 keep them inside `left: 120px; width: 660px` and above `bottom: 700px` or so: TikTok, Reels and Shorts draw buttons and text outside that area |
| Fewer or more words at a time | regroup `kit.json` → `voiceover[].words` and rewrite the `.cap` blocks and their tweens (each group shows from its first word to the next group's first word) |
| No captions | delete the `.cap` blocks and their tweens |
| Music quieter or louder | the `v` values in the music's `data-automation` volume lane (0.16 by default; 0.1-0.25 sits under a voice) |
| Less or more push-in | the `scale` in each `#sN .inner` tween (1.06 for most shots, 1.1 for held ones) |
| A shot shorter or longer | its `<video>` `data-duration` (and `data-playback-rate`); then move every later clip, voice, caption and tween by the same seconds |
| Hard cuts instead of a fade at the end | remove the `#fade` tween |

Rules HyperFrames holds you to (from its docs): animate the `.inner`
wrapper, never the timed `<video>`; keep one paused GSAP timeline at
`window.__timelines['main']`; every `<audio>` needs an `id`; a named font
needs an `@font-face` with a local file (Inter Black ships in
`assets/fonts`); run `npm run check` after each change. For deeper work load
the HyperFrames skills if the user has them (`npx hyperframes skills`).

## 4. Hand it back

- The MP4 is in `renders/film.mp4`. To keep it in the user's MakeMidas
  asset library, `makemidas assets upload renders/film.mp4 --name "<title>
  (re-cut)"` (ask first).
- The project folder stays editable: the user can reopen it later, or run
  `npm run preview` for HyperFrames Studio in the browser.

## Notes

- Talking shots (a character speaking to camera) are already lip-synced to
  their line: the project mutes every clip and plays the voiceover, so the
  line is heard once.
- Chinese and other CJK captions fall back to the renderer's default CJK
  font; for a specific one add an `@font-face` with a local font file.
- Word times are estimates. If a word lights early or late, shift its
  tweens (`tl.fromTo('#cNwM', …, <seconds>)`), or time the voice tracks
  exactly with a local speech-to-text model when the user has one (Whisper
  with word timestamps), then rewrite the times.
- In ChatGPT, Claude.ai or another chat app the MCP tool
  `get_film_edit_kit` returns the same kit, but rendering needs a computer
  with a shell: suggest Claude Code (or another coding agent) with this
  skill.
