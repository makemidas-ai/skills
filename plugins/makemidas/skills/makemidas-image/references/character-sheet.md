# A reusable person, mascot or presenter

Read this when someone or something must look the same across many images
and clips: the user, a presenter, a mascot, a recurring character.

## Sources

- **A real person:** a few clear, recent photos of the same person, ideally
  a front face, a three-quarter or side view, and one showing the body and
  clothes. Only the user, or someone who agreed to it. In a group photo, ask
  which person is meant.
- **An invented character:** a short brief: age, build, face, hair,
  clothes, colors, personality.

Choose the clearest face photo as the main reference and say what each of
the others gives (the side view, the clothes). Don't mix photos of
different ages, haircuts or outfits into one identity.

## Make the sheet

One image, `--aspect 3:2` or `16:9`, with the face photo as the first
`--ref`:

> Character reference sheet of the same person as in the first image. The
> first image is the exact face: keep the face shape, eyes, hairline and
> skin. The second image gives only the clothes. One large three-quarter
> face portrait, a full-body front view and a side view, identical face,
> hair and clothes in every view. Soft even studio light, plain neutral
> background. No text, labels, borders or extra people. Don't beautify or
> change the person.

Check the face, hairline, skin tone, body proportions and clothes in every
view, and ask the user whether it looks right before anything else uses it.

## Save and reuse it

- Once the user approves the sheet, save it as a character (CLI 0.8.0):
  `makemidas characters create "Mia" --from <generationId> --description
  "short red bob, green raincoat" --json` (`--image n` picks another output
  of that generation). Add the best original photo of a real person, or
  more views, with `makemidas characters add <id> photo.jpg`. Up to 20
  characters and 10 images each. Older CLIs: the user saves it on
  makemidas.com/dashboard/characters.
- Use it with `--character <id>` on `makemidas image`, `video` and
  `avatar`, and `--characters <id,…>` on films.
- Keep the clean face portrait as a file of its own (or in the asset
  library with `makemidas assets upload <file> --tag <name>`): close-ups
  and talking avatars need a face, not a sheet.
- A sheet is a reference, never a video's first frame: make a clean scene
  image from it first, at the video's aspect ratio.
