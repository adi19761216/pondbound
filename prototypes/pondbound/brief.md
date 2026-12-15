# Game Brief: Pondbound

## In your words
make ma 2D game of frog jumping across the multiline roads. There should be few difficulty levels, and ability to change to season (winter, spring, summer or autum). Figure out logic of game to make it playable for at least few minutes.

"make choises to make it a good game that looks awesome" — all questions: you pick (usual defaults).

After play: make this game be playable on mobile devices
After play: yes- do it — hold an on-screen arrow to keep hopping, and slide between arrows to steer smoothly like a joystick
After play: the frog is moving too fast — make repeated moves slower
After play: still too fast. Also make the game take all space of the screen. The navigation buttons and other buttons should be displayed on black background. make the buttons a little bigger. Also - the down arrow is displayed incorectly (on the left of up arrow - fix it too)
After play: on landscape mode - make the game automatically run in full screen
After play: allow user to choose left or right - for aligning navigation buttons, and make background also selectable (with default transparent). The second area with: season buttons, mute/unmute and pause should be placed in right top of the screen under one button, on which when user clicks - all option buttons will appear vertically. The beckground of this option buttons should be the same as selected to navigation buttons
After play: is there a way to add a button on the opposite side of navigation buttons. This button (when clicked) should force window to became Fullscreen. When clicked again - full screen should be off
After play: I don't see full screen button on my mobile device - fix it
After play: on landscape view main menu background's rounded rectangle is not centered. The text/graphic of menu is not readable (only half is visible)

**Pitch:** Hop one brave frog across two-way lanes of chunky traffic through a living four-season diorama — every crossing is a score, every season repaints the world beneath your feet. *(provisional)*

**Genre:** arcade-classic — lane-crossing score chase *(inferred (strong))*

**Controls:** Arrow keys or WASD hop one tile at a time; a hop pressed a moment early is remembered. Keys 1–4 switch season, P pauses. On touch screens, swipe anywhere or use the on-screen pad to hop; hold an arrow to keep hopping (every holdRepeat seconds) and slide across the pad to steer between directions without lifting. The top-right menu button expands a vertical list of season, mute, pause and settings buttons; settings choose which side the pad sits on (left or right) and the control background (transparent by default, black, cream or slate), shared by the pad, options panel and settings panel. On the opposite bottom corner to the pad sits a fullscreen toggle button, always shown on touch devices: tap to enter fullscreen, tap again to leave; it tries standard and vendor-prefixed Fullscreen APIs, and where the browser has none (e.g. iPhone Safari) shows a short note suggesting Add to Home Screen. *(guessed)*

**Question:** Is hopping a frog across rising two-way traffic, with a living four-season world you can repaint at any moment, fun enough to hold a player for several minutes straight? *(guessed)*

**Hooks:** A living seasonal diorama you change mid-hop — the same road melts from blossom to snowfall in a second. Close-call bonuses reward nerve over waiting. *(guessed)*

**Intent:**

## Look and references
- Look: Bright hand-drawn picture-book cartoon, top-down 2D — a living pop-up diorama of a country road. Mood: vivid and inviting, gentle weather in the air. Each season repaints the whole scene: spring = fresh mint greens, blossom pink, drifting cherry petals; summer = sunlit emerald and warm gold, pale heat shimmer, fireflies; autumn = burnt orange, amber, russet, tumbling golden leaves; winter = blue-white snow, slate-lavender roads with slush edges, soft falling snow. Shapes: round, soft, slightly wobbly hand-inked shapes with one dark-ink outline weight — a squashy frog with big glossy eyes, chunky cheerful vehicles (round cars, boxy vans, long trucks, friendly buses, zippy motorbikes), each kind its own silhouette. Values: the frog is the brightest saturated green on screen; vehicles carry strong colour chips; asphalt stays in a calm dark value band so lanes read instantly. Palette roles: player = vivid lime/emerald; threat = red, mustard, teal, cream vehicles on blue-slate asphalt; ground = seasonal greens and earth; accent = warm cream UI with ink outlines. Detail on faces, foliage, roadside props (trees, bushes, flowers, lamp posts, puddles, snowdrifts) and weather particles; kept quiet behind the lanes. Soft flat shading with a subtle paper grain. Signature: the season crossfade — the live world melts from petals to snowfall while you play. Every figure drawn, no emoji, no plain circles. *(provisional)*
- References: Frogger (the lane-crossing verb, escalating lanes), Crossy Road (chunky readable silhouettes, one-key hop clarity), picture-book seasonal dioramas (the living world). Original game: no Frogger or Crossy Road characters, art or UI. *(guessed)*
- View: 2D · Camera: static top-down, one screen that fits the window; on touch screens the game fills the screen edge to edge with the D-pad overlaid bottom-left or bottom-right and a top-right options menu; the title card is centred on the world width in every orientation.

