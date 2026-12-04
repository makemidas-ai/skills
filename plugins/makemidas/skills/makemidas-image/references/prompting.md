# Writing an image prompt

Read this when you write or rewrite an image prompt yourself. A prompt the
user wrote and wants used as it is goes to the model unchanged.

## Order

Write it as a photographer or illustrator would brief it, in natural
sentences, in this order:

1. What the image is for, and its subject.
2. The composition: shot size, angle, where the subject sits, empty space
   (leave room where a headline will go).
3. What must stay exactly as given.
4. The setting.
5. Light, and the lens or medium.
6. Materials and texture.
7. Palette and mood.
8. What to leave out.

One to three rich sentences are enough for most images. Say what you want
rather than what you don't ("an empty street", not "no people"). Skip
quality words such as "masterpiece, 8K, best quality": they add nothing.

Example:

> Premium editorial photo for a skincare launch: a cobalt glass serum bottle
> on wet black stone, slightly below center with clean space above for a
> headline. Soft white key light from the left and a thin blue rim light
> show the thick glass and the condensation. Quiet, tactile, realistic.

## References

Give each reference a role in the prompt, in the order of the `--ref`
flags, and say what to take from each and what not to take:

> Image 1 is the base scene. Image 2 is the exact product: keep its shape,
> colors and logo. Image 3 is the lighting only; take nothing else from it.

Two to four strong references beat many weak ones. A style reference should
not bring its people, objects or text along: say so.

## Small fixes

For a small fix to an image you like, pass it as the reference and change
one thing, instead of starting again from text:

> Keep everything else exactly the same. Move the bottle a little lower and
> leave more empty space above it. Add no new objects or text.

## Text in the picture

Image models misspell and redraw words, logos and prices. Keep short words
in double quotes when they must appear, and check them letter by letter;
for anything that must be exact, make the picture without text and lay the
words on with makemidas-templates.
