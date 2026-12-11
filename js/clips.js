/*!
 * Another SMP guide — clips
 * ------------------------------------------------------------
 * Each page has slots for clips. Put a link next to a slot's id and it
 * replaces the placeholder:
 *
 *   a video file:  "clips/sleepers-logout.mp4"   (put the file in clips/, with
 *                  a preview image of the same name, clips/sleepers-logout.jpg)
 *   a YouTube link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
 *   a GIF or image: "clips/sleepers-logout.gif"
 *
 * Leave it null to keep the placeholder. A video shows its preview image
 * until it comes near the screen, then loads and plays muted and looped
 * while on screen; .mp4 (H.264) or .webm play in every browser.
 *
 * Building fills in each slot that has a video in clips/ named by its id.
 */
window.ASMP_CLIPS = {
  "home-intro":               null,                                   // Welcome to Another SMP
  "teams-invite":             "clips/teams-invite.mp4",               // Creating a team and inviting a friend
  "claims-place-protector":   "clips/claims-place-protector.mp4",     // Placing a Chunk Protector
  "claims-hologram":          "clips/claims-hologram.mp4",            // A protector’s timer
  "claims-borders":           "clips/claims-borders.mp4",             // Border protection
  "claims-menu":              "clips/claims-menu.mp4",                // The claim menu
  "raid-start":               "clips/raid-start.mp4",                 // Starting a raid
  "raid-bossbar":             "clips/raid-bossbar.mp4",               // The raid timer
  "raid-break-speed":         "clips/raid-break-speed.mp4",           // Breaking blocks in a raid
  "raid-pearl-glitch":        "clips/raid-pearl-glitch.mp4",          // Pearl glitching blocked
  "combat-grace":             "clips/combat-grace.mp4",               // The grace period
  "combat-tag":               "clips/combat-tag.mp4",                 // Getting into combat
  "combat-totem":             null,                                   // The totem cooldown
  "combat-stun":              null,                                   // Shield stunning
  "combat-logout":            null,                                   // Combat logging
  "cooldowns-pearls":         "clips/cooldowns-pearls.mp4",           // Pearl cooldowns in a long fight
  "sleepers-logout":          "clips/sleepers-logout.mp4",            // Logging out leaves a sleeper
  "sleepers-loot":            "clips/sleepers-loot.mp4",              // Looting a sleeper
  "sleepers-respawn-menu":    "clips/sleepers-respawn-menu.mp4",      // The respawn menu
  "meta-vault":               null,                                   // A vaulted item
  "tracking-nearest":         "clips/tracking-nearest.mp4",           // Following a Tracking Compass
  "tracking-hunt":            "clips/tracking-hunt.mp4",              // Hunting with a head
  "tracking-decapitate":      "clips/tracking-decapitate.mp4",        // Decapitate
  "misc-ender-chest":         "clips/misc-ender-chest.mp4",           // Ender chest drops
  "misc-mace-cap":            null                                    // The mace damage cap
};
