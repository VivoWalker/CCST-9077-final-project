# AI usage

Commit [`8664e78`](https://github.com/VivoWalker/CCST-9077-final-project/commit/8664e78d4354e5bd27351993318e9be814ae77de) was created with AI assistance.

## Prompt

Build a complete, playable, data-driven visual novel web demo in vanilla HTML, CSS, and JavaScript (`index.html`, `style.css`, `app.js`) powered strictly by the existing `story.json` in the project root. Do NOT rewrite or hardcode story text in JS—read everything dynamically from `story.json`.

### 1. Project & Architecture Requirements

- **Stack**: Pure static frontend (`index.html`, `style.css`, `app.js`), zero build tools or external npm dependencies so it runs directly via any static server (e.g., `python3 -m http.server`).
- **Single Source of Truth**: Fetch `./story.json` on load. If `fetch` fails due to `file://` CORS restrictions, display a friendly on-screen hint showing how to run a local server (`python3 -m http.server 8000`).
- **Title Screen**: Show `meta.title`, `meta.subtitle`, `meta.credits`, a language selector (`EN` / `中文`), and a "Start Case" button (plus "Continue" if `localStorage` has saved progress).

### 2. Visual Novel UI & Aesthetic

- **Theme**: Dark gothic mystery meets subtle quantum-sci-fi accents (deep slate/indigo/crimson tones, crisp serif headings + clean sans-serif dialogue text).
- **Stage Layout**:
  - Full-viewport 16:9-centered visual novel stage (responsive on desktop and mobile).
  - Background layer: loads `backgrounds[bg].asset` with graceful fallback to `backgrounds[bg].fallbackColor` + a subtle atmospheric CSS gradient/vignette and location label badge if the image file is missing.
  - Character sprite layer: loads `characters[speaker].sprites[sprite]` when present; if the image fails to load or is missing, render a clean stylized portrait placeholder card (character initials, role, expression tag, accented with `characters[speaker].color`) instead of a broken image icon.
  - Bottom dialogue box: speaker nameplate styled with `characters[speaker].color`, smooth typewriter text effect (clicking or pressing `Space`/`Enter` completes the line immediately or advances to the next line), and a subtle advancing arrow indicator.
- **Top HUD Bar**:
  - Current Act / Location indicator.
  - **Live Language Toggle (`EN / 中文`)**: switches all UI labels, current dialogue line, choices, minigame text, and handbook entries immediately without resetting game state.
  - **Dialogue History (Backlog)** modal button.
  - **Audio SFX Toggle** (Mute/Unmute): synthesize lightweight Web Audio API sound effects (subtle UI clicks, alert alarm buzz for Q-Seal breach, phone ringtone pulse for `trial_r2_action_call`, gavel/impact hit on correct trial rebuttal)—no external audio files needed.
  - **Witch Handbook** button with an unread notification dot/badge whenever new evidence or quantum files unlock.
  - **Restart** button (with confirmation).

### 3. Scene Engine (Support All 6 `scenes[id].type` Values in `story.json`)

1. `dialogue`:
   - Step through `lines` sequentially.
   - On scene entry (or completion), apply `setFlags`, `unlockEvidence`, and `unlockQuantumFiles`, and display a brief non-blocking toast notification (e.g., "Witch Handbook updated...").
   - Transition to `next` after the final line.
2. `investigation_hub`:
   - Display `prompt` and clickable buttons/cards for each item in `hotspots` showing visited status (`✓` when `hotspot.flag` is set).
   - Once all `requiredFlags` are set, either show a prominent "Proceed to Witch Trial" button or auto-transition to `onAllCompleteScene` cleanly (prefer a clear prominent button so the player can review the Handbook first if they want).
3. `minigame`:
   - Render the interactive **BB84 Eavesdropping Simulation** (`minigames[minigameId]`, `type: "bb84_eavesdrop"`):
     - Display `title`, `subtitle`, and `instructions`.
     - Show all 6 photons from `photons` in a clean visual pipeline: **Ema (Sender) → Eve (Player's Filter Choice: `+` or `×`) → Miria (Receiver Check)**.
     - For each photon, let the player click `+` or `×` to eavesdrop.
     - **Accurate BB84 physics**:
       - If player's chosen basis `=== photon.senderBasis`: photon is undisturbed; Eve reads `photon.bit`; Miria receives `photon.bit` (Match).
       - If player's chosen basis `!== photon.senderBasis`: photon state is disturbed! Show a visual disturbance indicator, randomize Eve's readout (0 or 1), and when Miria measures in `receiverBasis`, flip the bit with 50% probability (to avoid a frustrating edge case where all disturbed photons coincidentally flip back to match, ensure at least 1 disturbed photon produces a detected bit error if the player guessed at least 2 bases wrong, while accurately labeling which photons had basis mismatch vs. detected error).
     - After all 6 photons are measured, show a clear summary table comparing Ema's sent bits vs. Miria's received bits and the resulting Error Rate (%):
       - If the player guessed all 6 bases correctly, show `onSuccessOrComplete.luckyNote`.
       - Otherwise, flash a red **Q-SEAL ALARM TRIGGERED** banner and show `onSuccessOrComplete.alertText`.
     - Provide "Try Again" and "Continue Investigation" (transitions to `nextScene`) buttons.
4. `choice`:
   - Show `prompt` and buttons for each item in `choices`.
   - If `isCorrect === true`: transition to `nextScene` (with a crisp visual/audio confirmation).
   - If `isCorrect === false`: display the character's `feedback` (`speaker`, `sprite`, `text`) inside the dialogue box, mark that option as tried, and let the player pick again without getting stuck.
5. `action_button`:
   - Show `prompt` and a dramatic, pulsing centerpiece CTA button labeled with `buttonLabel` (`📞 Dial Miria Saeki's Q-ID`). Clicking triggers a brief suspenseful phone-ringing animation/SFX before transitioning to `nextScene`.
6. `recap_card`:
   - Full-stage scrollable summary screen rendering `title`, `intro`, and a two-column comparison layout for `realScience` (`concept`, `detail`) vs. `creativeLicense` (`item`, `detail`), plus a "Replay from Start" button and a "Review Witch Handbook" button.

### 4. Witch Handbook Modal / Drawer

- Accessible at any time from the top bar.
- Two tabs: **Case Evidence** (`handbook.evidence`) and **Quantum Files** (`handbook.quantumFiles`, showing `lectureRef` badges like `L4 / L5`).
- Items with `unlockedByDefault: true` start unlocked; locked items stay hidden or show as `??? (Locked)` so there are no spoilers.
- Highlight newly unlocked items until viewed.

### 5. Code Quality & Deliverables

- Keep code modular, clean, and well-commented (`index.html`, `style.css`, `app.js`).
- Add a concise `README.md` explaining how to run locally, where to drop optional custom images under `assets/bg/` and `assets/sprites/`, and noting that `story.json` drives all dialogue and logic.
- Verify that every scene from `prologue_01` through `science_vs_fiction` is reachable with zero console errors.

---

Commit [`4206e33`](https://github.com/VivoWalker/CCST-9077-final-project/commit/4206e3395486dfbf9ca7e45c273c48128456f247) was created with AI assistance.

## Prompt

I have already replaced `story.json` in this repo with v2.0.0. Please inspect the existing `index.html`, `style.css`, `app.js`, and the updated `story.json`, then incrementally upgrade the engine to support the new v2.0.0 schema WITHOUT breaking any existing features (`dialogue`, `investigation_hub`, `minigame`, `choice`, `action_button`, `recap_card`, live `EN / 中文` toggle, Witch Handbook, backlog, and Web Audio SFX).

### What Changed in `story.json` (v2.0.0)
1. **New Scene Type: `"cross_examination"`**
   Used in `trial_ce1_timeline`, `trial_ce2_cloning`, and `trial_ce3_warden_cat`. (Note: `"choice"` is still used in `trial_r1_scream_deduction`, so keep `"choice"` intact.)
2. **New Assets / Keys**
   - `backgrounds` now includes `"storage"`.
   - `characters.miria.sprites` now includes `"worried"`.
   - Some old trial scene IDs from v1.0.0 were replaced.

### Required Engine Updates

#### 1. Save-State Safety (`localStorage`)
- Store `story.meta.version` alongside saved progress.
- If an older v1 save exists or the saved `sceneId` no longer exists in `story.scenes`, discard the stale save cleanly instead of crashing on load.

#### 2. Implement `"cross_examination"` Scene Type
Read these exact fields from `story.json`:
- `title` (`{en, zh}`), `instruction` (`{en, zh}`)
- `statements`: array of 4 items, each with:
  - `id`, `speaker`, `sprite`, `text` (`{en, zh}`)
  - `pressFeedback`: `{speaker, sprite, text}`
  - `isContradiction` (`boolean`)
  - `wrongObjectionFeedback`: `{speaker, sprite, text}` (present when `isContradiction` is `false`)
- `resolutionType`: `"present_handbook"` OR `"rebuttal_choice"`
  - For `"present_handbook"`: `presentPrompt`, `acceptedItemIds` (array of valid IDs from `handbook.evidence` or `handbook.quantumFiles`), `wrongEvidenceFeedback` (`{speaker, sprite, text}`).
  - For `"rebuttal_choice"`: `rebuttalPrompt`, `rebuttalChoices` (array of `{id, label, isCorrect, feedback?}`).
- `nextScene`: target scene ID on success.

**Gameplay & UI Behavior:**
- **Testimony Stage**: Display a distinct courtroom banner (`title` + `instruction`), clickable statement indicator pills (`1`–`4`) with `< Prev` / `Next >` buttons (plus Left/Right arrow key support), and render the current statement's speaker sprite, nameplate, and text in the main VN stage.
- **Action Controls on Each Statement**:
  - **`Press` / `追问`**: Show `statement.pressFeedback` (temporarily displaying that speaker/sprite/text in the dialogue box or an overlay panel) with a `Back to Testimony` / `返回证词` button. Do not advance the scene.
  - **`Object!` / `指出矛盾`**:
    - If `statement.isContradiction === false`: trigger a brief screen shake + error SFX, show `statement.wrongObjectionFeedback`, and let the player return to the testimony statements to try another one.
    - If `statement.isContradiction === true`:
      - If `resolutionType === "present_handbook"`: open a focused **"Present Evidence / Quantum File"** modal showing `presentPrompt` and two tabs for the player's currently unlocked **Case Evidence** and **Quantum Files** (plus a `Cancel / Back` button).
        - Clicking an item in `acceptedItemIds`: close modal, trigger a dramatic `"OBJECTION! / 异议成立！"` animated banner + impact SFX, then jump to `nextScene`.
        - Clicking any other item: show `wrongEvidenceFeedback` and let the player pick again.
      - If `resolutionType === "rebuttal_choice"`: show `rebuttalPrompt` and buttons for `rebuttalChoices` (plus a `Cancel / Back` button).
        - Clicking `isCorrect === true`: trigger the `"OBJECTION! / 异议成立！"` banner + impact SFX, then jump to `nextScene`.
        - Clicking a wrong choice: show that choice's `feedback`, mark it tried, and let the player retry.

#### 3. Live Bilingual Sync & Verification
- Ensure switching `EN / 中文` updates all active `cross_examination` UI elements immediately (banner, current statement, press feedback, present modal, rebuttal choices) without losing the player's position.
- Update `README.md` if needed to mention the new `storage` background and `miria_worried` sprite asset paths.
- Run a quick sanity check verifying all scenes from `prologue_01` through `science_vs_fiction` resolve cleanly with zero console errors.

---

Commit [`90eef21`](https://github.com/VivoWalker/CCST-9077-final-project/commit/90eef21eee1e8476eb4034e2c7b21fd9267acf3b) was created with AI assistance.

## Prompt

I have updated `story.json` to v4.0.0. Please inspect the existing `index.html`, `style.css`, `app.js`, and the new `story.json`, then update the frontend cleanly:

### 1. Upgrade `investigation_hub` into a Gothic Prison Floorplan Map (Inspired by *Magical Girl Witch Trials*)

In `story.json`, `inv_hub` now includes `mapLayout.floors` (`2F`, `1F`, `B1F`), where each floor has `rooms` with `{ id, label, x, y, w, h, active, hotspotId?, hint? }`.

- Render an interactive **Prison Blueprint Map** inside the main VN stage (dark gothic architectural blueprint aesthetic with subtle gridlines, floor dividers, and room borders):
  - **Floor Switcher Tabs**: `2F · 二层`, `1F · 一层`, `B1F · 地下一层` (default to `B1F` on first entry, and show a small unread badge/count of remaining unvisited active rooms on each floor tab so players never miss a floor!).
  - **Active Highlighted Rooms** (`room.active === true`): render with a distinct glowing/pulsing accent border, clickable cursor, room name, short `hint`, and status badge (`NEW / 待调查` pulsing dot if `hotspot.flag` is unset, or a muted `✓ Checked / 已调查` checkmark once visited). Clicking immediately jumps to the matching `hotspot.targetScene`.
  - **Inactive Decorative Rooms** (`room.active === false`): render as dimmed, non-clickable architectural floorplan blocks (e.g., Prisoner Cells, Dining Hall, Infirmary, Courtyard, Recreation Room) so it feels like a real mansion map where only lead-bearing locations light up.
  - Keep a small progress counter (`0 / 4 Investigated`) and show a prominent **"Proceed to Midnight Witch Trial / 前往午夜魔女审判"** button once all `requiredFlags` are set (or allow revisiting any room before proceeding).

### 2. Support `inv_library_tap` 5-Tap Message Inspection (`action_button` with `requiredTaps: 5`)

- `inv_library_tap` includes `"requiredTaps": 5` and `"messagePreview": { time, sender, text }`.
- Render a clean prison-phone chat bubble card displaying `messagePreview`, plus a tap progress indicator (`0 / 5` → `5 / 5`).
- Each tap increments the count with a click SFX and ripple feedback; on the 5th tap, briefly flash `"Photon Diagnostic Unlocked / 光子诊断页已开启"` and transition to `nextScene` (`inv_library_log_found`).
- Standard single-click `action_button` scenes (`trial_r2_action_call`) must continue working on 1 click.

### 3. Clean Removal of Deprecated Minigame

- `story.json` v4.0.0 removed `minigames` and `inv_minigame`. Make sure `app.js` no longer expects `story.minigames` to exist (guard or cleanly remove the unused `bb84_eavesdrop` renderer so there are zero errors).

### 4. Save Compatibility & Live Bilingual Toggle

- Ensure `localStorage` invalidates `< 4.0.0` saves automatically.
- Verify live `EN / 中文` toggling updates all floor tabs, room names, hints, 5-tap chat bubble text, cross-examination screens, and Witch Handbook entries without losing state.

---

Commit [`c817738`](https://github.com/VivoWalker/CCST-9077-final-project/commit/c817738c1e4f2f9daab59e0d0defb9bc4cb44b95) was created with AI assistance.

## Prompt

I have updated `story.json` to v5.0.0 with major narrative, UI, and courtroom mechanics upgrades inspired by *Magical Girl Witch Trials*. Please inspect `index.html`, `style.css`, `app.js`, and the new `story.json`, then upgrade the frontend to support all v5.0.0 features cleanly with zero console errors.

### 1. Scene Transitions & Layout Fixes
- **Black Screen Fade Transitions**: Whenever transitioning between scenes (especially when `bg` changes or switching between map, investigation, trial, and epilogue), smoothly fade the stage to black (~220ms), swap the background/UI, and fade back in from black (~260ms).
- **No-Scrollbar Prison Blueprint (`investigation_hub`)**: Adjust the floorplan container CSS (`overflow: hidden`, responsive aspect/flex sizing) so the entire floor map (`2F`, `1F`, `B1F`), floor switcher tabs, prompt header, and progress indicator fit cleanly inside the 16:9 stage with **zero vertical or horizontal scrollbars** on standard desktop viewports.
- **Auto-Proceed to Trial**: Respect `scene.autoProceedOnComplete === true` on `investigation_hub`. Once all `requiredFlags` are set, as soon as the final investigation scene finishes, automatically transition straight to `onAllCompleteScene` (`inv_complete`) with the black fade instead of returning to the map for a manual button click.

### 2. Dynamic Investigation Transitions & End-of-Scene Unlocks
- **Dynamic `entryTransitions`**: Investigation dialogue scenes (`inv_door_key`, `inv_hanna`, `inv_body_phone`, `inv_library`) now have `locationKey` and `entryTransitions: { first, from: { [lastLocationKey]: lines[] }, defaultReturn }`.
  - Track `state.lastLocationKey` and how many investigation rooms have been visited (`visitedCount`).
  - Before playing `scene.lines`, prepend the matching transition lines: use `entryTransitions.first` if `visitedCount === 0`; otherwise use `entryTransitions.from[state.lastLocationKey]` if defined; otherwise `entryTransitions.defaultReturn`. Update `state.lastLocationKey = scene.locationKey` once entered.
- **Unlock at End of Scene (`unlockTiming: "end"`)**:
  - When `scene.unlockTiming === "end"` (or as the default for investigation/trial unlock scenes), do NOT apply `setFlags`, `unlockEvidence`, `unlockQuantumFiles`, or `unlockProfileUpdates` on scene entry—apply them right after the player finishes the final line of that scene, and pop up a crisp non-blocking toast (`Witch Handbook Updated / 魔女图鉴已更新`).

### 3. Three-Tab Witch Handbook (Add Dynamic Character Profiles)
- Add a third tab to the Witch Handbook modal: **Profiles / 人物档案** alongside **Case Evidence / 案件证物** and **Quantum Files / 量子档案**.
- Read `handbook.profiles` (`prof_ema`, `prof_miria`, `prof_anan`, `prof_nanoka`, `prof_hanna`, `prof_warden`):
  - Show character portrait/accent color, `fullName`, `personality`, current `magic`, and unlocked `notes`.
  - When an update ID in `scene.unlockProfileUpdates` (e.g., `upd_nanoka_magic`, `upd_miria_magic`, `upd_anan_magic`) is unlocked, dynamically override that profile's `magic` field and append its `note` with a subtle `UPDATED` highlight badge.
- In the **Quantum Files** tab and the final **`recap_card` (`science_vs_fiction`)**, display the new `lectureSource` field cleanly as a styled citation badge/tag so readers can see the exact CCST9077 lecture slides referenced.

### 4. Authentic *Magical Girl Witch Trials* Courtroom Cross-Examination (`cross_examination`)
Upgrade `cross_examination` to match the inline phrase-targeting style of *Magical Girl Witch Trials* / Ace Attorney:
- Each statement in `scene.statements` now contains `highlights`: an array of `{ id, phrase: {en, zh}, isContradiction, pressDialogue: Line[], wrongObjectionDialogue?: Line[] }`.
- **Inline Highlighted Phrases**:
  - Inside the statement's dialogue text, locate each `highlight.phrase[lang]` substring and render it as an interactive clickable pill/span (e.g., glowing gold/amber underline or `【...】`-style highlight).
  - Default-select the first highlight of the current statement when navigating (`< Prev` / `Next >` or clicking statement pills `1–4`), and allow clicking any highlighted phrase to select it (clearly showing the active selected phrase with a bright crimson/gold glow).
- **Courtroom Action Controls**:
  - **`Press / 追问`**: Plays the selected highlight's multi-line `pressDialogue` sequentially inside the courtroom VN dialogue box (with speaker, sprite, and click/Space to advance). After the final line, cleanly return to the same testimony statement.
  - **`Object! / 反对`**:
    - If `selectedHighlight.isContradiction === false`: play `selectedHighlight.wrongObjectionDialogue` sequentially (multi-line exchange where Ema states her doubt, the witness refutes why it doesn't hold, and Ema realizes her mistake), then return cleanly to the testimony loop.
    - If `selectedHighlight.isContradiction === true`:
      - If `resolutionType === "present_handbook"`: open the focused **Present from Witch Handbook** modal (Evidence & Quantum Files tabs).
        - Clicking an item in `acceptedItemIds`: flash dramatic `"OBJECTION! / 我反对！"` overlay + impact SFX and transition to `nextScene`.
        - Clicking any wrong item: close modal temporarily and play `scene.wrongEvidenceDialogue` sequentially (multi-line courtroom exchange), then return to the Present modal so the player can retry cleanly.
      - If `resolutionType === "rebuttal_choice"`: display `rebuttalPrompt` and `rebuttalChoices`.
        - Clicking `isCorrect === true`: flash `"OBJECTION! / 我反对！"` overlay + SFX and transition to `nextScene`.
        - Clicking a wrong choice: play that choice's multi-line `feedbackDialogue` sequentially, mark that choice as tried, and return to the choices to retry.

### 5. Multi-Line Feedback Dialogue for Standard `choice` Scenes
- In `choice` scenes (`trial_r1_scream_deduction` and the new `trial_r2_swap_choice`), wrong choices now provide `feedbackDialogue: Line[]` (multi-line courtroom exchanges instead of a single line).
- Play through all lines in `feedbackDialogue` sequentially (click/Space to advance), mark the option tried, and return cleanly to the choice screen.

### 6. Save Safety & Verification
- Invalidate any `localStorage` save whose version `< 5.0.0`.
- Verify live `EN / 中文` switching works cleanly across map rooms, 5-tap chat bubble, highlighted courtroom phrases, multi-line feedback exchanges, 3-tab Witch Handbook, and the final recap card.

---

Commit [`b090e0087e0b0e72200203a985aebda0a87cef36`](https://github.com/VivoWalker/CCST-9077-final-project/commit/b090e0087e0b0e72200203a985aebda0a87cef36) was created with AI assistance.

## Prompts

### Prompt 1

````markdown
Inspect `app.js` and `story.json` in this repo.

### Bug to Fix
In `cross_examination` scenes (`trial_r1_ce`, `trial_r2_ce`, `trial_r3_ce`, `trial_r4_ce`), `story.json` defines per-highlight `acceptedItemIds` on every contradiction highlight (`highlight.acceptedItemIds`), totaling 14 valid `(highlight, itemId)` pairs across the 4 rounds.
However, the current presentation check in `app.js` still checks against `scene.acceptedItemIds` instead of `highlight.acceptedItemIds`, causing 27 pairs to pass (13 false positives, including presenting `ev_library_log` against `r2_h1` "门开了").

### Required Changes in `app.js`
1. **Use highlight-level `acceptedItemIds` first** when validating a presented item in `cross_examination`:

   ```js
   const validItemIds =
     Array.isArray(highlight?.acceptedItemIds) && highlight.acceptedItemIds.length > 0
       ? highlight.acceptedItemIds
       : (scene.acceptedItemIds || []);

   const isValidEvidence = Boolean(highlight?.isContradiction) && validItemIds.includes(itemId);
   ```
````

### Prompt 2

````markdown
Inspect `app.js` and `story.json` in this repo.

### Bug to Fix
In `cross_examination` scenes, per-highlight `acceptedItemIds` validation already works, but the Present Evidence modal prompt and wrong-evidence retry dialogue still read only scene-level `scene.presentPrompt` and `scene.wrongEvidenceDialogue`.
As a result, when a player objects to `r2_h1` ("门开了") and presents `ev_library_log`, it is correctly rejected, but the hint does not adapt to the currently selected highlight.

### Required Changes in `app.js`
1. **Use highlight-level `presentPrompt` first** when rendering the Present Evidence modal for a selected contradiction highlight:

   ```js
   const promptText = highlight?.presentPrompt || scene.presentPrompt;
   ```

2. **Use highlight-level `wrongObjectionDialogue` first** when the player presents an invalid item against a contradiction highlight (`highlight.isContradiction === true` and `itemId` is not in `validItemIds`):

   JavaScript

   ```javascript
   const wrongDialogue =
     Array.isArray(highlight?.wrongObjectionDialogue) && highlight.wrongObjectionDialogue.length > 0
       ? highlight.wrongObjectionDialogue
       : scene.wrongEvidenceDialogue;
   ```
3. Keep live `EN / 中文` switching working for both prompts and retry dialogues, and do NOT modify `story.json`.

### Verification

Verify in Node or browser against `story.json`:

- Selecting `r2_h1` ("门开了") shows `r2_h1.presentPrompt` ("出示能证明 20:02 门禁根本没打开的记录").
- Presenting `ev_library_log` on `r2_h1` is rejected and shows `r2_h1.wrongObjectionDialogue` ("要推翻“门开了”，得直接出示 20:02 的门禁日志"), NOT a generic 3-item list.
- All 14 valid pairs still pass and all 13 invalid cross-pairs are still rejected.
````

### Prompt 3

````markdown
Inspect `app.js` and `index.html` in this repo (do NOT modify `story.json`).

### Two Presentation Fixes
1. **Replace leftover "phone" UI labels in Round 4 classification (`trial_r4_classify`)**:
   - Search `app.js` and `index.html` for `"核验两部手机"`, `"手机"`, `"验机"`, `"Verify Both Phones"`, `"phone"`, or `"phones"` in UI button/header strings.
   - Change the Round 4 verification button label to:
     - `zh`: `"核验外壳与印记"`
     - `en`: `"Verify Shell & Seal"`
   - Also check any nearby verification modal/section title or status copy so it refers to **外壳与印记 / Shell & Seal** rather than phones.

2. **Preserve scrambled order in `trial_r3_timeline`**:
   - Confirm that the `timeline` evidence task renders `scene.events` directly in the array order provided by `story.json` (which is now pre-scrambled: `['close', 'impact', 'override', 'open', 'gate', 'shell']`) and does NOT sort them by timestamp or `scene.order` before rendering.

### Verification
- Run a quick search confirming zero leftover `"手机"` or `"Verify Both Phones"` strings remain in `app.js` / `index.html`.
- Open Round 3 (`trial_r3_timeline`) and verify the first rendered event is `20:06:40 内门自动上锁`, NOT `20:02:10`.
- Open Round 4 (`trial_r4_classify`) and verify the button reads `核验外壳与印记` in Chinese and `Verify Shell & Seal` in English.
````
