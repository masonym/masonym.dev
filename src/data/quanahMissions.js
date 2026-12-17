// Quanah Dimensional Missions, from the client:
// UI/UIWindowGL.img/DimensionSkillMission/missionListViewer:1/missionList (str, point, category,
// type), dumped from the GMS v272 client on 2026-11-23 with WzDataExtractor/WzDump (its README has
// the exact commands). The same 110 quest IDs are the
// Etc/GMSSeasonalWorldInfo.img Quest list's "[Dimensional Mission]" quests (69197-69306).
//
// `type` is the client's mission type: "round" missions reset when you die, "permanent" ones
// don't. The Level and Battlesim missions are ladders (each one checks a value is at least N, see
// QuestData/<id>.img/Check/0/infoex), so reaching a rung completes every rung below it. Star Force
// missions each check their own flag and are independent. A solo boss clear also completes the
// easier difficulties of that boss.
//
// `image` is the boss's file under public/bossImages/ (the client's "Seren (Extreme)" and
// "Kalos (Extreme)" are Chosen Seren and Kalos the Guardian).
export const MISSIONS = [
  { id: 69197, category: "level", type: "round", points: 50, value: 5, name: "Reach Inspector Lv. 5" },
  { id: 69198, category: "level", type: "round", points: 50, value: 10, name: "Reach Inspector Lv. 10" },
  { id: 69199, category: "level", type: "round", points: 100, value: 15, name: "Reach Inspector Lv. 15" },
  { id: 69200, category: "level", type: "round", points: 200, value: 20, name: "Reach Inspector Lv. 20" },
  { id: 69201, category: "level", type: "round", points: 300, value: 25, name: "Reach Inspector Lv. 25" },
  { id: 69202, category: "level", type: "round", points: 400, value: 30, name: "Reach Inspector Lv. 30" },
  { id: 69203, category: "level", type: "round", points: 500, value: 35, name: "Reach Inspector Lv. 35" },
  { id: 69204, category: "level", type: "round", points: 600, value: 40, name: "Reach Inspector Lv. 40" },
  { id: 69205, category: "level", type: "round", points: 700, value: 45, name: "Reach Inspector Lv. 45" },
  { id: 69206, category: "level", type: "round", points: 800, value: 50, name: "Reach Inspector Lv. 50" },
  { id: 69207, category: "level", type: "round", points: 1000, value: 55, name: "Reach Inspector Lv. 55" },
  { id: 69208, category: "level", type: "round", points: 1200, value: 60, name: "Reach Inspector Lv. 60" },
  { id: 69209, category: "level", type: "round", points: 1400, value: 65, name: "Reach Inspector Lv. 65" },
  { id: 69210, category: "level", type: "round", points: 1600, value: 70, name: "Reach Inspector Lv. 70" },
  { id: 69211, category: "level", type: "round", points: 1800, value: 75, name: "Reach Inspector Lv. 75" },
  { id: 69212, category: "level", type: "round", points: 2000, value: 80, name: "Reach Inspector Lv. 80" },
  { id: 69213, category: "level", type: "round", points: 2000, value: 85, name: "Reach Inspector Lv. 85" },
  { id: 69214, category: "level", type: "round", points: 2000, value: 90, name: "Reach Inspector Lv. 90" },
  { id: 69215, category: "level", type: "round", points: 2000, value: 95, name: "Reach Inspector Lv. 95" },
  { id: 69216, category: "level", type: "round", points: 2000, value: 100, name: "Reach Inspector Lv. 100" },
  { id: 69257, category: "battlesim", type: "round", points: 100, value: 5, name: "Clear Battlesim Floor 5" },
  { id: 69258, category: "battlesim", type: "round", points: 200, value: 10, name: "Clear Battlesim Floor 10" },
  { id: 69259, category: "battlesim", type: "round", points: 300, value: 15, name: "Clear Battlesim Floor 15" },
  { id: 69260, category: "battlesim", type: "round", points: 400, value: 20, name: "Clear Battlesim Floor 20" },
  { id: 69261, category: "battlesim", type: "round", points: 500, value: 25, name: "Clear Battlesim Floor 25" },
  { id: 69262, category: "battlesim", type: "round", points: 600, value: 30, name: "Clear Battlesim Floor 30" },
  { id: 69263, category: "battlesim", type: "round", points: 700, value: 35, name: "Clear Battlesim Floor 35" },
  { id: 69264, category: "battlesim", type: "round", points: 800, value: 40, name: "Clear Battlesim Floor 40" },
  { id: 69265, category: "battlesim", type: "round", points: 900, value: 45, name: "Clear Battlesim Floor 45" },
  { id: 69266, category: "battlesim", type: "round", points: 1000, value: 50, name: "Clear Battlesim Floor 50" },
  { id: 69217, category: "battlesim", type: "round", points: 1100, value: 55, name: "Clear Battlesim Floor 55" },
  { id: 69218, category: "battlesim", type: "round", points: 1200, value: 60, name: "Clear Battlesim Floor 60" },
  { id: 69219, category: "battlesim", type: "round", points: 1300, value: 65, name: "Clear Battlesim Floor 65" },
  { id: 69220, category: "battlesim", type: "round", points: 1400, value: 70, name: "Clear Battlesim Floor 70" },
  { id: 69221, category: "battlesim", type: "round", points: 1500, value: 75, name: "Clear Battlesim Floor 75" },
  { id: 69222, category: "battlesim", type: "round", points: 1600, value: 80, name: "Clear Battlesim Floor 80" },
  { id: 69223, category: "battlesim", type: "round", points: 1700, value: 85, name: "Clear Battlesim Floor 85" },
  { id: 69224, category: "battlesim", type: "round", points: 1800, value: 90, name: "Clear Battlesim Floor 90" },
  { id: 69225, category: "battlesim", type: "round", points: 1900, value: 95, name: "Clear Battlesim Floor 95" },
  { id: 69226, category: "battlesim", type: "round", points: 2000, value: 100, name: "Clear Battlesim Floor 100" },
  { id: 69227, category: "battlesim", type: "round", points: 2000, value: 105, name: "Clear Battlesim Floor 105" },
  { id: 69228, category: "battlesim", type: "round", points: 2000, value: 110, name: "Clear Battlesim Floor 110" },
  { id: 69229, category: "battlesim", type: "round", points: 2000, value: 115, name: "Clear Battlesim Floor 115" },
  { id: 69230, category: "battlesim", type: "round", points: 2000, value: 120, name: "Clear Battlesim Floor 120" },
  { id: 69231, category: "battlesim", type: "round", points: 2000, value: 125, name: "Clear Battlesim Floor 125" },
  { id: 69232, category: "battlesim", type: "round", points: 2000, value: 130, name: "Clear Battlesim Floor 130" },
  { id: 69233, category: "battlesim", type: "round", points: 2000, value: 135, name: "Clear Battlesim Floor 135" },
  { id: 69234, category: "battlesim", type: "round", points: 2000, value: 140, name: "Clear Battlesim Floor 140" },
  { id: 69235, category: "battlesim", type: "round", points: 2000, value: 145, name: "Clear Battlesim Floor 145" },
  { id: 69236, category: "battlesim", type: "round", points: 2000, value: 150, name: "Clear Battlesim Floor 150" },
  { id: 69237, category: "starforce", type: "permanent", points: 50, value: 5, name: "Reach 5 Star Force" },
  { id: 69238, category: "starforce", type: "permanent", points: 50, value: 8, name: "Reach 8 Star Force" },
  { id: 69239, category: "starforce", type: "permanent", points: 100, value: 10, name: "Reach 10 Star Force" },
  { id: 69240, category: "starforce", type: "permanent", points: 100, value: 12, name: "Reach 12 Star Force" },
  { id: 69241, category: "starforce", type: "permanent", points: 150, value: 15, name: "Reach 15 Star Force" },
  { id: 69242, category: "starforce", type: "permanent", points: 150, value: 16, name: "Reach 16 Star Force" },
  { id: 69243, category: "starforce", type: "permanent", points: 150, value: 17, name: "Reach 17 Star Force" },
  { id: 69244, category: "starforce", type: "permanent", points: 200, value: 18, name: "Reach 18 Star Force" },
  { id: 69245, category: "starforce", type: "permanent", points: 200, value: 19, name: "Reach 19 Star Force" },
  { id: 69246, category: "starforce", type: "permanent", points: 300, value: 20, name: "Reach 20 Star Force" },
  { id: 69247, category: "starforce", type: "permanent", points: 400, value: 21, name: "Reach 21 Star Force" },
  { id: 69248, category: "starforce", type: "permanent", points: 600, value: 22, name: "Reach 22 Star Force" },
  { id: 69249, category: "starforce", type: "permanent", points: 900, value: 23, name: "Reach 23 Star Force" },
  { id: 69250, category: "starforce", type: "permanent", points: 1200, value: 24, name: "Reach 24 Star Force" },
  { id: 69251, category: "starforce", type: "permanent", points: 1200, value: 25, name: "Reach 25 Star Force" },
  { id: 69252, category: "starforce", type: "permanent", points: 1200, value: 26, name: "Reach 26 Star Force" },
  { id: 69253, category: "starforce", type: "permanent", points: 1500, value: 27, name: "Reach 27 Star Force" },
  { id: 69254, category: "starforce", type: "permanent", points: 1800, value: 28, name: "Reach 28 Star Force" },
  { id: 69255, category: "starforce", type: "permanent", points: 2000, value: 29, name: "Reach 29 Star Force" },
  { id: 69256, category: "starforce", type: "permanent", points: 2000, value: 30, name: "Reach 30 Star Force" },
  { id: 69267, category: "boss", type: "permanent", points: 50, boss: "Lotus", difficulty: "Normal", image: "lotus", name: "Defeat Lotus (Normal) by Yourself" },
  { id: 69268, category: "boss", type: "permanent", points: 50, boss: "Damien", difficulty: "Normal", image: "damien", name: "Defeat Damien (Normal) by Yourself" },
  { id: 69269, category: "boss", type: "permanent", points: 100, boss: "Guardian Angel Slime", difficulty: "Normal", image: "guardian_angel_slime", name: "Defeat Guardian Angel Slime (Normal) by Yourself" },
  { id: 69270, category: "boss", type: "permanent", points: 100, boss: "Lucid", difficulty: "Easy", image: "lucid", name: "Defeat Lucid (Easy) by Yourself" },
  { id: 69271, category: "boss", type: "permanent", points: 150, boss: "Will", difficulty: "Easy", image: "will", name: "Defeat Will (Easy) by Yourself" },
  { id: 69272, category: "boss", type: "permanent", points: 150, boss: "Lucid", difficulty: "Normal", image: "lucid", name: "Defeat Lucid (Normal) by Yourself" },
  { id: 69273, category: "boss", type: "permanent", points: 200, boss: "Will", difficulty: "Normal", image: "will", name: "Defeat Will (Normal) by Yourself" },
  { id: 69274, category: "boss", type: "permanent", points: 200, boss: "Gloom", difficulty: "Normal", image: "gloom", name: "Defeat Gloom (Normal) by Yourself" },
  { id: 69275, category: "boss", type: "permanent", points: 200, boss: "Darknell", difficulty: "Normal", image: "darknell", name: "Defeat Darknell (Normal) by Yourself" },
  { id: 69276, category: "boss", type: "permanent", points: 250, boss: "Lotus", difficulty: "Hard", image: "lotus", name: "Defeat Lotus (Hard) by Yourself" },
  { id: 69277, category: "boss", type: "permanent", points: 250, boss: "Damien", difficulty: "Hard", image: "damien", name: "Defeat Damien (Hard) by Yourself" },
  { id: 69278, category: "boss", type: "permanent", points: 300, boss: "Lucid", difficulty: "Hard", image: "lucid", name: "Defeat Lucid (Hard) by Yourself" },
  { id: 69279, category: "boss", type: "permanent", points: 300, boss: "Verus Hilla", difficulty: "Normal", image: "verus_hilla", name: "Defeat Verus Hilla (Normal) by Yourself" },
  { id: 69280, category: "boss", type: "permanent", points: 400, boss: "Will", difficulty: "Hard", image: "will", name: "Defeat Will (Hard) by Yourself" },
  { id: 69281, category: "boss", type: "permanent", points: 400, boss: "Guardian Angel Slime", difficulty: "Chaos", image: "guardian_angel_slime", name: "Defeat Guardian Angel Slime (Chaos) by Yourself" },
  { id: 69282, category: "boss", type: "permanent", points: 400, boss: "Gloom", difficulty: "Chaos", image: "gloom", name: "Defeat Gloom (Chaos) by Yourself" },
  { id: 69283, category: "boss", type: "permanent", points: 500, boss: "Verus Hilla", difficulty: "Hard", image: "verus_hilla", name: "Defeat Verus Hilla (Hard) by Yourself" },
  { id: 69284, category: "boss", type: "permanent", points: 500, boss: "Darknell", difficulty: "Hard", image: "darknell", name: "Defeat Darknell (Hard) by Yourself" },
  { id: 69285, category: "boss", type: "permanent", points: 600, boss: "Chosen Seren", difficulty: "Normal", image: "chosen_seren", name: "Defeat Chosen Seren (Normal) by Yourself" },
  { id: 69286, category: "boss", type: "permanent", points: 800, boss: "Kalos the Guardian", difficulty: "Easy", image: "kalos_the_guardian", name: "Defeat Kalos the Guardian (Easy) by Yourself" },
  { id: 69287, category: "boss", type: "permanent", points: 800, boss: "First Adversary", difficulty: "Easy", image: "first_adversary", name: "Defeat First Adversary (Easy) by Yourself" },
  { id: 69288, category: "boss", type: "permanent", points: 800, boss: "Chosen Seren", difficulty: "Hard", image: "chosen_seren", name: "Defeat Chosen Seren (Hard) by Yourself" },
  { id: 69289, category: "boss", type: "permanent", points: 1000, boss: "Kaling", difficulty: "Easy", image: "kaling", name: "Defeat Kaling (Easy) by Yourself" },
  { id: 69290, category: "boss", type: "permanent", points: 1000, boss: "First Adversary", difficulty: "Normal", image: "first_adversary", name: "Defeat First Adversary (Normal) by Yourself" },
  { id: 69291, category: "boss", type: "permanent", points: 1000, boss: "Kalos the Guardian", difficulty: "Normal", image: "kalos_the_guardian", name: "Defeat Kalos the Guardian (Normal) by Yourself" },
  { id: 69292, category: "boss", type: "permanent", points: 1300, boss: "Lotus", difficulty: "Extreme", image: "lotus", name: "Defeat Lotus (Extreme) by Yourself" },
  { id: 69293, category: "boss", type: "permanent", points: 1300, boss: "Malefic Star", difficulty: "Normal", image: "malefic_star", name: "Defeat Malefic Star (Normal) by Yourself" },
  { id: 69294, category: "boss", type: "permanent", points: 1600, boss: "Kaling", difficulty: "Normal", image: "kaling", name: "Defeat Kaling (Normal) by Yourself" },
  { id: 69295, category: "boss", type: "permanent", points: 2000, boss: "Limbo", difficulty: "Normal", image: "limbo", name: "Defeat Limbo (Normal) by Yourself" },
  { id: 69296, category: "boss", type: "permanent", points: 2000, boss: "Kalos the Guardian", difficulty: "Chaos", image: "kalos_the_guardian", name: "Defeat Kalos the Guardian (Chaos) by Yourself" },
  { id: 69297, category: "boss", type: "permanent", points: 2000, boss: "Seren", difficulty: "Extreme", image: "chosen_seren", name: "Defeat Seren (Extreme) by Yourself" },
  { id: 69298, category: "boss", type: "permanent", points: 2000, boss: "Baldrix", difficulty: "Normal", image: "baldrix", name: "Defeat Baldrix (Normal) by Yourself" },
  { id: 69299, category: "boss", type: "permanent", points: 2000, boss: "First Adversary", difficulty: "Hard", image: "first_adversary", name: "Defeat First Adversary (Hard) by Yourself" },
  { id: 69300, category: "boss", type: "permanent", points: 2000, boss: "Jupiter", difficulty: "Normal", image: "jupiter", name: "Defeat Jupiter (Normal) by Yourself" },
  { id: 69301, category: "boss", type: "permanent", points: 2000, boss: "Kaling", difficulty: "Hard", image: "kaling", name: "Defeat Kaling (Hard) by Yourself" },
  { id: 69302, category: "boss", type: "permanent", points: 2000, boss: "Limbo", difficulty: "Hard", image: "limbo", name: "Defeat Limbo (Hard) by Yourself" },
  { id: 69303, category: "boss", type: "permanent", points: 2000, boss: "Malefic Star", difficulty: "Hard", image: "malefic_star", name: "Defeat Malefic Star (Hard) by Yourself" },
  { id: 69304, category: "boss", type: "permanent", points: 2000, boss: "Kalos the Guardian", difficulty: "Extreme", image: "kalos_the_guardian", name: "Defeat Kalos the Guardian (Extreme) by Yourself" },
  { id: 69305, category: "boss", type: "permanent", points: 2000, boss: "Baldrix", difficulty: "Hard", image: "baldrix", name: "Defeat Baldrix (Hard) by Yourself" },
  { id: 69306, category: "boss", type: "permanent", points: 2000, boss: "First Adversary", difficulty: "Extreme", image: "first_adversary", name: "Defeat First Adversary (Extreme) by Yourself" },
];

