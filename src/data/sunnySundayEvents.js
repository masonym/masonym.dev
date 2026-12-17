// predefined sunny sunday event types with their display properties
export const SUNNY_SUNDAY_EVENT_TYPES = {
  MONSTER_PARK_EXP: {
    id: "monster_park_exp",
    name: "+250% Monster Park Clear EXP",
    shortName: "Monster Park EXP",
    category: "hunting",
    icon: "/sunnySundayIcons/monster-park.png",
  },
  RUNE_COOLDOWN: {
    id: "rune_cooldown",
    name: "Rune Cooldown Reduction (to 10min)",
    shortName: "Rune Cooldown",
    category: "hunting",
    icon: "/sunnySundayIcons/rune-cooldown.png",
  },
  RUNE_EXP: {
    id: "rune_exp",
    name: "+100% Rune EXP",
    shortName: "Rune EXP",
    category: "hunting",
    icon: "/sunnySundayIcons/rune-exp.png",
  },
  TREASURE_HUNTER_EXP: {
    id: "treasure_hunter_exp",
    name: "Treasure Hunter EXP x3",
    shortName: "Treasure Hunter",
    category: "hunting",
    icon: "/sunnySundayIcons/treasure-hunter.png",
  },
  SOL_ERDA_2X: {
    id: "sol_erda_2x",
    name: "2x Sol Erda from Hunting",
    shortName: "Sol Erda 2x",
    category: "hunting",
    icon: "/sunnySundayIcons/sol-erda.png",
  },
  COMBO_KILL_EXP: {
    id: "combo_kill_exp",
    name: "Combo Kill EXP +300%",
    shortName: "Combo Kill EXP",
    category: "hunting",
    icon: "/sunnySundayIcons/combo-kill.png",
  },
  HEXA_ENHANCEMENT: {
    id: "hexa_enhancement",
    name: "[HEXA Matrix] +20% Main Stat Enhancement Rate Past Level 5",
    shortName: "HEXA Stat Enhancement",
    category: "hexa",
    icon: "/sunnySundayIcons/hexa-enhancement.png",
  },
  ABILITY_RESET_DISCOUNT: {
    id: "ability_reset_discount",
    name: "50% off Ability Resets",
    shortName: "Ability Reset",
    category: "enhancement",
    icon: "/sunnySundayIcons/ability-reset.png",
  },
  MAGNIFICENT_SOULS: {
    id: "magnificent_souls",
    name: "5x Chance for Magnificent Souls",
    shortName: "Magnificent Souls",
    category: "enhancement",
    icon: "/sunnySundayIcons/magnificent-souls.png",
  },
  SPELL_TRACE_DISCOUNT: {
    id: "spell_trace_discount",
    name: "50% off Spell Trace Enhancements",
    shortName: "Spell Trace",
    category: "enhancement",
    icon: "/sunnySundayIcons/spell-trace.png",
  },
  MONSTER_COLLECTION: {
    id: "monster_collection",
    name: "+100% Monster Collection Registration Rate",
    shortName: "Monster Collection",
    category: "moncol",
    icon: "/sunnySundayIcons/monster-collection.png",
  },
  MONSTERBLOOMS: {
    id: "monsterblooms",
    name: "Claim x3 Mysterious Monsterblooms",
    shortName: "Monsterblooms x3",
    category: "moncol",
    icon: "/sunnySundayIcons/monsterblooms.png",
  },
  ELITE_MONSTER_SPAWN: {
    id: "elite_monster_spawn",
    name: "Elite monster appearance chance increase",
    shortName: "Elite Monsters",
    category: "hunting",
    icon: "/sunnySundayIcons/elite-monster.png",
  },
  BOUNTY_HUNTER_EXP: {
    id: "bounty_hunter_exp",
    name: "5x EXP for Pollo, Fritto, and Especia Bounty Hunting",
    shortName: "Bounty Hunter 5x",
    category: "hunting",
    icon: "/sunnySundayIcons/treasure-hunter.png",
  },
  INFERNO_WOLF_EXP: {
    id: "inferno_wolf_exp",
    name: "5x EXP Inferno Wolf Exit EXP",
    shortName: "Inferno Wolf 5x",
    category: "hunting",
    icon: "/sunnySundayIcons/inferno-wolf.png",
  },
  STAR_FORCE_DISCOUNT: {
    id: "star_force_discount",
    name: "30% off Star Force Enhancements",
    shortName: "Star Force -30%",
    category: "starforce",
    icon: "/sunnySundayIcons/star-force-discount.png",
  },
  STAR_FORCE_PROTECTION: {
    id: "star_force_protection",
    name: "30% reduced chance of item destruction when enhancing items below 21-Stars",
    shortName: "Star Force Protection",
    category: "starforce",
    icon: "/sunnySundayIcons/star-force-protection.png",
  },
  STAR_FORCE_51015: {
    id: "star_force_51015",
    name: "100% success on 5, 10, and 15-Star Force Enhancements",
    shortName: "Star Force 5/10/15",
    category: "starforce",
    icon: "/sunnySundayIcons/star-force-discount.png",
  },
  STAR_FORCE_ONEPLUSONE: {
    id: "star_force_oneplusone",
    name: "2 stars for successful 10-Star Force enhancements and lower",
    shortName: "1+1 Star Force",
    category: "starforce",
    icon: "/sunnySundayIcons/star-force-discount.png",
  },
  SUSPICIOUS_FAUXMILIAR: {
    id: "suspicious_fauxmiliar",
    name: "Claim a Suspicious Fauxmiliar (1 per account)",
    shortName: "Suspicious Fauxmiliar",
    category: "familiar",
    icon: "/sunnySundayIcons/suspicious-fauxmiliar.png",
  },
  FAMILIAR_CARD_DROP: {
    id: "familiar_card_drop",
    name: "+50% Familiar Card Drop Rate",
    shortName: "Familiar Cards",
    category: "familiar",
    icon: "/sunnySundayIcons/familiar-cards.png",
  },
  FAMILIAR_EXP: {
    id: "familiar_exp",
    name: "2x Familiar EXP While Summoned",
    shortName: "Familiar EXP 2x",
    category: "familiar",
    icon: "/sunnySundayIcons/familiar-cards.png",
  },
  FAMILIAR_RANK_UP: {
    id: "familiar_rank_up",
    name: "+20% Familiar Rank-Up Chance",
    shortName: "Familiar Rank-Up",
    category: "familiar",
    icon: "/sunnySundayIcons/familiar-cards.png",
  },
  // special combined event
  // SHINING_STAR_FORCE: {
  //   id: 'shining_star_force',
  //   name: 'Shining Star Force (30% off + 30% destruction protection)',
  //   shortName: 'Shining Star Force',
  //   category: 'starforce',
  //   icon: '/sunnySundayIcons/special-sunny-sunday.png',
  //   isCombo: true,
  //   comboOf: ['star_force_discount', 'star_force_protection'],
  // },
  // OLD_SHINING_STAR_FORCE: {
  //   id: 'old_shining_star_force',
  //   name: 'Shining Star Force (30% off + 5/10/15)',
  //   shortName: 'Shining Star Force',
  //   category: 'starforce',
  //   icon: '/sunnySundayIcons/special-sunny-sunday.png',
  //   isCombo: true,
  //   comboOf: ['star_force_discount', 'star_force_51015'],
  // },
};

