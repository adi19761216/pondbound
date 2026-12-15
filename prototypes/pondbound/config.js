// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is hopping a frog across rising two-way traffic, with a living four-season world you can repaint at any moment, fun enough to hold a player for several minutes straight?
// Date: 2026-12-15
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // Controls and feel
  hopTime: { value: 0.11, min: 0.04, max: 0.25, step: 0.01 },        // seconds per one-tile hop
  holdRepeat: { value: 0.4, min: 0.06, max: 0.8, step: 0.01 },       // seconds between hops while an on-screen arrow is held
  frogHitW: { value: 24, min: 10, max: 50, step: 2 },                // frog collision box width, px
  frogHitH: { value: 20, min: 8, max: 50, step: 2 },                 // frog collision box height, px
  vehicleHitInset: { value: 5, min: 0, max: 14, step: 1 },            // vehicle hit box inset from sprite, px

  // Traffic
  laneSpeedMin: { value: 72, min: 30, max: 160, step: 2 },           // base lane speed, px/s at level 1
  laneSpeedMax: { value: 118, min: 50, max: 240, step: 2 },          // base lane speed ceiling, px/s at level 1
  speedRamp: { value: 0.07, min: 0, max: 0.2, step: 0.01 },          // lane speed growth per level
  speedCap: { value: 2.0, min: 1, max: 3, step: 0.1 },               // speed multiplier cap over level 1
  gapRamp: { value: 0.03, min: 0, max: 0.1, step: 0.005 },           // min gap shrink per level
  gapMinFactor: { value: 0.62, min: 0.3, max: 1, step: 0.02 },       // min gap floor as a share of base gap
  gapExtra: { value: 0.6, min: 0, max: 2, step: 0.1 },               // extra random gap, multiple of min gap
  lanesBase: { value: 3, min: 2, max: 5, step: 1 },                  // road lanes at level 1
  lanesGrowth: { value: 0.65, min: 0, max: 1.5, step: 0.05 },        // extra lanes per level
  lanesMax: { value: 7, min: 3, max: 7, step: 1 },                   // most road lanes (rows 1..8 hold lanes + median)

  // Difficulty levels (Easy / Normal / Hard)
  easySpeed: { value: 0.72, min: 0.4, max: 1.2, step: 0.02 },
  normalSpeed: { value: 1.0, min: 0.4, max: 1.5, step: 0.02 },
  hardSpeed: { value: 1.32, min: 0.5, max: 2.0, step: 0.02 },
  easyGap: { value: 215, min: 120, max: 320, step: 5 },
  normalGap: { value: 152, min: 90, max: 260, step: 5 },
  hardGap: { value: 112, min: 70, max: 220, step: 5 },
  easyLives: { value: 5, min: 1, max: 9, step: 1 },
  normalLives: { value: 3, min: 1, max: 9, step: 1 },
  hardLives: { value: 2, min: 1, max: 9, step: 1 },
  maxLives: { value: 9, min: 3, max: 12, step: 1 },

  // Vehicle kind unlock levels
  vanLevel: { value: 2, min: 1, max: 10, step: 1 },
  truckLevel: { value: 3, min: 1, max: 10, step: 1 },
  busLevel: { value: 5, min: 1, max: 12, step: 1 },

  // Scoring, lives and bonuses
  crossingPoints: { value: 100, min: 20, max: 500, step: 10 },
  closeCallPoints: { value: 25, min: 5, max: 100, step: 5 },
  closeCallGap: { value: 22, min: 8, max: 60, step: 2 },             // free px beside a vehicle that counts
  chainBonus: { value: 0.25, min: 0.05, max: 1, step: 0.05 },        // multiplier added per chain step
  chainMaxMult: { value: 4, min: 1, max: 10, step: 0.5 },
  chainTime: { value: 6, min: 2, max: 15, step: 0.5 },               // seconds a chain survives
  extraLifeStep: { value: 500, min: 100, max: 2000, step: 50 },      // score per extra life
  safeTime: { value: 1.5, min: 0, max: 4, step: 0.1 },               // safe seconds after respawn

  // Seasons
  seasonFade: { value: 0.8, min: 0.1, max: 2, step: 0.1 },           // seconds for the world crossfade
  weatherCount: { value: 44, min: 0, max: 120, step: 4 },            // particles for the active season
};
