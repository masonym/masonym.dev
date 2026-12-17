# Field split ("summon zone") data - spec

Reference for `public/fieldsplit/`, the data behind the summon zone viewer.

## The mechanic

The game divides each map into a grid of cells, counted from the top-left of the map's grid box. You only
get updates for objects (players, mobs, summons) in the **3×3 block of cells around your own
cell**. A placed summon outside that block is hidden for you and stops attacking.

You change cell a **band** past each boundary in the direction you're moving, not at the boundary
itself:

- walking right past a boundary, you move into the next cell at `boundary + band`;
- walking back left, you move back at `boundary - band`.

That's why a summon stops at one line and only starts again at a different one.

**Vertically, the game places you by a point about 80 above your feet** (`BODY_Y` in `grid.js`),
about the middle of your character. Measured at the feet, both lines of a horizontal boundary sit 80
lower: walking down you switch at `boundary + band + 80`, walking up at `boundary - band + 80`. Along x
the band applies as is. Summons are placed into cells by their own position. Whether that position
also uses the offset hasn't been tested.

### The grid box

The grid starts from the **foothold box grown by the game's default view margins**: 10 in from the
left and right, **360 above the highest platform**, 190 below the lowest. That is the most common
`info/VR*` box around the footholds (2,236 maps exactly 360 above the top platform, 3,016 exactly 190
below, ~5,500 exactly 10 in on each side), so it's probably the game's default view box. The grid
follows it even where a map sets its own taller `VR*`. Until 2026-12-12 the grid started from `VR*`.
On most maps that is the same box or a few units off, but on some it starts hundreds of units higher.

Measured 2026-12-12 with a Dawn ring, reading the player marker off minimap screenshots. The
marker is centred on the feet (`MapHelper.img/minimap/user`, origin 5,5). Positions were calibrated
on the two portals in shot, at 16 map units a pixel, so each reading is good to about ±16:

| map | VR top vs default | ring | observed | VR grid predicted | default box + 80 predicts |
|---|---|---|---|---|---|
| Intermediate 2 (693107301) | 199 higher | y=451 ledge | paused climbing rope 1 at ~−1100, resumed going down at ~−812 | paused at −586, already on the −678 platform | −1076 / −819 |
| Advanced 2 (693108201) | 101 higher | y=−1020 platform | paused down rope 6 at ~362, resumed up rope 4 at ~122 | 183 (bare band) / −73 | 364 / 107 |
| Advanced 3 (693108501) | 227 higher | top platform (−1225) | never paused, standing on the floor (72) | paused from −148 | never paused: the floor is short of the 159 line |

v.273 (2026-12-16) reshaped Intermediate 2 and Advanced 2 (and Basic 2): the readings above are on their
v.272 layouts, so a retest has to be checked against the current grid, not this table.

Each pause/resume pair is about two bands apart (288 and 240, against 256), so the band holds.
Each pair is centred 71 and 86 below the default box's boundary; that's the 80. An earlier reading
in Advanced 2 (2026-12-10, ~253 on rope 5, with no portal calibration) fitted the VR grid with a
70 offset walking down only (`DOWN_EXTRA`). The calibrated retest above replaced it.

A map can hide a cell only when its walkable area spans **3+ cells in a row** (`canHide`).

| value | current | source |
|---|---|---|
| cell | 1366×768 | JP community sheet; was 1024×576 before New Age |
| band | 227×128 (1/6 of a cell) | same sheet |
| origin | top-left of the default box: foothold box + 10 / −360 / −10 / +190 (`origin: "auto"`) | Proving Fields tests above; also matches the sheet's worked example, Hidden Lakeshore 450001260 (3×2, VR within 19) |
| offset | 80 above the feet, vertical only (`BODY_Y`) | Proving Fields tests above |

**Confirmed on GMS (2026-11-24)** in Proving Fields: Basic 1 (693106101, 3×2): summons stopped
and resumed exactly at the predicted transition lines. The grid isn't stored in the WZ files;
it's built into the game.