## First minute
The title card is a live pond-side diorama: the frog idles on the bottom bank, traffic rolls past, and the four season names sit as painted swatches beside Easy / Normal / Hard. One key starts the run. The first lanes are two-way with wide, friendly gaps — the frog hops up with a little squash on each landing, and a first crossing lands in the far bank with a score pop and a rainbow of petals if it's spring. Level 2 rebuilds the roads a touch faster; the player discovers the season keys turn the whole world around them mid-hop. The hook pays off when they skim the bumper of a passing van and a golden "CLOSE CALL +25" pops over the lane — the game has shown them how to chase points, and that the world is theirs to repaint. *(provisional)*

## Challenge
Nothing harms the frog in the first lane; the real first trouble arrives around a minute in, on level 3–4, when trucks enter and gaps tighten. A collision costs one life (three on Normal, five on Easy, two on Hard), pops a puff, and sets the frog safe on the bottom bank again; at zero lives the run ends, the score is compared to the saved best, and one key starts over. Later crossings introduce faster express lanes, medians to rest on, and denser traffic, ramping smoothly and capping so the lanes always keep a fair gap. *(provisional)*

## Core loop
- Read the lanes and time your hops — arrow keys or WASD move one tile; early presses are buffered.
- Slip between vehicles to the far bank: each crossing scores, bumps the level number, and rebuilds the roads faster and busier.
- Skim past bumpers for close-call bonus pops and chain them with crossings for a combo multiplier; beat your saved best score.
- Three lives; a collision costs one and returns you to the bank; at zero, game over and one key to restart. Difficulty and season are always yours to change.

## Goal & fail state
- **Goal:** cross as many roads as you can for a high score, with the best score kept between visits. **Fail:** lose all lives to collisions; game over and one-key restart. *(provisional)*

## Features
- [x] Single-screen living 2D diorama: frog on the bottom bank, two-way multilane roads with grassy medians, far-bank goal; every figure drawn
- [x] Hop controls: arrow keys/WASD one tile, buffered early presses, fair inset hitbox, squash-and-stretch hop
- [x] Traffic: 5 vehicle kinds (car, van, truck, bus, motorbike) with distinct silhouettes, speeds and lengths; lanes alternate direction; gaps always remain crossable
- [x] Three difficulty levels — Easy / Normal / Hard — setting traffic speed, gap density and lives (5 / 3 / 2)
- [x] Four seasons — winter, spring, summer, autumn — switchable on the title screen and at any moment during play (keys 1–4 + on-screen swatches), repainting palette, props and weather with a smooth crossfade
- [x] Lives and game over: frog-icon lives, brief safe moment after respawn, extra life at a score threshold, one-key restart, best score saved and called out on game over
- [x] Score and escalation: close-call bonus pops, combo multiplier, level number on screen, crossings faster and busier with new lane patterns under a fair speed cap
- [x] Mobile play: swipe and on-screen pad to hop (pad acts as a joystick — hold to repeat hops at holdRepeat cadence, slide to steer), full-screen responsive layout with the road narrowed to fit the phone, 50px buttons and safe-area insets, collapsible top-right options menu holding season/mute/pause/settings vertically, selectable pad side (left/right) and control background (transparent default, black, cream, slate) shared across the panels and remembered between visits, opposite-side fullscreen toggle button (always visible on touch, enter/exit with one tap, shares the selected control background, icon reflects state, vendor-prefix fallbacks and an Add-to-Home-Screen notice where page fullscreen is unsupported), automatic browser fullscreen in landscape (Fullscreen API on the first touch/key press after rotating; exits when back in portrait unless entered manually with the toggle; standalone web-app meta tags)

## Your systems
- difficulty levels · in the slice *(guessed)*
- season switching (winter, spring, summer, autumn) · in the slice *(guessed)*
- mobile touch controls and responsive portrait layout · in the slice *(you said)*

## Keep

## Avoid

## Out of scope
- An online high-score table: needs a server: not built yet
- Initials on a high-score table: change it after play
- Two players taking turns or together: change it after play
- A demo that plays itself on the title screen: change it after play
- A daily seeded challenge: change it after play
- Growth through many stages of scale: grow it

## Build order
1. The slice: the complete single-screen crossing game — lanes and traffic, hop controls, lives/game over, score and best score, three difficulties, four switchable seasons.
2. Close-call bonuses, combo multiplier, score pops, extra life and the safe moment after death.
3. Escalation curve: faster/busier crossings, new lane patterns introduced over the first few minutes, fair gap guarantees and speed cap; final juice pass on animation and seasonal crossfade.

---
**Kill condition:** if hopping across lanes still feels unfair or flat after two tuning rounds. *(guessed)*
**Who it's for / what they feel:** casual players grabbing a few minutes of bright, readable arcade fun. *(guessed)*
**Games you love / don't:** Love Frogger and Crossy Road (the hop and read-the-lanes clarity). *(guessed)*
