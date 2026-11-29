# CCST9077 Final Project - VN Demo Notes (v0.6 Reboot)

*Working title:* **Quantum Witch Trial: The Unclonable Testimony** (might shorten later)  
*Format:* Browser-based visual novel demo (HTML/JS, ~15–20 mins playtime, standalone chapter).  
*Goal:* Make something a random person (or the prof, who hasn't played the original game) can actually play and walk away understanding a few core quantum concepts without seeing a single math equation.

---

## Why I'm rebooting from v0.5
v0.5 got way too bloated and broke the original story's logic. Cramming 6 different lectures (cold-atom gravimeters, DIY optical fibers in a dungeon, CHSH math, "cloning souls") into one case just meant patching plot holes with more plot holes—plus it accidentally turned into the exact kind of "bad pop-sci" L8 warns against.

**New rule for this version:** Keep the solid mystery skeleton from Miria's case (locked room, fake scream via ringtone, phone swap, emotional core), cut the weird lab equipment, and build the whole quantum angle around **one single device** + **3 connected concepts** (Measurement Disturbance, No-Cloning, Decoherence/Anti-pseudoscience).

---

## Cast (cut down to 5 + Warden so new players don't get lost)
- **Ema Sakuraba (POV / Player):** Normal girl, learns the quantum stuff alongside the player, leads the trial.
- **Miria Saeki (Victim):** Kind, loyal. Locked in the punishment room, ends up taking the fall to protect Ema.
- **Anan Natsume (Culprit):** *Note to self: fix her surname! It's Natsume, not Hosho.* Scared of the dark/outside world, weirdly attached to the "safe routine" of the prison. Panics when she thinks the escape plan will ruin her safe space.
- **Nanoka Kurobe (Red herring):** Blunt, guarded. Finds the body first and locks the door from the outside, making herself look super suspicious.
- **Hanna Tono (Alibi witness):** Sweet, gullible. Walks past the door with Anan and hears Miria "screaming," accidentally giving Anan an alibi.
- **The Warden (PA System):** Runs the trial. Drops a cheesy "Schrödinger's Cat" pseudoscience argument at the end just to mess with everyone.

---

## The One-Gadget Setup: The Q-Phone
Everyone gets a prison-issued **Quantum Terminal (Q-Phone)** with the *Witch's Compendium* app on it. No outside signal, just local calls/recordings and one special feature:

1. **Normal stuff (Classical Info):** Voice memos, ringtones, calls. Can be copied, replayed, faked as many times as you want.
2. **Q-Seal Messaging & Hardware ID (Quantum Info):** Uses single-photon polarization under the hood. Only need players to remember two dead-simple rules:
   - **Peek = Wreck it:** If someone intercepts/reads it without permission, the photon state changes and sets off an error spike.
   - **Can't copy-paste it:** Unknown quantum states literally cannot be cloned onto another phone.

---

## True Timeline (Master reference—DO NOT break this when writing dialogue)

- **19:30** — Miria is tied up in the punishment room for hiding escape supplies. Ema sends her a Q-Seal secret message ("Hang in there, we won't leave anyone behind"). Ema's phone logs the sent photon bases.
- **19:40** — Anan tricks a guard for the key and sneaks in. Paranoid that Ema and Miria are plotting to destroy her peaceful life here, she tries to force-read the Q-Seal message on Miria's phone. Bad move: eavesdropping wrecks the photon states -> **19:40 error spike alert** fires and locks the chat.
- **19:45** — Alert wakes/tips off Miria. Seeing Anan totally unhinged and furious at Ema, Miria intentionally takes all the blame and provokes Anan to keep heat off Ema. Anan snaps and stabs her. *(Actual time of death: ~19:45)*
- **19:50** — Anan calms down and stages an alibi. Sets an old audio clip of Miria screaming/crying as the phone's **ringtone**, drops the key on the floor to frame the staff, leaves the door slightly ajar, and bails.
- **20:05** — Anan brings Hanna past the heavy iron door. Sneakily dials Miria's phone from her pocket -> the "scream" ringtone plays inside. Hanna swears Miria was alive at 20:05.
- **20:15** — Nanoka walks in later, finds Miria already dead and cold. Picks up the key from the floor and **locks the door from the outside** to preserve the scene (thinks the Warden did it). Boom, accidental locked-room mystery.
- **20:45** — Everyone breaks in and finds the body. In the chaos, Anan swaps phones: drops her own **factory-reset Q-Phone** next to Miria, hides **Miria's real Q-Phone** in her own pocket so nobody sees the ringtone or tamper logs.

---

## Flow & Scene Breakdown

### Prologue: Setup & Murder (~2 mins)
- Quick VN intro explaining the prison rules & Q-Phones (assume player knows zero lore).
- Brief tension scene: girls talking about escaping, Anan clearly hating the idea. Miria gets thrown in the punishment room; Ema sends the 19:30 Q-Seal message.
- Jump to 20:45: alarm goes off, locked door gets opened, Miria's dead. Trial time.

### Act 1: Investigation + Mini-game (~5 mins)
Point-and-click between the Punishment Room and Hallway. Top-right button opens the **Compendium** with two tabs: `[Case Evidence]` and `[Quantum Notes]`.

4 must-find clues:
1. **Door & Key:** Nanoka admits she found the body at 20:15 and locked it up -> unlocks *Nanoka's Key & 20:15 Statement*.
2. **Hanna's Story:** Swears she and Anan heard Miria scream at 20:05 -> unlocks *20:05 Scream Testimony*.
3. **Phone by the Body:** Wiped clean, factory reset. Quick scan of its quantum hardware ID shows it does *not* belong to Miria -> unlocks *Wiped Anomaly Phone*.
4. **Ema's Q-Seal Log (Triggers the interactive mini-game!):**
   - **30-sec "Try to Eavesdrop" Mini-game (Intuitive BB84):** Don't lecture the player—just let them play Eve. 6 photons fly across the screen using either straight (`+`) or diagonal (`x`) filters. Player clicks to guess a filter and snoop on each one. Every wrong guess visibly flips the photon's state. At the end, Ema & Miria's phones compare notes -> big red warning pops up: **"EAVESDROPPING DETECTED — ERROR RATE SPIKE (19:40)"**.
   - Unlocks *19:40 Tamper Log* + Quantum Note card on *Measurement Disturbance / QKD*.

### Act 2: The Witch Trial (~8 mins)
Classic Ace Attorney / VN rebuttal loop (pick contradiction / present evidence; wrong picks give a gentle nudge and let you retry so nobody gets stuck).

- **Round 1: Breaking the 20:05 Alibi** *(Classical vs. Quantum Info + Measurement Disturbance)*
  - Anan blames Nanoka: "Hanna heard Miria screaming at 20:05! Nanoka had the key at 20:15!"
  - Player presents **19:40 Tamper Log** -> proves someone already tried snooping on Miria's phone at 19:40, and Miria went dead silent right after.
  - Anan pushes back: "Then what was the scream at 20:05?" -> Player picks **"Audio is classical info—it can be copied and replayed (set as a ringtone)."** Whoever stood outside with Hanna dialed the phone.

- **Round 2: Exposing the Phone Swap** *(No-Cloning Theorem)*
  - Ema points out the wiped phone by the body isn't Miria's. Anan panics and bluffs: "Maybe the killer just **copied/cloned Miria's quantum ID** onto another phone or duplicated her encrypted data to frame someone!"
  - Player presents **No-Cloning Theorem** -> plain-English rebuttal: you can't copy an unknown quantum state because measuring it changes it in the first place.
  - Logic snap: If you can't clone the ID, the killer *had* to physically swap phones. Miria's real phone is still on the killer right now.
  - **Climax interaction:** Big clickable button pops up: **[Call Miria Saeki's Q-Phone ID]**. Beat of silence... then Miria's scream blasts straight out of Anan's pocket. Game over for Anan.

- **Round 3: Shutting Down the "Schrödinger's Cat" BS** *(Decoherence & Anti-Pseudoscience)*
  - Right before the final vote, the Warden chimes in over the speakers (or Anan makes a desperate last excuse): *"Wait a sec! By quantum rules, that locked room was a sealed box. Until Nanoka opened the door and 'observed' her, Miria was like Schrödinger's Cat—both dead and alive! So didn't Nanoka kill her by looking?"*
  - Player picks the real rebuttal (wrong options trigger Ema calling out why the pop-sci myth is wrong):
    - [X] "Miria isn't a cat, that rule only applies to animals."
    - **[Correct] "Big macroscopic things undergo instant 'decoherence'—and 'observation' in physics means physical interaction, not human eyes looking at something."**
    - [X] "Ema kept wishing she was alive, so human consciousness kept her safe."

### Epilogue: Fallout & Pop-Sci Reality Check (~3 mins)
- **Emotional wrap-up:** Anan breaks down and confesses why she did it (terrified of losing the only safe place she knew). Ema shows her the full 19:30 message Miria was trying to reply to / Ema's actual words—they never planned to abandon Anan, and Miria literally drew Anan's anger to save Ema.
- **Post-credits Pop-up Card: "Real Physics vs. Game Logic"** *(Huge plus for L8 Good Popularization criteria!)*
  - *What's real:* Single-photon eavesdropping detection (BB84 intuition), No-Cloning Theorem, macroscopic decoherence & debunking the "conscious observer" myth.
  - *What I fudged for the story:* Real QKD needs fiber optics or dedicated optical setups—you can't shrink it into a smartphone yet. Packed it into the Q-Phone purely so the mystery flows without breaking the actual laws of physics.

---

## CCST9077 Checklist & Dev Reminders
- **Syllabus coverage (zero formulas!):**
  - L1/L2: Classical vs. quantum bits, superposition, No-Cloning (Round 2).
  - L4/L5: Measurement disturbance, BB84 eavesdropping (Mini-game + Round 1).
  - L8: Decoherence, debunking pop-sci/pseudoscience, separating science from sci-fi (Round 3 + End Card).
- **Git hygiene:** Init the repo *now* and make real incremental commits as I build UI, mini-game, and `story.json`. Don't do a single giant commit at the deadline.
- **Architecture:** Keep all script text in `story.json` separate from HTML/JS so it's easy to tweak dialogue or add an `EN / 中文` toggle later.
- **Credits & Integrity:** Write all dialogue fresh from scratch (no copy-pasting original game dumps). Add a clear "Inspired by *Magical Girl Witch Trials*" credit + AI Usage Statement in the README / title screen.