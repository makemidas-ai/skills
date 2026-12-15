# Planning and writing a video prompt

Read this when you plan a clip or write its prompt yourself. A prompt the
user wrote and wants used as it is goes to the model unchanged.

## Start from a picture

When a face, a product, an outfit or a place must look a certain way, make
or pick the first frame as an image first (makemidas-image, at the clip's
aspect ratio, with the same references), show it to the user, and animate
that frame with `--ref`. The video model then moves a picture the user has
seen instead of inventing one. Skip this when the user asks for text to
video or hands you the frame. Say first that the plan includes that image
and what it costs.

For several clips that belong together, write one look line (palette,
light, lens, medium) and paste it word for word into every frame and clip
prompt, and reuse the same references. A short film with several shots
belongs in makemidas-film.

## Write the prompt

One subject action and one camera move per clip, described in the order
they happen:

1. The opening frame.
2. What the subject does.
3. How the camera moves.
4. What moves around them (wind, water, a crowd).
5. The sound, if any.
6. How the clip ends.

Simple moves (a slow push-in, a pan, an orbit) come out better than busy
ones. With a first frame, describe the motion, not the picture again. Keep
spoken lines short: about two words per second of clip, in quotes.

Example, with a first frame:

> The fox lifts its head from the snow and looks toward the camera. The
> camera pushes in slowly. Fine snow starts to fall and drifts across the
> frame. Quiet wind. It ends on the fox's face, eyes on the lens.

## People

What the user says about a person (age, looks, or a style such as gritty
realism or an elderly character) is kept as written. Only where the looks
are left open, the person is an attractive young adult, about 20 to 30,
fresh and natural: clear, smooth skin with an even tone, bright eyes, neat
hair. Add no wrinkles, acne, pores or "skin texture" nobody asked for, and
give each person a look of their own (heritage, hair, clothes) instead of a
default face. Put that look in the first frame's prompt, and repeat the
same words in every clip they appear in.

## References

`--frame-mode reference` treats the images as references, not frames: name
what each one gives ("the woman from the first image, holding the bottle
from the second"). Two to four strong references are enough.

## Speech in a clip

Pick one way per clip where someone talks:

- **The video model speaks** (`--audio` on a model whose listing has sound):
  quote the line and name who says it. Quick, but the model invents the
  voice, and it can change from clip to clip. Fine for a one-off.
- **An exact or recurring voice with a face on screen:** make the line
  first with makemidas-voiceover, then lip-sync a portrait or a clean frame
  to it with makemidas-avatar. For several talking shots in one piece, use
  makemidas-film with talking shots.
- **Narration with no one speaking on screen:** prompt the clip with "no
  dialogue, no music", make the voiceover separately, and lay it on the
  clip (on the user's computer with FFmpeg, or in a film). Make one music
  track for the whole piece instead of music in every clip.