export const MISSION_CATEGORIES = [
  { id: "level", title: "Inspector Level", icon: "/quanah/skills/80013035.png" },
  { id: "battlesim", title: "Battlesim Floors", icon: "/quanah/skills/80013286.png" },
  { id: "starforce", title: "Star Force", unit: "★", icon: "/images/star-force.png" },
  { id: "boss", title: "Solo Bosses", icon: "/images/bosses.png" },
];

// Dimensional grade thresholds (score needed for grades 1-5), from the event notice. The client's
// mission window labels its gauge 0 / 5000 / 10000 / 15000 / 20000 with a 25000 maximum
// (label:tier0-4, gaugeBar:point/max), which disagrees on grades 4 and 5; the notice and in-game
// behaviour say 17,500 and 25,000.
export const GRADE_THRESHOLDS = [0, 5000, 10000, 17500, 25000];

// Grade badges, cropped from UI/_Canvas/UIWindowGL.img/DimensionSkillMission/tier/layer:tier0-4.
export const gradeBadge = (grade) => `/quanah/ui/mapae-grade${grade}.png`;

// Dimensional Skill rank odds at each Dimensional grade: the chance that one skill offered by a
// Dimensional Skill Coupon is each rank, out of 100,000. From the client,
// Etc/GMSSeasonalWorldInfo.img/Level/<grade 1-5>/Grade/<0-4> (0 = Normal ... 4 = Legendary, the
// skills' `grade` 1-5 in quanah.json), dumped from GMS v273 on 2026-12-16. Each row sums to 100,000.
// The same nodes carry a RefreshCount of 10/20/30/40/50, which disagrees with the event notice's
// skill refreshes (10/20/40/70/100), so it is left out.
export const SKILL_RANKS = ["Normal", "Rare", "Epic", "Unique", "Legendary"];
export const SKILL_RANK_ODDS = [
  [67490, 30450, 2030, 23, 7],
  [52600, 31400, 15700, 250, 50],
  [49950, 29950, 14950, 5050, 100],
  [0, 29950, 62880, 6650, 520],
  [0, 0, 91850, 7100, 1050],
];
