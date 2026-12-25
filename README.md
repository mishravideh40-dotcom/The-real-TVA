# Marvel Civilization

The Marvel Cinematic Universe as a strategy-game map, from the Big Bang to Avengers: Doomsday. Every turn is one event, on hex maps of Earth, the cosmos and the multiverse.

- 211 turns from the movies and shows
- A narrator and acted character voices
- An original score and sound effects
- 17 decisions that open 22 What If endings
- Search for any hero, movie, show or place

The last six turns cover Avengers: Doomsday and stay hidden until you ask for them. Other turns contain spoilers for the movies and shows they come from.

## Run it

It is a plain static site with nothing to install or build. Browsers block the data files if you open `index.html` straight from a folder, so start a small server in this folder:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## What is where

| Path | What it holds |
| --- | --- |
| `index.html`, `css/`, `js/` | The page. `js/art.js` draws the portraits, emblems and terrain, and `js/app.js` runs the game. |
| `data/events.json` | The turns |
| `data/choices.json` | The decisions and What Ifs |
| `data/lines.json` | What the characters say |
| `data/heroes.json`, `data/world.json` | Characters, places, factions and eras |
| `logos/`, `data/logos.json` | Real film and show logos and team marks. Options > Official logos switches back to the drawn ones. |
| `audio/` | Voices (one file per era), music and effects. `data/clips.json` holds the position of each voice clip. |

## Credits

Inspired by [usaciv](https://karpathy.ai/usaciv/) by Andrej Karpathy. Voices made with [Kokoro](https://github.com/hexgrad/kokoro) and [Chatterbox](https://github.com/resemble-ai/chatterbox); they do not copy the film actors. Music played with the FluidR3 GM soundfont. Coastlines from Natural Earth. Facts from the MCU Wiki, Wikipedia and timeline videos.

This is an unofficial, non-commercial fan project. It is not connected with, or approved by, Marvel or Disney, who own the characters, names and logos. The logo files come from Wikimedia Commons. Keep this repository private while they are in it.
