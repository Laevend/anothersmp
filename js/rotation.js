/*!
 * Another SMP guide — the meta rotation
 * ------------------------------------------------------------
 * The season's weeks, and what each item or dimension is in each of them.
 * The Meta rotation page draws its schedule from this, and highlights the
 * week it is now.
 *
 *   start:  when week 1 begins (UTC). Each week starts weekDays later.
 *   weeks:  one name per week. The season does not repeat after the last.
 *   rows:   one letter per week, in order:
 *             U  usable    collect and use
 *             C  collect   store only, can't use yet
 *             B  banned    can't collect or use
 *             O  open      (dimensions) can be entered
 *             X  closed    (dimensions) can't be entered
 *   icon:   a file in img/items (without .png)
 *
 * For a new season, change start, weeks and the letters.
 */
window.ASMP_ROTATION = {
    start: "2026-12-19T20:00:00Z",
    weekDays: 7,

    weeks: ["Diamond Age", "Netherite Edge", "Close Quarters", "Ranged Week", "Diamond Duels", "Finale"],

    groups: [
        {
            name: "Dimensions",
            rows: [
                { name: "Nether", icon: "netherrack", weeks: "OOOOOO" },
                { name: "End", icon: "end_stone", weeks: "XXOOOO" },
            ],
        },
        {
            name: "Trial chambers",
            rows: [
                { name: "Ominous Trial Key", icon: "ominous_trial_key", weeks: "UUUUUU" },
                { name: "Breeze Rod", icon: "breeze_rod", weeks: "CUUUUU" },
                { name: "Wind Charge", icon: "wind_charge", weeks: "CUUUUU" },
                { name: "Heavy Core", icon: "heavy_core", weeks: "CUUUUU" },
                { name: "Mace", icon: "mace", weeks: "BUCUUU" },
            ],
        },
        {
            name: "Materials",
            rows: [
                { name: "Diamond", icon: "diamond", weeks: "UUUUUU" },
                { name: "Ancient Debris", icon: "ancient_debris", weeks: "CUUUUU" },
                { name: "Netherite Ingot", icon: "netherite_ingot", weeks: "CUUUUU" },
            ],
        },
        {
            name: "Weapons",
            rows: [
                { name: "Swords", icon: "diamond_sword", weeks: "UUUCUU" },
                { name: "Spears", icon: "iron_spear", weeks: "BBUCUU" },
                { name: "Bows", icon: "bow", weeks: "UUCUUU" },
                { name: "Crossbow", icon: "crossbow", weeks: "UUCUUU" },
                { name: "Trident", icon: "trident", weeks: "CUCUUU" },
            ],
        },
        {
            name: "Armour & gear",
            rows: [
                { name: "Diamond Tools & Weapons", icon: "diamond_pickaxe", weeks: "UUUCUU" },
                { name: "Diamond Armour", icon: "diamond_chestplate", weeks: "UUUUUU" },
                { name: "Netherite Tools & Weapons", icon: "netherite_pickaxe", weeks: "BUUUCU" },
                { name: "Netherite Armour", icon: "netherite_chestplate", weeks: "BUCUUU" },
                { name: "Shield", icon: "shield", weeks: "UBUUUU" },
                { name: "Enchantments", icon: "enchanted_book", weeks: "BUUUUU" },
            ],
        },
        {
            name: "Consumables",
            rows: [
                { name: "Golden Carrot", icon: "golden_carrot", weeks: "CCUUUU" },
                { name: "Golden Apple", icon: "golden_apple", weeks: "CUUCUU" },
                { name: "Enchanted Golden Apple", icon: "enchanted_golden_apple", weeks: "CCCUUU" },
                { name: "Potions", icon: "potion", weeks: "BUUCUU" },
                { name: "Ender Pearls", icon: "ender_pearl", weeks: "CCUUUU" },
                { name: "Totem of Undying", icon: "totem_of_undying", weeks: "CCUCUU" },
            ],
        },
    ],

    // Out of the game for the whole season
    bannedAllSeason: [
        { name: "Elytra", icon: "elytra" },
        { name: "Tipped Arrows", icon: "tipped_arrow" },
        { name: "End Crystals", icon: "end_crystal" },
        { name: "TNT Minecarts", icon: "tnt_minecart" },
    ],
};
