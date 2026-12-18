# Velocity look: 20 daily worlds, two characters, hook thumbnails

The live scene is `../scene/`; this folder only holds tools to preview, check and share it.
This code is the same in all 32 language projects. Edit it in **Velocity Spanish**, then run `sync_languages.py`.

## How a day's look is chosen
`config.theme_for()` picks one of 20 worlds by date, a different one each day (`config.THEMES`).
Set `VELO_THEME=<name>` to force one. The theme goes into the timeline (`"theme"`, `"theme_index"`) and drives:
- the animated world and its two characters (`scene/worlds*.js`, `scene/mascots*.js`)
- the background music key, tempo and chords (`engine/audio.MUSIC_VARIANTS`)
- the thumbnails (`scene/thumb.html`): 5 hook layouts are rendered in the day's world and one is picked by date.
  The pick advances every 20 days, so the world and layout pairing differs for 100 days.

Two characters: the **buddy** speaks the English line (lip-synced to the English voice) and the **mascot** answers in the
target language. The buddy then says "Your turn!" and the mascot praises in the target language (`LANGUAGE['praise']`).

| # | world | mascot + buddy | # | world | mascot + buddy |
|---|---|---|---|---|---|
| 1 | meadow | alpaca + bunny | 11 | sakura | panda + bunny |
| 2 | fiesta | axolotl + fox | 12 | jungle | axolotl + panda |
| 3 | beach | cat + axolotl | 13 | candy | bunny + panda |
| 4 | snow | bunny + penguin | 14 | aurora | penguin + fox |
| 5 | sunset | alpaca + fox | 15 | balloons | alpaca + cat |
| 6 | ocean | axolotl + penguin | 16 | lanterns | fox + panda |
| 7 | garden | cat + bunny | 17 | lavender | cat + alpaca |
| 8 | space | bunny + panda | 18 | rain | panda + cat |
| 9 | autumn | fox + alpaca | 19 | castle | alpaca + axolotl |
| 10 | clay | bunny + cat | 20 | city | fox + penguin |

## Tools
```
python design-samples/audit.py --themes meadow,aurora   # every phrase, chapter card and thumbnail: text fits, glyphs exist
python design-samples/make_samples.py --stills          # 6 stills per world + contact sheets
python design-samples/e2e_test.py ocean                 # production path: tts, timeline, mix, parallel render, thumbnails
python design-samples/sync_languages.py                 # copy shared code to the other language projects
```
Output goes to `design-samples/out/` (git-ignored). Rendering uses `VELO_WORKERS` browsers in parallel (default min(6, CPUs)).