Maps with `largeSplit` (a WZ map setting the game reads) use a wider, non-standard grid whose
meaning is unknown. Show them as "grid unknown"; their `xBounds`/`yBounds` are only the standard
grid.

### largeSplit test results

The page shows a `largeSplit` map as safe when either of these holds:

- **It can't hide a summon even on the standard grid** (walkable area under 3 cells both ways).
  Every test so far shows `largeSplit` cells are bigger than standard, never smaller.
- **Its value is listed in `LARGE_SPLIT_SAFE`** in the build script, which also records the tests.

Values 2, 3, 4 and 5 are listed. Each was tested on its widest and tallest map: the summon kept
attacking end to end, where the standard grid says it should have been hidden. The results need
cells 2-3.6× standard. Applying each value's scale to both axes, no shipped map can hide a summon. The one map too big
for that, World's Sorrow Depths 2 (4311 wide), was tested on its own and is safe too; a map like
that goes in `LARGE_SPLIT_UNSETTLED` until it's tested. The per-map results are in the comment above `LARGE_SPLIT_SAFE`. Every
`largeSplit` value on the site's maps is now covered: 8 and 10 maps are all 2×2 on the standard
grid; 6, 9, 12 and 16 only appear on instanced maps the site doesn't show.

## Placing summons

`src/lib/fieldsplit/summons.js`. You place your summons and your character (where you idle between
loot trips); the page shows where all the summons keep attacking, which ones are active from your
character's spot, and what looting elsewhere does to them. Markers can be dragged. It makes no
suggestions: where people put their summons depends on the class, the other summons and the route
they loot.

- **Several summons:** you see them all only while your cell is within one cell of every summon's
  cell. The overlap of their 3×3 blocks is the green area. Looting elsewhere pauses the far
  summons until you come back past the cyan line, so stopping inside a transition band (amber) can
  leave a summon paused until your next trip. Green is only where every summon is active whichever
  way you came in. For your character's spot the page names the paused summons, and for amber,
  which side to walk in from (`approachFrom`).