// category display info with css variable-based colors
export const EVENT_CATEGORIES = {
  hunting: { name: "Hunting", cssClass: "category-hunting" },
  hexa: { name: "HEXA Stat", cssClass: "category-hexa" },
  starforce: { name: "Star Force", cssClass: "category-starforce" },
  enhancement: { name: "Enhancement", cssClass: "category-enhancement" },
  moncol: { name: "Monster Collection", cssClass: "category-moncol" },
  familiar: { name: "Familiars", cssClass: "category-familiar" },
  seasonal: { name: "Seasonal", cssClass: "category-seasonal" },
  item: { name: "Item", cssClass: "category-item" },
};

// helper to get category-based styling
export const getCategoryStyle = (category) => {
  const styles = {
    hunting: "sunny-category-hunting",
    hexa: "sunny-category-hexa",
    enhancement: "sunny-category-enhancement",
    starforce: "sunny-category-starforce",
    enhancement: "sunny-category-enhancement",
    moncol: "sunny-category-moncol",
    familiar: "sunny-category-familiar",
    seasonal: "sunny-category-seasonal",
    item: "sunny-category-item",
  };
  return styles[category] || styles.utility;
};

// sunny sunday schedule data - add new sundays here
// format: { date: 'YYYY-MM-DD', events: [event ids or custom objects] }
export const sunnySundaySchedule = [
  {
    date: "2024-12-22",
    events: ["hexa_enhancement", "monster_park_exp"],
    source: "Patch Notes",
  },
  {
    date: "2024-12-29",
    events: ["star_force_discount", "star_force_51015"],
    source: "Patch Notes",
  },
  {
    date: "2025-01-05",
    events: [
      "star_force_oneplusone",
      "ability_reset_discount",
      "spell_trace_discount",
      "monster_collection",
      "monsterblooms",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-01-12",
    events: [
      "rune_exp",
      "combo_kill_exp",
      "monster_park_exp",
      {
        isCustom: true,
        name: "3x EXP for Pollo, Fritto, and Especia Bounty Hunting",
        shortName: "Bounty Hunter 3x",
        icon: "/sunnySundayIcons/treasure-hunter.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "3x Inferno Wolf Exit EXP",
        shortName: "Inferno Wolf 3x",
        icon: "/sunnySundayIcons/inferno-wolf.png",
        category: "hunting",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-01-19",
    events: [
      "monster_park_exp",
      {
        isCustom: true,
        name: "2x EXP for Pollo, Fritto, and Especia Bounty Hunting",
        shortName: "Bounty Hunter 2x",
        icon: "/sunnySundayIcons/treasure-hunter.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "2x Inferno Wolf Exit EXP",
        shortName: "Inferno Wolf 2x",
        icon: "/sunnySundayIcons/inferno-wolf.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "Receive Tera Character Burninator",
        shortName: "Tera Burninator",
        icon: "/sunnySundayIcons/tera-burninator.png",
        category: "item",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-01-26",
    events: ["star_force_51015"],
    source: "Patch Notes",
  },
  {
    date: "2025-02-02",
    events: [
      "rune_exp",
      "combo_kill_exp",
      "monster_park_exp",
      {
        isCustom: true,
        name: "Receive Extreme Growth Potion (x10)",
        shortName: "Extreme Growth Potion x10",
        icon: "/sunnySundayIcons/extreme-growth-potion.png",
        category: "item",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-02-09",
    events: [
      "star_force_oneplusone",
      "ability_reset_discount",
      "spell_trace_discount",
      "magnificent_souls",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-02-16",
    events: ["star_force_discount", "monster_park_exp"],
    source: "Patch Notes",
  },
  {
    date: "2025-02-23",
    events: ["rune_cooldown", "rune_exp", "combo_kill_exp"],
    source: "Patch Notes",
  },
  {
    date: "2025-03-02",
    events: [
      "ability_reset_discount",
      "spell_trace_discount",
      {
        isCustom: true,
        name: "3x EXP for Pollo, Fritto, and Especia Bounty Hunting",
        shortName: "Bounty Hunter 3x",
        icon: "/sunnySundayIcons/treasure-hunter.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "3x Inferno Wolf Exit EXP",
        shortName: "Inferno Wolf 3x",
        icon: "/sunnySundayIcons/inferno-wolf.png",
        category: "hunting",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-03-09",
    events: ["star_force_51015", "monster_collection", "monsterblooms"],
    source: "Patch Notes",
  },
  {
    date: "2025-03-16",
    events: ["hexa_enhancement"],
    source: "Patch Notes",
  },
  {
    date: "2025-03-23",
    events: ["star_force_discount"],
    source: "Patch Notes",
  },
  {
    date: "2025-03-30",
    events: [
      "spell_trace_discount",
      {
        isCustom: true,
        name: "3x EXP for Pollo, Fritto, and Especia Bounty Hunting",
        shortName: "Bounty Hunter 3x",
        icon: "/sunnySundayIcons/treasure-hunter.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "3x Inferno Wolf Exit EXP",
        shortName: "Inferno Wolf 3x",
        icon: "/sunnySundayIcons/inferno-wolf.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "Receive Luxe Sauna Coupon (x2)",
        shortName: "Luxe Sauna Coupon",
        icon: "/sunnySundayIcons/luxe-sauna.png",
        category: "item",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-04-06",
    events: [
      "star_force_51015",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      {
        isCustom: true,
        name: "Receive VIP Booster (x10)",
        shortName: "VIP Booster x10",
        icon: "/sunnySundayIcons/vip-booster.png",
        category: "item",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-04-13",
    events: [
      "star_force_discount",
      "monster_collection",
      "monster_park_exp",
      "monsterblooms",
      {
        isCustom: true,
        name: "Increase in the number of Elite Monsters spawned when hunting",
        shortName: "Elite Mob Count Up",
        icon: "/sunnySundayIcons/elite-monster.png",
        category: "hunting",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-04-20",
    events: [
      "spell_trace_discount",
      {
        isCustom: true,
        name: "3x EXP for Pollo, Fritto, and Especia Bounty Hunting",
        shortName: "Bounty Hunter 3x",
        icon: "/sunnySundayIcons/treasure-hunter.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "3x Inferno Wolf Exit EXP",
        shortName: "Inferno Wolf 3x",
        icon: "/sunnySundayIcons/inferno-wolf.png",
        category: "hunting",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-04-27",
    events: ["monster_park_exp"],
    source: "Patch Notes",
  },
  {
    date: "2025-05-04",
    events: [
      "star_force_discount",
      "spell_trace_discount",
      "monster_park_exp",
      {
        isCustom: true,
        name: "Victoria Cup Homecoming Mission Rewards (Badges/Stamps)",
        shortName: "Victoria Cup Rewards",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-05-11",
    events: [
      {
        isCustom: true,
        name: "2x EXP for Pollo, Fritto, and Especia Bounty Hunting",
        shortName: "Bounty Hunter 2x",
        icon: "/sunnySundayIcons/treasure-hunter.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "2x Inferno Wolf Exit EXP",
        shortName: "Inferno Wolf 2x",
        icon: "/sunnySundayIcons/inferno-wolf.png",
        category: "hunting",
      },
      "magnificent_souls",
      {
        isCustom: true,
        name: "Victoria Cup Homecoming Mission Rewards (Badges/Stamps)",
        shortName: "Victoria Cup Rewards",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-05-18",
    events: [
      "ability_reset_discount",
      "rune_exp",
      "combo_kill_exp",
      {
        isCustom: true,
        name: "Victoria Cup Homecoming Mission Rewards (Badges/Stamps)",
        shortName: "Victoria Cup Rewards",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-05-25",
    events: [
      "star_force_51015",
      {
        isCustom: true,
        name: "2x EXP for Pollo, Fritto, and Especia Bounty Hunting",
        shortName: "Bounty Hunter 2x",
        icon: "/sunnySundayIcons/treasure-hunter.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "2x Inferno Wolf Exit EXP",
        shortName: "Inferno Wolf 2x",
        icon: "/sunnySundayIcons/inferno-wolf.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "Victoria Cup Homecoming Mission Rewards (Badges/Stamps)",
        shortName: "Victoria Cup Rewards",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-06-01",
    events: [
      "monster_park_exp",
      "combo_kill_exp",
      "rune_exp",
      "star_force_oneplusone",
      {
        isCustom: true,
        name: "Victoria Cup Homecoming Mission Rewards (3000 Badges)",
        shortName: "Victoria Cup Rewards",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-06-08",
    events: [
      {
        isCustom: true,
        name: "2x EXP for Pollo, Fritto, and Especia Bounty Hunting",
        shortName: "Bounty Hunter 2x",
        icon: "/sunnySundayIcons/treasure-hunter.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "2x Inferno Wolf Exit EXP",
        shortName: "Inferno Wolf 2x",
        icon: "/sunnySundayIcons/inferno-wolf.png",
        category: "hunting",
      },
      "monster_collection",
      "monsterblooms",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-06-15",
    events: [
      "monster_park_exp",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "bounty_hunter_exp",
      "inferno_wolf_exp",
      {
        isCustom: true,
        name: "4x EXP obtained from Banquet's Blessing",
        shortName: "Banquet EXP 4x",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-06-22",
    events: [
      "monster_park_exp",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "bounty_hunter_exp",
      "inferno_wolf_exp",
      {
        isCustom: true,
        name: "4x EXP obtained from Banquet's Blessing",
        shortName: "Banquet EXP 4x",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-06-29",
    events: [
      "star_force_discount",
      "star_force_51015",
      {
        isCustom: true,
        name: "4x EXP obtained from Banquet's Blessing",
        shortName: "Banquet EXP 4x",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-07-06",
    events: [
      "ability_reset_discount",
      "magnificent_souls",
      "spell_trace_discount",
      "monster_collection",
      {
        isCustom: true,
        name: "Increase in the number of Elite Monsters summoned while hunting (1 monster → 3 monsters)",
        shortName: "3x Elite Mobs",
        icon: "/sunnySundayIcons/elite-monster.png",
        category: "hunting",
      },
      {
        isCustom: true,
        name: "4x EXP obtained from Banquet's Blessing",
        shortName: "Banquet EXP 4x",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-07-13",
    events: [
      "star_force_discount",
      {
        isCustom: true,
        name: "4x EXP obtained from Banquet's Blessing",
        shortName: "Banquet EXP 4x",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-07-20",
    events: [
      "monster_park_exp",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "bounty_hunter_exp",
      "inferno_wolf_exp",
      {
        isCustom: true,
        name: "4x EXP obtained from Banquet's Blessing",
        shortName: "Banquet EXP 4x",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
      {
        isCustom: true,
        name: "Receive Blue Hole Additional Entry Ticket",
        shortName: "Blue Hole Ticket",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "item",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-07-27",
    events: [
      "star_force_oneplusone",
      "spell_trace_discount",
      {
        isCustom: true,
        name: "4x EXP obtained from Banquet's Blessing",
        shortName: "Banquet EXP 4x",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
      {
        isCustom: true,
        name: "Receive Blue Hole Additional Entry Ticket",
        shortName: "Blue Hole Ticket",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "item",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-08-03",
    events: [
      "hexa_enhancement",
      {
        isCustom: true,
        name: "Receive Sol Erda (Untradable)",
        shortName: "Sol Erda Reward",
        icon: "/sunnySundayIcons/sol-erda.png",
        category: "item",
      },
      "monsterblooms",
      "magnificent_souls",
      "ability_reset_discount",
      {
        isCustom: true,
        name: "4x EXP obtained from Banquet's Blessing",
        shortName: "Banquet EXP 4x",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
      {
        isCustom: true,
        name: "Receive Blue Hole Additional Entry Ticket",
        shortName: "Blue Hole Ticket",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "item",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-08-10",
    events: [
      "monster_park_exp",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "bounty_hunter_exp",
      "inferno_wolf_exp",
      {
        isCustom: true,
        name: "4x EXP obtained from Banquet's Blessing",
        shortName: "Banquet EXP 4x",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
      {
        isCustom: true,
        name: "Receive Blue Hole Additional Entry Ticket",
        shortName: "Blue Hole Ticket",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "item",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-08-17",
    events: [
      "star_force_51015",
      "magnificent_souls",
      {
        isCustom: true,
        name: "4x EXP obtained from Banquet's Blessing",
        shortName: "Banquet EXP 4x",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
      {
        isCustom: true,
        name: "Receive Blue Hole Additional Entry Ticket",
        shortName: "Blue Hole Ticket",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "item",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-08-24",
    events: [
      "monster_park_exp",
      "rune_cooldown",
      "combo_kill_exp",
      "bounty_hunter_exp",
      "inferno_wolf_exp",
      {
        isCustom: true,
        name: "4x EXP obtained from Banquet's Blessing",
        shortName: "Banquet EXP 4x",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "seasonal",
      },
      {
        isCustom: true,
        name: "Receive Blue Hole Additional Entry Ticket",
        shortName: "Blue Hole Ticket",
        icon: "/sunnySundayIcons/custom-event.png",
        category: "item",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-08-31",
    events: [
      "star_force_oneplusone",
      "monster_park_exp",
      "bounty_hunter_exp",
      "inferno_wolf_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-09-07",
    events: ["star_force_discount", "star_force_51015"],
    source: "Patch Notes",
  },
  {
    date: "2025-09-14",
    events: [
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "spell_trace_discount",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-09-21",
    events: [
      "monster_park_exp",
      "bounty_hunter_exp",
      "inferno_wolf_exp",
      "ability_reset_discount",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-09-28",
    events: ["star_force_discount", "hexa_enhancement"],
    source: "Patch Notes",
  },
  {
    date: "2025-10-05",
    events: ["monster_park_exp", "bounty_hunter_exp", "inferno_wolf_exp"],
    source: "Patch Notes",
  },
  {
    date: "2025-10-12",
    events: [
      "combo_kill_exp",
      "rune_exp",
      "rune_cooldown",
      "monster_collection",
      "monsterblooms",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-10-19",
    events: [
      "spell_trace_discount",
      "ability_reset_discount",
      "magnificent_souls",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-10-26",
    events: [
      "star_force_discount",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "bounty_hunter_exp",
      "inferno_wolf_exp",
      "monster_park_exp",
      "sol_erda_2x",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-11-02",
    events: ["star_force_51015"],
    source: "Patch Notes",
  },
  {
    date: "2025-11-09",
    events: [
      "monster_collection",
      "monsterblooms",
      "elite_monster_spawn",
      "spell_trace_discount",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-11-16",
    events: [
      "monster_park_exp",
      "rune_cooldown",
      "rune_exp",
      "treasure_hunter_exp",
      "sol_erda_2x",
      "combo_kill_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-11-23",
    events: [
      "hexa_enhancement",
      "monster_park_exp",
      "ability_reset_discount",
      "magnificent_souls",
      "spell_trace_discount",
      "monster_collection",
      "monsterblooms",
      "elite_monster_spawn",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-11-30",
    events: ["star_force_discount", "star_force_protection"],
    source: "Patch Notes",
  },
  {
    date: "2025-12-07",
    events: [
      "monster_park_exp",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "sol_erda_2x",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-12-14",
    events: [
      "treasure_hunter_exp",
      "monster_collection",
      "combo_kill_exp",
      "rune_cooldown",
      "star_force_discount",
      "rune_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-12-21",
    events: [
      "spell_trace_discount",
      "monster_collection",
      "monsterblooms",
      "elite_monster_spawn",
    ],
    source: "Patch Notes",
  },
  {
    date: "2025-12-28",
    events: ["star_force_discount", "star_force_protection"],
    source: "Patch Notes",
  },
  {
    date: "2026-01-04",
    events: [
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "monster_park_exp",
      "sol_erda_2x",
      "treasure_hunter_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-01-11",
    events: ["treasure_hunter_exp", "ability_reset_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-01-18",
    events: ["star_force_discount", "monster_collection"],
    source: "Patch Notes",
  },
  {
    date: "2026-01-25",
    events: [
      "treasure_hunter_exp",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-02-01",
    events: ["ability_reset_discount", "spell_trace_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-02-08",
    events: ["treasure_hunter_exp", "sol_erda_2x", "monster_park_exp"],
    source: "Patch Notes",
  },
  {
    date: "2026-02-15",
    events: [
      "star_force_protection",
      "monster_collection",
      "elite_monster_spawn",
      "monsterblooms",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-02-22",
    events: ["monster_park_exp", "rune_cooldown", "rune_exp", "combo_kill_exp"],
    source: "Patch Notes",
  },
  {
    date: "2026-03-01",
    events: ["star_force_protection", "star_force_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-03-08",
    events: ["treasure_hunter_exp", "sol_erda_2x", "ability_reset_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-03-15",
    events: ["hexa_enhancement", "spell_trace_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-03-22",
    events: [
      "magnificent_souls",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "treasure_hunter_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-03-29",
    events: ["star_force_protection", "ability_reset_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-04-05",
    events: [
      "treasure_hunter_exp",
      "monster_park_exp",
      "monster_collection",
      "monsterblooms",
      "elite_monster_spawn",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-04-12",
    events: ["star_force_protection", "star_force_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-04-19",
    events: ["sol_erda_2x", "rune_cooldown", "rune_exp"],
    source: "Patch Notes",
  },
  {
    date: "2026-04-26",
    events: ["ability_reset_discount", "combo_kill_exp", "monster_park_exp"],
    source: "Patch Notes",
  },
  {
    date: "2026-05-03",
    events: ["star_force_protection", "star_force_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-05-10",
    events: ["hexa_enhancement", "combo_kill_exp"],
    source: "Patch Notes",
  },
  {
    date: "2026-05-17",
    events: [
      "monster_park_exp",
      "ability_reset_discount",
      "monster_collection",
      "elite_monster_spawn",
      "monsterblooms",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-05-24",
    events: ["magnificent_souls", "combo_kill_exp"],
    source: "Patch Notes",
  },
  {
    date: "2026-05-31",
    events: ["star_force_protection", "star_force_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-06-07",
    events: ["rune_cooldown", "rune_exp", "combo_kill_exp"],
    source: "Patch Notes",
  },
  {
    date: "2026-06-14",
    events: ["star_force_oneplusone", "ability_reset_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-06-21",
    events: [
      "star_force_protection",
      "star_force_discount",
      "treasure_hunter_exp",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "monster_park_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-06-28",
    events: [
      "monsterblooms",
      "monster_collection",
      "elite_monster_spawn",
      "spell_trace_discount",
      "star_force_oneplusone",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-07-05",
    events: [
      "star_force_protection",
      "star_force_discount",
      "treasure_hunter_exp",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "monster_park_exp",
      "sol_erda_2x",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-07-12",
    events: ["hexa_enhancement", "ability_reset_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-07-19",
    events: [
      "star_force_protection",
      "star_force_discount",
      "magnificent_souls",
      "treasure_hunter_exp",
      "combo_kill_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-07-26",
    events: [
      "monster_park_exp",
      {
        isCustom: true,
        name: "Spiegelette's Golden Strawberry Farm One-Time Entry Pass (x2)",
        shortName: "Golden Strawberry Farm Pass x2",
        icon: "/sunnySundayIcons/strawberry-pass.png",
        category: "item",
      },
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-08-02",
    events: ["star_force_protection", "star_force_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-08-09",
    events: ["combo_kill_exp", "elite_monster_spawn", "sol_erda_2x"],
    source: "Patch Notes",
  },
  {
    date: "2026-08-16",
    events: [
      "star_force_protection",
      "star_force_discount",
      "star_force_oneplusone",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-08-23",
    events: [
      "ability_reset_discount",
      "spell_trace_discount",
      "monster_park_exp",
      "monsterblooms",
      "monster_collection",
      "hexa_enhancement",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-08-30",
    events: ["star_force_protection", "star_force_discount"],
    source: "Patch Notes",
  },
  {
    date: "2026-09-06",
    events: [
      {
        isCustom: true,
        name: "Haste Fever Time Booster (x3)",
        shortName: "Haste Fever Booster x3",
        icon: "/sunnySundayIcons/haste-booster.png",
        category: "item",
      },
      "elite_monster_spawn",
      "sol_erda_2x",
      "magnificent_souls",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-09-13",
    events: [
      "star_force_protection",
      "star_force_discount",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-09-20",
    events: ["ability_reset_discount", "monster_park_exp"],
    source: "Patch Notes",
  },
  {
    date: "2026-09-27",
    events: [
      "star_force_protection",
      "star_force_discount",
      "rune_cooldown",
      "rune_exp",
      "elite_monster_spawn",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-10-04",
    events: ["treasure_hunter_exp", "combo_kill_exp", "monster_park_exp"],
    source: "Patch Notes",
  },
  {
    date: "2026-10-11",
    events: [
      "star_force_protection",
      "star_force_discount",
      "spell_trace_discount",
      "star_force_oneplusone",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-10-18",
    events: ["monster_park_exp", "hexa_enhancement"],
    source: "Patch Notes",
  },
  {
    date: "2026-10-25",
    events: [
      "star_force_protection",
      "star_force_discount",
      "ability_reset_discount",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-11-01",
    events: ["magnificent_souls", "sol_erda_2x", "treasure_hunter_exp"],
    source: "Patch Notes",
  },
  {
    date: "2026-11-08",
    events: ["star_force_protection", "star_force_discount", "combo_kill_exp"],
    source: "Patch Notes",
  },
  {
    date: "2026-11-15",
    events: [
      "treasure_hunter_exp",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "monster_park_exp",
      "sol_erda_2x",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-11-22",
    events: [
      "star_force_protection",
      "star_force_discount",
      "ability_reset_discount",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-11-29",
    events: [
      "ability_reset_discount",
      "treasure_hunter_exp",
      "spell_trace_discount",
      "star_force_oneplusone",
      "monster_park_exp",
      "hexa_enhancement",
      "magnificent_souls",
      "monster_collection",
      "monsterblooms",
      "elite_monster_spawn",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-12-06",
    events: [
      "star_force_protection",
      "star_force_discount",
      "sol_erda_2x",
      "monster_park_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-12-13",
    events: [
      "treasure_hunter_exp",
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "monster_park_exp",
      "sol_erda_2x",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-12-20",
    events: [
      "star_force_discount",
      "star_force_protection",
      "ability_reset_discount",
    ],
    source: "Patch Notes",
  },
  {
    date: "2026-12-27",
    events: [
      "suspicious_fauxmiliar",
      "familiar_card_drop",
      "familiar_exp",
      "familiar_rank_up",
      "monster_park_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2027-01-03",
    events: [
      "star_force_discount",
      "star_force_protection",
      "hexa_enhancement",
    ],
    source: "Patch Notes",
  },
  {
    date: "2027-01-10",
    events: [
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "monster_park_exp",
      "familiar_rank_up",
      "suspicious_fauxmiliar",
    ],
    source: "Patch Notes",
  },
  {
    date: "2027-01-17",
    events: [
      "star_force_discount",
      "star_force_protection",
      "treasure_hunter_exp",
      "sol_erda_2x",
      "spell_trace_discount",
    ],
    source: "Patch Notes",
  },
  {
    date: "2027-01-24",
    events: [
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "monster_collection",
      "monsterblooms",
      "elite_monster_spawn",
      "familiar_card_drop",
      "familiar_exp",
    ],
    source: "Patch Notes",
  },
  {
    date: "2027-01-31",
    events: [
      "star_force_discount",
      "star_force_protection",
      "spell_trace_discount",
      "monster_park_exp",
      "magnificent_souls",
    ],
    source: "Patch Notes",
  },
  {
    date: "2027-02-07",
    events: [
      "rune_cooldown",
      "rune_exp",
      "combo_kill_exp",
      "treasure_hunter_exp",
      "familiar_rank_up",
      "suspicious_fauxmiliar",
    ],
    source: "Patch Notes",
  },
];

// helper to resolve event data from id or custom object
export const resolveEvent = (eventIdOrObject) => {
  if (typeof eventIdOrObject === "object") {
    return eventIdOrObject;
  }

  const eventType = Object.values(SUNNY_SUNDAY_EVENT_TYPES).find(
    (e) => e.id === eventIdOrObject,
  );

  return eventType || null;
};

// helper to check if a date has shining star force (both sf events)
export const hasShiningStarForce = (events) => {
  if (!Array.isArray(events)) return false;
  const resolvedEvents = events.map(resolveEvent).filter(Boolean);
  const hasDiscount = resolvedEvents.some(
    (e) => e.id === "star_force_discount",
  );
  const hasProtection = resolvedEvents.some(
    (e) => e.id === "star_force_protection",
  );
  const has51015 = resolvedEvents.some((e) => e.id === "star_force_51015");
  return hasDiscount && (hasProtection || has51015);
};

// get all sundays between two dates
export const getSundaysBetween = (startDate, endDate) => {
  const sundays = [];
  const current = new Date(startDate);

  // move to first sunday
  const dayOfWeek = current.getDay();
  if (dayOfWeek !== 0) {
    current.setDate(current.getDate() + (7 - dayOfWeek));
  }

  while (current <= endDate) {
    sundays.push(new Date(current));
    current.setDate(current.getDate() + 7);
  }

  return sundays;
};

// format date for display
export const formatSundayDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// format date short
export const formatSundayDateShort = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};
