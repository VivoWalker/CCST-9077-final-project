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
