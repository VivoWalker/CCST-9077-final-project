This is for the CCST9077 final project. The idea is to take a bit of the story from *Magical Girl Witch Trials* and rewrite it with some quantum physics thrown in.

Run this from the folder containing `index.html` and `story.json`.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). On Windows, `python -m http.server 8000` works if Python is installed as `python`. Click the dialogue or press Space or Enter to play. Progress and preferences are saved in the browser.

`story.json` drives the dialogue, scene routes, BB84 simulation, and Witch Handbook. Optional art goes in `assets/bg/` and `assets/sprites/` using the filenames listed in that file. The demo uses an atmospheric backdrop and portrait cards whenever images are unavailable.
