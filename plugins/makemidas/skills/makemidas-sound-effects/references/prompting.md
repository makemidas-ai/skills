# Writing a sound effect prompt

Read this when you write or rewrite a sound prompt yourself. A prompt the
user wrote and wants used as it is goes to the model unchanged.

## Order

Describe the sound itself, in this order:

1. What makes it and what it does.
2. The materials touching: "leather boots on wet gravel".
3. How it unfolds: attack, body and tail, or a short sequence ("slides,
   tips over, shatters").
4. How near it is and the space: close and dry, a large stone hall,
   outdoors at night.
5. Its texture and weight.
6. What to leave out: "no voices, no music".

One clear sound beats several competing images.

## Kinds of sound

- One-shot: describe the attack, the body and the tail. "A heavy steel
  latch releases: a short hiss, one dense metal clunk, a half-second decay
  in a dry concrete room, no voices, no music."
- Foley: name who or what moves, the surface, the pace and the weight.
  "Three slow boot steps on damp gravel, heavy adult, close microphone, no
  cloth rustle."
- Ambience: describe the sound field, not a story, and how often things
  happen. "Quiet city rooftop before dawn: distant traffic wash, a soft
  ventilation hum, an occasional far-off bird, no speech."
- Loops: use `--loop` (and `--bpm`) and ask for an even texture with no
  clear start or end.

Make several distinct sounds as separate runs when each needs its own
timing.