- **Kinds** (`KINDS`), with attack ranges from `Skill/50000.img` in `Data/Packs` (read with WzDump):
  - **Your character:** sees the summons; never hidden itself.
  - **Sol Janus: Dawn**: all the rings shrink each time another is placed (confirmed in game), so
    every ring has the range for how many are down (`summon/attack1/info/range`, each side / up /
    down): one ring 500001002, 280/415/145; two 500001003, 255/390/120; three 500001004,
    235/370/100. Removing a ring on the page sizes the rest back up.
    Up to 3 rings, 300–2500 apart (`common/s`, `common/range`, confirmed in game); the page warns
    when two rings break that.
  - **Class and common skills:** like a map planner, you search for your class and place its
    summons and attacks from a palette, next to the common ones (Erda Fountain, Erda Shower).
    Attacks are drawn with a dashed marker and never pause. Ranges come from the game data (see
    [Skills](#skills) below), with each placed skill getting its own colour. Summon ranges are
    stored facing left; a lopsided one has a flip toggle on its chip for a summon cast facing
    right. Most skills allow one down at a time, so clicking again moves it; Rock 'n Shock allows
    three.
  - **Other summon:** no range, just a position, for anything not in the list.
- **Sol Janus: Dusk** (500001001) is a checkbox, not a marker: it attacks around your character
  (the skill has no `summon` node; its Primal Crystals are SecondAtoms), so it never pauses. It
  can't be active alongside Dawn, so ticking it sets the Dawn rings aside (kept in the URL, shown
  again when unticked). People use it instead of three Dawn rings for the range, so its `common/lt2`/`rb2` box (1000 each
  side, 1000 up, 800 down) is drawn around the character. **Which box is the range is unconfirmed.**
  The skill also has a smaller `lt`/`rb` (600 each side, 600 up, 400 down), and nothing in the WZ
  says which one picks targets; maplemaps.net uses `lt2`/`rb2` (its July 2024 changelog says it
  corrected Dusk to the larger size). Each crystal (`Etc/SecondAtom.img` 57) also has its own ±300
  box, probably its target search, so `lt`/`rb` alone could still reach about 900 sideways. To test:
  attack something close with a monster 900-1000 to your side; crystals hitting it confirm
  `lt2`/`rb2`.
- **Spawns in range:** a spawn counts when an attack range overlaps the monster's *hitbox* there,
  not just its feet. Hitboxes are the `lt`/`rb` of the monster's first standing frame. They're drawn
  facing left and mirror when the monster turns, so off-centre ones are trimmed to the part covered
  either way (`bodyBox`); counting either facing instead would add about 4% more hits. Monsters
  are taken to be at their spawn point; they wander from there. That any
  overlap is enough (rather than, say, the hitbox's centre) is an assumption: it **hasn't been
  checked in game** for Dawn. To test: put a single Dawn where a tall monster's hitbox pokes into the
  bottom or side of its range but its feet are outside, and see if it's hit.
- **Colours:** the background is "if you stand here": green where every summon is active, amber
  where it depends on which way you came in, red where one is paused. It's what shows the loot
  route and the band trap. Once your character is placed, each summon also gets a ring for its
  state from that spot, and a paused summon's range fades.
- URL: `?map=<id>&class=<class>&summons=<kind>:<x>,<y>;...&dusk=1`, kind `y` (your character), `d`
  (Dawn), `o` (other) or a skill id, followed by `r` when it faces right (`35101012r:-600,72`);
  `dusk=1` when using Dusk. `class` only picks which palette is shown.

## Skills

`public/fieldsplit/skills.json` and `public/fieldsplit/skill-icons/<id>.png`, from WzDataExtractor's
`SummonSkillExtractor`, which dumps every skill with a `summon` node or a hitbox (`lt`/`rb`) in
`Skill/<job>.img` (summon actions and their ranges, `common` at max level, flags, icon), plus
VCore's class list for every 5th job skill. Classes come from the skill id (`JobData`), and for 5th
job skills from `Etc/VCore.img/vSkill/CoreData` (4th job code + 1, or `all`).

`src/scripts/build-summon-skills.mjs` decides what's placeable. Two sorts:

- **Summons**: anything with a `summon` node. Range: `summon/attack1/info/range`, or the first
  other `attack*` action's. Some have none there (Creeping Toxin, Bots 'n Tots, HEXA Rock 'n
  Shock), and are placed with no range drawn. A summon **follows you** (`follows: true`) when
  `summon/moveAbility` says so (Support Monkey, Sol Hecate, Lethe's Beckons). When it isn't set,
  a `move` or `fly` action decides, unless `footholdInstallSummoned` is set (Phoenix, Bahamut,
  Fury of the Wild). A summon that follows you stays in your cell, so the grid never pauses it.
  Only the summons that stay where they're cast count in the zones.
- **Attacks**: any other skill with `lt`/`rb` and a `mobCount`, `damage` or `attackCount` (so
  not party buffs). Passive procs (`psd` with no `action`: Frailty Curse) are left out. `psd`
  alone doesn't mean passive (Big Bang and Spirit Calibur carry it), and a missing `action` alone
  doesn't either (hidden pieces, HEXA Qi Projection). Attacks are placed where you'd stand to cast
  them, to plan where they land. They aren't left on the map, so they never pause and don't count
  in the zones.

Then:

- **Replaced:** a skill with `changeSkill` (`changeSkill/skill`, or `changeSkill/<n>/skill`)
  turns into its HEXA version once that's learned, so only the HEXA one is listed (Rolling Rainbow
  becomes HEXA Rolling Rainbow; Raging Blow becomes HEXA Raging Blow).
- **Hidden pieces:** many skills do their hitting through an `invisible` skill (Mo Xuan's HEXA
  Xuanshan Arts, Cannon Master's HEXA Monkey Mortar, Blitz Shield's attack). A hidden skill is
  listed when:
  - its `info/MainSkillID_WZ2` parent hasn't been replaced (not `changeSkill`, and not the `req`
    of a later piece or HEXA skill: Xuanshan Strike [Tian] is required by Xuanshan Cross, which is
    required by HEXA Xuanshan Arts [Tian]); or
  - with no parent, a visible skill still in use has the same class and base name. Base names
    drop HEXA/SHINE, a leading Advanced/Enhanced/Mega and a trailing numeral, so Buccaneer's
    HEXA Sea Serpent Burst counts as the proc of Sea Serpent Burst.
  Beginner hidden skills (job codes like 0, 1000, 2000) are never listed. `HIDDEN_INCLUDE`
  forces a few in (Fountain of Vengeance, Blitz Shield's and Solar Crest's attacks).
  The extract's `links` table (every skill: name, invisible, psd, main, change, req) is what
  these rules read.
