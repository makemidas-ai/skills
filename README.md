<h1 align="center">MakeMidas skills</h1>

<p align="center"><strong>Let Claude Code, Codex, Cursor, Gemini CLI or OpenClaw make AI UGC ads, product photos, short films, voiceovers and music, and save them as files in your project.</strong><br>
Fifteen agent skills plus a plugin that adds the <a href="https://makemidas.com/developers?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_en">MakeMidas MCP server</a>. Nano Banana, GPT Image, Seedream, FLUX, Veo, Kling, Seedance, Wan, Suno, Gemini TTS, Whisper and more, on one balance of <a href="https://makemidas.com/?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_en">MakeMidas</a> credits.</p>

<p align="center">
  <a href="plugins/makemidas/.claude-plugin/plugin.json"><img src="https://img.shields.io/github/package-json/v/makemidas-ai/skills?filename=plugins%2Fmakemidas%2F.claude-plugin%2Fplugin.json&label=plugin" alt="Plugin version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
  <a href="https://github.com/makemidas-ai/cli"><img src="https://img.shields.io/npm/v/@makemidas/cli?label=cli&color=cb3837" alt="MakeMidas CLI on npm"></a>
</p>

<p align="center"><strong>English</strong> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a></p>

<p align="center">
  <a href="https://makemidas.com/showcase/ugc-ad-mug-v2.mp4"><img src="https://makemidas.com/showcase/ugc-ad-mug-v2-poster.webp" width="260" alt="A young woman holds a sage-green travel mug up to her phone camera and talks about it, a 9:16 UGC-style ad made with MakeMidas"></a><br>
  <sub>A talking UGC ad an agent can make with <code>makemidas-image</code>, <code>makemidas-voiceover</code> and <code>makemidas-avatar</code>, for 56 credits (about $0.45–$0.56) on 2026-12-13. Click to play.</sub>
</p>

## Install

