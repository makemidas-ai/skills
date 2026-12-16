# MakeMidas skills: AI image, video and audio generation for AI agents

Agent skills and a plugin that let Claude Code, Cursor, Codex, OpenClaw and
other coding agents make AI images, videos, short films, music, sound
effects, voiceovers, talking avatars, transcripts and exact-text template
images with Nano Banana, GPT Image, Seedream, Veo,
Kling, Seedance, Suno, Lyria, Gemini TTS, Whisper and more through
[MakeMidas](https://makemidas.com), paid with your MakeMidas credits. The
skills drive the [MakeMidas CLI](https://github.com/makemidas-ai/cli), and
the plugin adds the MakeMidas MCP server, which also works in ChatGPT and
Claude.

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

The [`makemidas`](plugins/makemidas) plugin bundles all fifteen skills and
the MakeMidas MCP server.

## Install

Claude Code:

```bash
/plugin marketplace add makemidas-ai/skills
/plugin install makemidas@makemidas-skills
```

Any agent that reads skills (the first command lists the skills to pick from; the second adds one):

```bash
npx skills add makemidas-ai/skills
npx skills add makemidas-ai/skills --skill makemidas-video
```

Or add only the MCP server:

```bash
claude mcp add --transport http makemidas https://makemidas.com/api/mcp
```

## Developing the skills

Run `node scripts/check.mjs` before a release: it checks each skill's front
matter, links and line length, and that every manifest carries one version.

Docs: https://makemidas.com/skills · https://makemidas.com/developers · License: MIT
