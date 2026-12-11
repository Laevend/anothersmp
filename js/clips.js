/*!
 * Another SMP guide — clips
 * ------------------------------------------------------------
 * Each page has slots for clips. Put a link next to a slot's id and it
 * replaces the placeholder:
 *
 *   a video file:  "clips/sleepers-logout.mp4"   (put the file in clips/)
 *   a YouTube link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
 *   a GIF or image: "clips/sleepers-logout.gif"
 *
 * Leave it null to keep the placeholder. Videos play muted and looped,
 * with controls; .mp4 (H.264) or .webm play in every browser.
 */
window.ASMP_CLIPS = {
  "home-intro":             null,  // Welcome to Another SMP
  "teams-invite":           null,  // Creating a team and inviting a friend
  "claims-place-protector": null,  // Placing a Chunk Protector
  "claims-hologram":        null,  // A protector’s timer
  "claims-borders":         null,  // Border protection
  "claims-menu":            null,  // The claim menu
  "raid-start":             null,  // Starting a raid
  "raid-bossbar":           null,  // The raid timer
  "raid-break-speed":       null,  // Breaking blocks in a raid
  "raid-pearl-glitch":      null,  // Pearl glitching blocked
  "combat-grace":           null,  // The grace period
  "combat-tag":             null,  // Getting into combat
  "combat-totem":           null,  // The totem cooldown
  "combat-stun":            null,  // Shield stunning
  "combat-logout":          null,  // Combat logging
  "cooldowns-pearls":       null,  // Pearl cooldowns in a long fight
  "sleepers-logout":        null,  // Logging out leaves a sleeper
  "sleepers-loot":          null,  // Looting a sleeper
  "sleepers-respawn-menu":  null,  // The respawn menu
  "meta-vault":             null,  // A vaulted item
  "tracking-nearest":       null,  // Following a Tracking Compass
  "tracking-hunt":          null,  // Hunting with a head
  "tracking-decapitate":    null,  // Decapitate
  "misc-ender-chest":       null,  // Ender chest drops
  "misc-mace-cap":          null  // The mace damage cap
};