| Where you work | Command |
|---|---|
| Claude Code (skills and the MCP server) | `/plugin marketplace add makemidas-ai/skills`<br>`/plugin install makemidas@makemidas-skills` |
| Codex, Cursor, Gemini CLI and any agent that reads skills | `npx skills add makemidas-ai/skills` (lists the skills to pick from)<br>`npx skills add makemidas-ai/skills --skill makemidas-video` (adds one) |
| OpenClaw | [`makemidas` on ClawHub](https://clawhub.ai/hypercube67-formal/makemidas) |
| ChatGPT | [MakeMidas plugin for ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6aee9d8fc1ec81919f9929fcdf6f24b8) |
| The MCP server only | `claude mcp add --transport http makemidas https://makemidas.com/api/mcp` ([other apps](https://makemidas.com/developers?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_en)) |

The skills run the [MakeMidas CLI](https://github.com/makemidas-ai/cli). The agent installs it or runs it through `npx` (Node.js 20 or newer), and you sign in once in your browser.

## Try these prompts

```text
Use MakeMidas to make a 9:16 UGC ad for the product in ./mug.jpg. A young creator holds it and says one line about keeping coffee hot. Show me the price before you spend.
```

```text
Make a set of Amazon images for ./serum.png with MakeMidas: a white-background main image, a lifestyle shot and a detail shot, all with the same look.
```

```text
Write and storyboard a 15-second TikTok ad for our cold brew with MakeMidas, show me the storyboard and its price, and make it after I approve.
```

```text
Transcribe ./talk.mp4 with MakeMidas, cut the ums and long pauses, and burn in word-by-word captions on my computer.
```

## What the agent will and won't do

- **It prices paid work first.** Each skill declares its cost boundary in its front matter (`metadata.cost-boundary`: `free`, `plan-first`, `quote-then-confirm` or `staged-confirm`) and has a Cost section. A skill that spends credits has the agent run `makemidas estimate`, show you the price and pass `--max-credits` once you agree; film projects charge each stage only at a price you approve.
- **It does not pay twice.** Every paid request from the CLI carries an `Idempotency-Key`, and the MCP tools that spend credits take an `idempotency_key` argument with the same rules. A retry with the same key returns what the first attempt made instead of charging again; when an answer is lost, the agent checks what was made before it asks again.
- **It keeps free work local.** Captions, cuts and frame grabs run on your computer with FFmpeg and HyperFrames and cost nothing.
- **It saves files where you work**, so results go into your repo, your editor or your own cut.
- **It needs an account.** Everything else runs on MakeMidas and spends your credits. Packs start at $10 for 1,000 credits, and an account that hasn't paid gets 10 free credits for Midas Lite images each day it signs in on the website ([pricing](https://makemidas.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_en)).

## The skills

| Skill | For |
|---|---|
| [`makemidas`](plugins/makemidas/skills/makemidas) | Setup, sign-in, credits, prices, past generations; routes to the others |
| [`makemidas-image`](plugins/makemidas/skills/makemidas-image) | Images from a prompt or pictures; compare image models |
| [`makemidas-product-photoshoot`](plugins/makemidas/skills/makemidas-product-photoshoot) | A consistent set of product images from photos of the real product: hero, lifestyle, details, sized for each store |
| [`makemidas-video`](plugins/makemidas/skills/makemidas-video) | Video clips from text, a first frame or first and last frames |
| [`makemidas-film`](plugins/makemidas/skills/makemidas-film) | Short films, ads and TikTok/Reels videos: script, storyboard, approved frames and clips, talking shots, subtitles, one assembled MP4 |
| [`makemidas-film-edit`](plugins/makemidas/skills/makemidas-film-edit) | Re-cut a finished film on your computer with HyperFrames: word-by-word captions, slow push-ins instead of frozen frames, edits in plain words; free |
| [`makemidas-creative-director`](plugins/makemidas/skills/makemidas-creative-director) | On-brand ideas from your brand, characters and asset library, then made |
| [`makemidas-templates`](plugins/makemidas/skills/makemidas-templates) | Exact text: OG images, quote cards, lower thirds, title cards, and your own HTML as images or CSS-animated videos |
| [`makemidas-avatar`](plugins/makemidas/skills/makemidas-avatar) | Talking avatars: a portrait lip-synced to a voice track, for presenters and UGC ads |
| [`makemidas-music`](plugins/makemidas/skills/makemidas-music) | Songs, instrumentals and jingles |
| [`makemidas-sound-effects`](plugins/makemidas/skills/makemidas-sound-effects) | Sound effects and seamless loops |
| [`makemidas-voiceover`](plugins/makemidas/skills/makemidas-voiceover) | Text to speech |
| [`makemidas-transcribe`](plugins/makemidas/skills/makemidas-transcribe) | Transcripts and subtitles |
| [`makemidas-captions-and-cuts`](plugins/makemidas/skills/makemidas-captions-and-cuts) | Cut a talking video on its words (retakes, um and uh, pauses) and burn in word-by-word captions, on your computer; free |
| [`makemidas-edit`](plugins/makemidas/skills/makemidas-edit) | Background removal, image and video upscaling, splitting voices from background sound, dubbing videos into other languages |

The [`makemidas`](plugins/makemidas) plugin bundles all fifteen skills and the MakeMidas MCP server. Need prompts that already work? See [awesome-product-photo-prompts](https://github.com/makemidas-ai/awesome-product-photo-prompts).

Coming from another tool? See how MakeMidas compares with [HeyGen](https://makemidas.com/alternatives/heygen?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_en), [Higgsfield](https://makemidas.com/alternatives/higgsfield?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_en) and [OpenArt](https://makemidas.com/alternatives/openart?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_en).

## Developing the skills

Run `node scripts/check.mjs` before a release: it checks each skill's front
matter, links and line length, and that every manifest carries one version.

Docs: [makemidas.com/skills](https://makemidas.com/skills?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_en) · [makemidas.com/developers](https://makemidas.com/developers?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_en) · License: MIT
