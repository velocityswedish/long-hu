# Velocity look: 10 daily themes, mascots, thumbnails

The live scene is `../scene/`; this folder only holds tools for previewing it.

## How a day's look is chosen
`config.theme_for()` picks one of 10 themes by date (`config.THEMES`, rotating every day).
Set `VELO_THEME=<name>` to force one. The theme goes into the timeline (`"theme"`, `"theme_index"`) and drives:
- the illustrated world + mascot (`scene/worlds.js`, `scene/worlds2.js`, `scene/mascots.js`)
- the background music key/tempo/chords (`engine/audio.MUSIC_VARIANTS`)
- the thumbnail (`scene/thumb.html`, 3 hook layouts; the layout rotates every 10 days, so 30 combinations)

| # | theme | world | mascot |
|---|---|---|---|
| 1 | meadow | sunny hills + white Spanish village | Lana (alpaca) |
| 2 | fiesta | night plaza, papel picado, string lights | Ajo (axolotl) |
| 3 | beach | Mediterranean coast, boats, lighthouse | Michi (cat) |
| 4 | snow | snowy cabin, pines, snowman | Coco (bunny) |
| 5 | sunset | desert mesas, retro sun, cacti | Lana |
| 6 | ocean | underwater reef, kelp, fish, bubbles | Ajo |
| 7 | garden | Andalusian patio, azulejos, flower pots | Michi |
| 8 | space | moon, planets, cloud island | Coco |
| 9 | autumn | orange forest, mushrooms, falling leaves | Lana |
| 10 | clay | pastel 3D clay shapes, pedestal | Coco |

## Tools
```
python design-samples/make_samples.py --stills     # 6 stills per theme + sheets, fast
python design-samples/make_samples.py --themes ocean  # real-voice ~77 s video for one theme
python design-samples/e2e_test.py ocean beach      # production path: tts, timeline, mix, renderer, thumbnails
```
Output goes to `design-samples/out/`. The old `thumbnail/` folder is no longer used.
