# Editing a storyboard

Read this before you rewrite shots with `makemidas film update <id> --file
shots.json`, or when the user wants to plan a film without making it yet.

## Planning only

When the user asks for a script, a shot list or a storyboard and not the
film, run `makemidas film new … --max-credits <n>` (writing costs a few
credits), show the script and shots with `makemidas film get <id>`, and
stop there. Approving frames is a separate yes; approving the film is
another.

## Shot rules

- One purpose per shot: one subject, one action, one camera move.
- A look line: the same short description of palette, light, lens and
  medium in every shot prompt, word for word.
- An identity line: the same words for each character's face, hair and
  clothes in every shot they appear in, plus their `characterId` when they
  are in the cast.
- People as the user describes them (age, looks, a style such as an
  elderly character or gritty realism). Where the looks are left open: an
  attractive young adult, about 20 to 30, fresh and natural, with clear,
  smooth skin and a look of their own (heritage, hair, clothes); no
  wrinkles, acne or "skin texture" nobody asked for.
- Shot prompts in English, self-contained (no "same as before"); the
  narration and on-screen words stay in the user's language.
- Spoken lines short enough for the shot: about 2.5 English words or 4
  Chinese characters a second, with a little air at each end. Split a
  long line over two shots rather than squeezing it.
- No text, logos or prices drawn by the video model; titles, names and
  captions come from the film's cards, lower thirds and subtitles.
- Keep each shot's `id` when you edit it, so its approved frame is kept.

## Talking shots

`"type": "talking"` with a cast `characterId` and a `voiceover` line has
that character say the line to camera, lip-synced. Use it for a presenter
or a creator speaking; use ordinary shots with narration when no face needs
to speak. One line per talking shot, within the avatar model's limit.

## Check before approving frames

Read `settings.storyboardCheck` (`film get <id> --json`). If it says there
is no surprise, or the opening question has an obvious answer, rewrite the
brief and write again before spending on frames.
