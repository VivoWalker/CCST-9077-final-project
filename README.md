This is for the CCST9077 final project. The idea is to take a bit of the story from *Magical Girl Witch Trials* and rewrite it with some quantum physics thrown in.

Run this from the folder containing `index.html` and `story.json`.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). On Windows, `python -m http.server 8000` works if Python is installed as `python`. Click the dialogue or press Space or Enter to play. Progress and preferences are saved in the browser.

`story.json` drives the dialogue, scene routes, prison blueprint, and Witch Handbook. It also lists the scene backgrounds in `assets/bg/` and portraits in `assets/sprites/`. The demo uses an atmospheric backdrop and portrait cards whenever images are unavailable.

The character art, backgrounds, and interface textures are from *Magical Girl Witch Trials* (Re,AER and Acacia) and are used with permission for this course demo. The interface textures are in `assets/ui/`.

In a cross-examination, use Left or Right to switch statements and click a highlighted phrase to select it. Use Press to ask about the phrase or Object! to challenge it. Some objections require an unlocked Handbook item or a rebuttal. Advance through the replies the same way as regular dialogue. The Handbook's Profiles tab updates as more of each character's magic is revealed.

Switch between B1F, 1F, and 2F on the prison blueprint to investigate the four highlighted rooms. In the Library, tap Ema's message five times to open the photon diagnostics. Finish the last lead to move straight to the midnight trial. The Library and workshop backgrounds are `assets/bg/library.jpg` and `assets/bg/storage.jpg`. The standing poses in `assets/sprites/` are assembled from the original character texture layers.
