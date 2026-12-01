# Beachhead (TAM · SAM · SOM) — LinkedIn GIF

A self-contained [Remotion](https://remotion.dev) project (sowly.ai brand, with headshot)
for the "10% of a niche beats 1% of everything" post. Two routes to 30 customers of €20k:
option A spreads over 5,000 organisations in 5 segments (0.6% needed), option B picks one
segment of 300 home-care organisations (10% needed), shown as TAM/SAM/SOM circles.

- **Format:** 1080×1080 composition, 15 fps, 6 s seamless loop (90 frames), rendered at
  1200×1200 for the GIF. The loop starts and ends on the finished visual; in between the
  five segments in A flash one by one and a referral chain lights up through B's customers.

## Render

```bash
npm install
npm run still           # out/beachhead.png
npm run frames          # out/frames/element-00.png … (1200x1200)
ffmpeg -framerate 15 -i out/frames/element-%02d.png -vf "palettegen=max_colors=128:stats_mode=full" out/palette.png
ffmpeg -framerate 15 -i out/frames/element-%02d.png -i out/palette.png \
  -lavfi "paletteuse=dither=sierra2_4a:diff_mode=rectangle" -loop 0 out/beachhead.gif
```

In this container, add
`--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`.