- **Classes:** VCore's list, so branch skills land on every class that has them (Blitz Shield:
  every warrior; Phalanx Charge: Cygnus Knights and Mihile). Skills VCore lists as `all` (Erda
  Shower, Erda Nova, Solar Crest, True Arachnid Reflection) are the common row, with Sol Janus:
  Dawn and Erda Fountain (`EXTRA_COMMON`). HEXA versions and hidden pieces of 5th job skills sit in
  the shared 40000/50000 pools and take the classes of the VCore skill with the same name.
  `CLASS_OVERRIDE` covers the rest (Ghost Yaksha is Kanna's). Classes with nothing to place
  (Iel, not in this version yet) are left out.
- **Latest version only:** where a class has a HEXA (or Sia Astelle's SHINE) version of a skill,
  only that one is listed. Otherwise only the latest: Advanced/Enhanced/Mega over the plain one,
  then the highest numeral (Grim Contract III, [Shinsoku] Mist Slash IV). One entry per name, the
  visible one first (there are six HEXA Phalanx Charge ids).
- `EXCLUDE_NAMES` drops utility skills by base name, so their HEXA versions and hidden copies go
  too (Robo Conversion, Warp Gate, Spiritgate, Lotus Flower, Blink Shot/Bolt anchors, Mirrored
  Target). `EXCLUDE` drops Solar Crest's cast by id. `MAX`: summons that can have more than one
  down (Rock 'n Shock's three). Attacks can be placed any number of times.

Only skills with a hitbox or a summon are listed: Kanna's old Kishin is gone from the current data.

```jsonc
{
  "generated": "2026-12-12T...",
  "common": ["500001002", "400001064", "400001060", "400001008", "400001036", "400001039"],
  "classes": [{ "name": "Mechanic", "skills": ["35141006", "35141007", "35141000"] }],  // summons first
  "skills": {
    // sort: summon or attack; box: [l, t, r, b] from where it sits (summon) or where you stand
    // (attack), facing left; time: a summon's seconds at max level; max: how many can be down
    // (1 when missing); icon: has skill-icons/<id>.png
    "35141006": { "name": "HEXA Robo Launcher RM7", "sort": "summon", "box": [-470, -150, 0, 0], "time": 98, "icon": true },
    "35141000": { "name": "HEXA Heavy Salvo Plus", "sort": "attack", "box": [-540, -235, 30, 65], "max": 99, "icon": true }
  }
}
```

## Regenerating

```bash
cd /mnt/c/Users/Mason/Documents/coding_projects/WzDataExtractor
E=FieldSplitExtractor/bin/Release/net10.0-windows7.0/FieldSplitExtractor.exe   # build it first if missing
$E --minimaps --all --min-spawns 3        # ~2 min -> output/fieldsplit/ (all maps + minimaps)
# also needs output/maps/maps.json from MapExtractor (see docs/map-data.md) for regions and mob names

cd /mnt/c/Users/Mason/Documents/coding_projects/masonym.dev
npm run build-fieldsplit-data
```

Skills, for the planner's palette:

```bash
cd /mnt/c/Users/Mason/Documents/coding_projects/WzDataExtractor
S=SummonSkillExtractor/bin/Release/net10.0-windows7.0/SummonSkillExtractor.exe   # dotnet build -c Release first if missing
$S                                        # ~20 s -> output/summon-skills/ (summon-skills.json + icons)

cd /mnt/c/Users/Mason/Documents/coding_projects/masonym.dev
npm run build-summon-skills               # prints each class's list: check it after a patch
```

The build script keeps maps with a name, at least 3 spawn points and a world-map region, which is
the same cut as the burning-field catalogue. That drops the instanced copies (954 Monster Park,
993 story instances). Hunting maps that aren't on the world map but should ship, currently Quanah's
Proving Fields, are listed in `EXTRA_MAPS` in the script with the region to show them under.
Only maps whose monsters are all level 200+ ship (`MIN_LEVEL`), each tagged with a picker `category` (Arcane River,
Grandis, Quanah, Other) from `CATEGORIES`. Every map gets grid, minimap and spawn data, so the page can show any map, not just the ones
that can hide a summon.

## `fieldsplit.json`

```jsonc
{
  "generated": "2026-11-24T...",
  "cell": [1366, 768],
  "band": [227, 128],
  "origin": "auto",
  "categories": ["Arcane River", "Grandis", "Quanah", "Other"],
  "largeSplitSafe": [2, 3, 4, 5],          // largeSplit values tested and found never to hide
  "largeSplitUnsettled": [],               // maps on those values too big for the tests to settle
  "mobs": { "8641013": ["Joyful Erda", 209] },  // id -> [name, level]
  // id -> [l, t, r, b] from the monster's feet, facing left; missing for the two ally mobs (Belle, Brighton)
  "hitboxes": { "8641013": [-49, -189, 40, 0] },
  "maps": [
    {
      "id": 450001260,
      "name": "Hidden Lakeshore",
      "street": "Lake of Oblivion",
      "category": "Arcane River",              // picker category (CATEGORIES in the build script)
      "region": "Vanishing Journey",          // world-map region (MapExtractor)
      "minLv": 209, "maxLv": 209,
      "spawns": 37,
      "cells": [3, 2],                         // [across, down] over the grid box
      "walkCells": [3, 2],                     // cells the walkable (foothold) area touches
      "canHide": true,                         // walkCells has 3+ in either direction
      "largeSplit": 3,                         // only when the map has one

      // grid, minimap and spawns (every map with a minimap):
      "grid": [-1172, -889, 2108, 237],        // [l, t, r, b] box the grid starts from (map units)
      "fh": [-1182, -529, 2118, 47],           // walkable foothold box
      "xBounds": [194, 1560],                  // vertical cell boundaries (x)
      "yBounds": [-121],                       // horizontal cell boundaries (y)
      "miniMap": [1172, 908, 4, 3280, 1145],   // [centerX, centerY, mag, width, height]
      "mobs": [8641013],                       // distinct monsters, most spawns first
      "spawnPts": [[-573, 47, 0]]              // [x, y, index into this map's mobs]
    }
  ]
}
```

Cell `(c, r)` covers `x ∈ [grid.l + c·cell.w, grid.l + (c+1)·cell.w)`, and the same for y. A
point's cell is `floor((x - grid.l) / cell.w)`, clamped to `[0, cells[0] - 1]`.

## Drawing on the minimap

`public/fieldsplit/minimap/<id>.png` is the game's own minimap, roughly 1/16 scale.

```
minimap pixel = (map coord + center) / 2^mag
```

Put an SVG over the image with `viewBox="-centerX -centerY width height"`. Everything can then
be drawn in map units: boundaries from `xBounds`/`yBounds`, transition lines at ± `band`, spawn
points.
