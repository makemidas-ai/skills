# Casting and directing a voiceover

Read this when you choose the voice or prepare the script yourself. The
user's own words are read exactly as written; ask before changing them.

## Cast first, then direct

1. **Language first.** Check that the speech model lists the language
   (`makemidas models audio --json`, then `makemidas models <id> --json`
   for its voices and languages). A model that speaks a language does not
   make every voice sound native in it.
2. **Then a voice** whose age, tone and natural energy fit the piece. Keep
   the same model and voice for every line of one project.
3. **Then the delivery.** Gemini TTS takes `--delivery` in plain words:
   "warm and unhurried", "excited, fast", "calm documentary narrator".
   ElevenLabs voices take `--speed` (0.7-1.2) and `--stability` instead:
   lower stability varies more, higher sounds steadier. Change one setting
   at a time.

## Shape the script

- Punctuation is the main control: a comma is a short breath, a full stop
  a pause, an ellipsis a beat, a question mark lifts the end. Break long
  sentences where a speaker would breathe.
- Write numbers, dates, prices, units and acronyms the way they should be
  said when it matters ("twenty twenty-six", "three point five"), and check
  names and brand words. Ask before changing the user's wording.
- Never put directions inside the text ("(whispers)", "[laughs]"): these
  models read them aloud. Put the tone in `--delivery`.
- Keep paragraphs short. A long script can go in one run; split it at
  natural breaks only when parts need a different delivery.

## Length and timing

About 2.5 words a second in English, and about 4 Chinese characters a
second, at a normal pace. A 15-second ad fits about 35 English words or 60
Chinese characters; leave half a second of air at each end when the line
goes over a clip. Voiceovers are priced per 1,000 characters
(`makemidas estimate speech "<text>"`).

## Chinese and other languages

Write the script in the target language and its own script (汉字, not
pinyin) unless the user asks otherwise. For Chinese, pick a voice the model
lists for Chinese, keep sentences short, and use Chinese punctuation
(，。？！) for the pauses. A mixed-language line (a Chinese sentence with an
English brand name) is fine; check how the name comes out.

## Audition before a long read

For a long or important script, first make only its opening sentence or
two, play it to the user (or say you could not listen), and agree the voice
and delivery before the full read.
