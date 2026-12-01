This is for the CCST9077 final project. The idea is to take a bit of the story from *Magical Girl Witch Trials* and rewrite it with some quantum physics thrown in.

Run this from the folder containing `index.html` and `story.json`.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). On Windows, `python -m http.server 8000` works if Python is installed as `python`. Click the dialogue or press Space or Enter to play. Progress and preferences are saved in the browser.

`story.json` drives the dialogue, scene routes, prison blueprint, and Witch Handbook. It also lists the scene backgrounds in `assets/bg/` and portraits in `assets/sprites/`. The demo uses an atmospheric backdrop and portrait cards whenever images are unavailable.

The character art, backgrounds, interface textures, and original film-scene scream are from *Magical Girl Witch Trials* (Re,AER and Acacia) and are used with permission for this course demo. The three recordings in `assets/audio/` use the same take, with separate hallway and phone treatments. You can listen again from the dialogue or the Witch Handbook, including when automatic sound is muted.

In a cross-examination, use Left or Right to switch statements and click a highlighted phrase to select it. Use Press to ask about the phrase or Object! to challenge it. Some objections require an unlocked Handbook item or a rebuttal. Advance through the replies the same way as regular dialogue. The Handbook's Profiles tab updates as more of each character's magic is revealed.

Switch between B1F, 1F, and 2F to follow the four leads. The Recreation Room is an optional stop. Tap Ema's message five times in the Library, then compare samples measured in the same basis. At trial, classify the three clues before verifying the phones, then put the events in order and interpret the cat diagram. Finish by opening the film cabinet.

The Library, workshop, and Recreation Room backgrounds are under `assets/bg/`. The standing poses in `assets/sprites/` are assembled from the original character texture layers. Saves are tied to the story version, and the language and audio preferences carry over.
