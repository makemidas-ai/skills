# Sizes and rules by channel

Common sizes and rules as of late 2026. Stores change their rules: when
the user is about to upload, tell them to check the store's current image
guide. Pick the aspect ratio from the model's list
(`makemidas models <id>` shows it); make at 2K, or upscale
(`makemidas upscale <file> --scale 2`) when the store wants larger files.

| Channel | Aspect ratio | Size to aim for | Notes |
|---|---|---|---|
| Amazon main image | 1:1 | 1,600 px or more on the long side (zoom needs 1,000+) | Pure white background, the product filling about 85% of the frame, no text, logos, props or extra items. Use the real photo, not a generated one (below) |
| Amazon other images | 1:1 | as above | Lifestyle, details, in use, scale; text and infographics allowed |
| Shopify | 1:1 (or one ratio for the whole catalog) | 2,048 × 2,048 | Keep one ratio across products so grids line up |
| Taobao / Tmall / JD main image | 1:1 | 800 × 800 or more | The first image is usually on white or a clean background; later images may carry selling points |
| Instagram / Facebook feed | 4:5 | 1,080 × 1,350 | 1:1 also works |
| Stories, Reels, TikTok, Douyin | 9:16 | 1,080 × 1,920 | Keep the product out of the top and bottom 15%, where the app's buttons sit |
| Xiaohongshu (RED) | 3:4 | 1,080 × 1,440 | Natural, lived-in scenes do better than studio shots |
| Pinterest | 2:3 | 1,000 × 1,500 | |
| Website hero banner | 16:9 or 21:9 | 2,560 px wide or more | Leave space for the headline |

## The main marketplace image

Marketplaces want the main image to show the real product exactly as the
buyer gets it. Make it from the real photo, not a generated one:

```bash
makemidas remove-bg product.jpg --keep --tag <product> --json
```

then place the cutout on pure white at the store's size with an image tool
on the user's computer, or ask the user to. With ImageMagick, the product
filling 85% of a 1,600 px square:

```bash
magick cutout.webp -resize 1360x1360 -background white -gravity center \
  -extent 1600x1600 main.jpg
```

Generated shots serve the secondary images, ads and
social posts, where a scene is welcome.

## One set, several channels

Make the hero and the set in the main channel's ratio first. For another
channel, make the same shot again with the same prompt, references and
look line, changing only `--aspect`; don't crop a 1:1 into a 9:16.
