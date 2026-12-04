# Writing a music prompt

Read this when you write or rewrite a music prompt yourself. A prompt the
user wrote and wants used as it is goes to the model unchanged.

## Order

Describe the music in this order:

1. What it is for (a song, a bed under a voice, a jingle, a sting) and how
   long.
2. Genre and era.
3. Tempo (a BPM) and key or feel.
4. The instruments.
5. How it unfolds in time: "solo piano first, drums join after eight
   seconds, a lift at the end, a clean ending". Say "only" when a part must
   stay sparse, or the model fills it.
6. The voice (range, tone, language, how close) or "instrumental".
7. The few things to leave out.

Describe the sound, never a named artist, band or song.

## Under a voiceover

Ask for a sparse arrangement with no lead melody and nothing busy in the
voice's range, and use `--instrumental`. Example:

> Thirty-second calm product-film bed, minimal electronic soul at 96 BPM in
> A minor: warm bass, soft rim clicks, a two-note glassy synth motif. Starts
> almost empty, bass enters after eight seconds, one gentle lift near the
> end, then a clean two-second tail. Instrumental, sparse, no lead melody.

## Songs

With the user's lyrics, pass them in `--lyrics` exactly as written and keep
the prompt for the style. Without lyrics, say whether the model may write
them and what about. Say where the voice comes in ("vocals after an
eight-second intro") and how it should sound as a performance: range, tone,
intimacy, language.
