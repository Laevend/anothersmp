/*!
 * Another SMP guide — the server's numbers and settings
 * ------------------------------------------------------------
 * Every number or on/off setting the guide mentions comes from here, so the
 * pages never need editing when the config changes. Each entry is keyed by
 * its name in the extension's config.yml.
 *
 *   value:   null  -> shown as a dashed placeholder until you fill it in
 *            number / text / true / false / [list] -> shown on the pages
 *   unit:    added after a number ("seconds" -> "30 seconds", "1 second")
 *   default: what the code uses if the config does not say (only a hint for
 *            you; it is never shown to players)
 *
 * Durations from Fort's config (e.g. 7d, 5h) are written as text: "7 days".
 * Lists are item or enchantment ids, as in the config: ["elytra", "mace"].
 */
window.ASMP_VALUES = {
    // ── Server ───────────────────────────────────────────────────────────────
    "server.address": { value: "play.anothersmp.org", label: "server address", default: "play.example.net" },
    "server.version": { value: "Java Edition 26.3", label: "Minecraft version", default: "Java Edition 26.3" },

    // The meta rotation's weeks are in js/rotation.js

    // ── Combat (CombatLib: plugins/Dape/extensions/combat/config.yml) ────────
    "combat.duration": { value: 30, unit: "seconds", label: "combat tag length", default: 30 },
    "attribution.entity_memory": { value: 30, unit: "seconds", label: "crystal/TNT memory", default: 30 },
    "attribution.hazard_memory": { value: 60, unit: "seconds", label: "placed hazard memory", default: 60 },
    "restrictions.tnt_minecarts_in_combat": {
        value: false,
        type: "bool",
        label: "TNT minecarts in combat",
        default: true,
    },
    "restrictions.end_crystals_in_combat": {
        value: false,
        type: "bool",
        label: "end crystals in combat",
        default: true,
    },
    "restrictions.exploding_beds_in_combat": {
        value: false,
        type: "bool",
        label: "bed bombing in combat",
        default: true,
    },
    "restrictions.exploding_respawn_anchors_in_combat": {
        value: false,
        type: "bool",
        label: "anchor bombing in combat",
        default: true,
    },
    "restrictions.mace_starts_combat": { value: false, type: "bool", label: "a mace can start a fight", default: true },
    "restrictions.spear_starts_combat": {
        value: true,
        type: "bool",
        label: "a spear can start a fight",
        default: true,
    },
    "restrictions.mending_in_combat": { value: false, type: "bool", label: "Mending works in combat", default: true },
    "combat_log.kill": { value: false, type: "bool", label: "combat loggers are killed", default: false },
    "combat_log.sleeper_glows": { value: true, type: "bool", label: "combat loggers' sleepers glow", default: false },
    "totem.cooldown_enabled": { value: true, type: "bool", label: "totem cooldown", default: true },
    "totem.cooldown": { value: "30 minutes", label: "totem cooldown", default: "30 minutes" },
    "shield_stun.enabled": { value: true, type: "bool", label: "shield stunning", default: true },
    "grace_period.minutes": { value: 30, unit: "minutes", label: "PvP grace period", default: 30 },
    "combat_log.announce": { value: false, type: "bool", label: "combat logging is announced", default: false },

    // ── Cooldowns (ExpoCool: plugins/Dape/extensions/expocool/config.yml) ────
    "combat.elapsed_time_to_enable_cooldown": {
        value: 15,
        unit: "seconds",
        label: "fight time before cooldowns grow",
        default: 15,
    },
    "cooldown.enderpearl.multiplier": { value: 1.2, unit: "×", label: "pearl multiplier", default: 1.2 },
    "cooldown.enderpearl.base": { value: 0.5, unit: "seconds", label: "pearl base", default: 0.5 },
    "cooldown.enderpearl.min_cooldown": { value: 1, unit: "seconds", label: "pearl minimum", default: 1 },
    "cooldown.enderpearl.max_cooldown": { value: 15, unit: "seconds", label: "pearl maximum", default: 15 },
    "cooldown.enderpearl.cooldown_deduct_delay": {
        value: 10,
        unit: "seconds",
        label: "pearl cool-off wait",
        default: 10,
    },
    "cooldown.enderpearl.cooldown_deduct_amount": {
        value: 1,
        unit: "seconds",
        label: "pearl cool-off amount",
        default: 1,
    },
    "cooldown.trident.base_multiplier": { value: 1.2, unit: "×", label: "riptide multiplier", default: 1.2 },
    "cooldown.trident.base_cooldown": { value: 0.5, unit: "seconds", label: "riptide base", default: 0.5 },
    "cooldown.trident.min_cooldown": { value: 1, unit: "seconds", label: "riptide minimum", default: 1 },
    "cooldown.trident.max_cooldown": { value: 15, unit: "seconds", label: "riptide maximum", default: 15 },
    "cooldown.trident.cooldown_deduct_delay": {
        value: 10,
        unit: "seconds",
        label: "riptide cool-off wait",
        default: 10,
    },
    "cooldown.trident.cooldown_deduct_amount": {
        value: 1,
        unit: "seconds",
        label: "riptide cool-off amount",
        default: 1,
    },

    // ── Sleepers (plugins/Dape/extensions/sleepers/config.yml) ──────────────
    "sleepers.show_name": { value: true, type: "bool", label: "sleepers show their name", default: true },
    "sleepers.name_distance": { value: 50, unit: "blocks", label: "name visible from", default: 50 },
    "sleepers.drop_ender_chest_on_death": {
        value: true,
        type: "bool",
        label: "killed sleepers drop their ender chest",
        default: false,
    },
    "sleepers.announce_deaths": { value: true, type: "bool", label: "sleeper kills are announced", default: true },
    "respawn.menu_enabled": { value: true, type: "bool", label: "respawn menu", default: true },
    "respawn.force_world_spawn": { value: false, type: "bool", label: "always respawn at world spawn", default: false },
    "respawn.beds_enabled": { value: true, type: "bool", label: "beds in the respawn menu", default: true },
    "respawn.anchors_enabled": { value: true, type: "bool", label: "anchors in the respawn menu", default: true },
    "respawn.max_beds": { value: 5, unit: "beds", label: "most beds", default: 10 },
    "respawn.max_anchors": { value: 1, unit: "anchors", label: "most anchors", default: 10 },
    "respawn.max_total": { value: 5, unit: "locations", label: "most beds and anchors", default: 10 },
    "respawn.cooldown_seconds": { value: 300, format: "secs", label: "same-point respawn cooldown", default: 300 },

    // ── Fort (plugins/Fort/config.yml) ───────────────────────────────────────
    "teams.max_number_of_members": { value: 5, unit: "players", label: "team size", default: 3 },
    "teams.change_cooldown": { value: 60, unit: "minutes", label: "team change cooldown", default: 60 },
    "fort.permission_depth": { value: "simple", label: "permission depth", default: "normal" },
    "fort.max_claim_size": { value: 1536, format: "chunks", label: "most chunks a team can claim", default: 20736 },
    "fort.no_claiming_radius": { value: 150, unit: "blocks", label: "no-claim radius around spawn", default: 150 },
    "fort.raids.chunks_must_touch": { value: false, type: "bool", label: "claimed chunks must touch", default: true },
    "fort.raids.chunk_protector_duration_enabled": {
        value: true,
        type: "bool",
        label: "chunk protectors run on a timer",
        default: true,
    },
    "fort.raids.chunk_protector_start_duration": {
        value: "5 hours",
        label: "protector starting time",
        default: "5 hours",
    },
    "fort.raids.chunk_protector_max_duration": { value: "7 days", label: "protector maximum time", default: "7 days" },
    "fort.raids.chunk_protector_earn_rate_per_second": {
        value: 16,
        unit: "seconds",
        label: "protector time earned per second",
        default: 16,
    },
    "fort.raids.chunk_protector_lose_rate_per_second": {
        value: 1,
        unit: "seconds",
        label: "protector time lost per second",
        default: 1,
    },
    "fort.raids.chunk_protector_destroys_when_time_runs_out": {
        value: false,
        type: "bool",
        label: "expired protectors are destroyed",
        default: true,
    },
    "fort.raids.chunk_protector_can_be_seen_through_blocks": {
        value: true,
        type: "bool",
        label: "protector labels show through walls",
        default: true,
    },
    "fort.raids.can_raid_offline": { value: false, type: "bool", label: "offline raiding", default: false },
    "fort.raids.instant_breakable_block_can_start_raid": {
        value: false,
        type: "bool",
        label: "torches and crops can start a raid",
        default: false,
    },
    "fort.raids.protectors_glow_when_raided_logs_out": {
        value: true,
        type: "bool",
        label: "protectors glow when a raided player logs out",
        default: true,
    },
    "fort.raids.max_time": { value: "5 minutes", label: "raid timer", default: "5 minutes" },
    "fort.raids.protection.enabled": { value: true, type: "bool", label: "raid protection", default: true },
    "fort.raids.protection.max_duration": { value: "2 hours", label: "most raid protection", default: "2 hours" },
    "fort.raids.protection.earn_rate_per_second": {
        value: 1,
        unit: "seconds",
        label: "protection earned per second offline",
        default: 1,
    },
    "fort.raids.protection.lose_rate_per_second": {
        value: 1,
        unit: "seconds",
        label: "protection spent per second online",
        default: 1,
    },
    "fort.raids.protection.max_players_enabled_for": {
        value: 5,
        unit: "players",
        label: "most players online for protection",
        default: 5,
    },
    "fort.raids.protection.lose_rate_multiplier_per_player": {
        value: true,
        type: "bool",
        label: "protection drains faster per player online",
        default: true,
    },
    "fort.raids.protection.hitting_penalty": {
        value: "15 minutes",
        label: "penalty for hitting a player",
        default: "15 minutes",
    },
    "fort.raids.protection.killing_penalty": {
        value: "1 hour",
        label: "penalty for killing a player",
        default: "1 hour",
    },
    "fort.raids.protection.start_raid_penalty": {
        value: "2 hours",
        label: "penalty for starting a raid",
        default: "2 hours",
    },
    "pearl_glitch.enabled": { value: true, type: "bool", label: "pearl glitch prevention", default: false },
    "pearl_glitch.solid_block_tolerance": { value: 0.3, unit: "blocks", label: "full block tolerance", default: 0.3 },
    "pearl_glitch.partial_block_tolerance": {
        value: 0.1,
        unit: "blocks",
        label: "partial block tolerance",
        default: 0.1,
    },
    "pearl_glitch.thin_block_tolerance": { value: 0, unit: "blocks", label: "thin block tolerance", default: 0 },

    // ── AnotherSMPMisc (plugins/Dape/extensions/anothersmpmisc/config.yml) ───
    "ender_chest.drop_on_death": { value: true, type: "bool", label: "ender chests drop on death", default: true },
    "random_respawn.enabled": { value: true, type: "bool", label: "random respawn", default: true },
    "random_respawn.radius": { value: 150, unit: "blocks", label: "random respawn radius", default: 50 },
    "mace_damage.enabled": { value: true, type: "bool", label: "mace damage cap", default: false },
    "mace_damage.damage_cap": { value: 16, format: "hearts", label: "mace damage cap", default: 20 },
    "spear_damage.enabled": { value: true, type: "bool", label: "spear damage cap", default: false },
    "spear_damage.damage_cap": { value: 16, format: "hearts", label: "spear damage cap", default: 20 },
    "enchantments.make_max_level": {
        value: [
            "protection",
            "density",
            "depth_strider",
            "efficiency",
            "feather_falling",
            "fire_aspect",
            "flame",
            "fortune",
            "frost_walker",
            "impaling",
            "looting",
            "loyalty",
            "lunge",
            "piercing",
            "power",
            "punch",
            "quick_charge",
            "respiration",
            "riptide",
            "sharpness",
            "unbreaking",
        ],
        type: "enchants",
        label: "always max level",
        default: [],
    },
    "enchantments.cap_level": { value: ["knockback::1"], type: "enchants", label: "capped enchantments", default: [] },
    "enchantments.additional": {
        value: ["mending", "swift_sneak"],
        type: "enchants",
        label: "bonus enchantments",
        default: [],
    },
    "enchantments.additional_chance": {
        value: 0.05,
        format: "percent",
        label: "bonus enchantment chance",
        default: 0.05,
    },
    "enchantments.undesired": {
        value: ["fire_protection", "bane_of_arthropods", "blast_protection", "projectile_protection", "smite"],
        type: "enchants",
        label: "re-rolled enchantments",
        default: [],
    },
    "enchantments.removed": {
        value: ["thorns", "breach"],
        type: "enchants",
        label: "removed enchantments",
        default: [],
    },
};
