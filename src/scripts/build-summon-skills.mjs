/**
 * build-summon-skills.mjs
 *
 * Builds the skill palette for the summon zones planner: per class, the skills you can place on
 * the map, plus the common ones every class has (Sol Janus: Dawn, Erda Fountain, Erda Shower...).
 * Two sorts:
 * - summons (a `summon` node). One that stays where you cast it is what the field split grid can
 *   pause; one that follows you (Phoenix, Support Monkey) stays in your cell, so it never pauses.
 * - attacks: any other skill with a hitbox (`lt`/`rb`) that hits monsters, placed to plan where
 *   it lands. They aren't objects left on the map, so the grid doesn't affect them.
 *
 * Run: node src/scripts/build-summon-skills.mjs [--src <dir>]
 *
 * Input:
 *   <src>/summon-skills.json, <src>/icons/<id>.png   (WzDataExtractor SummonSkillExtractor)
 * Output (public/fieldsplit/):
 *   skills.json, skill-icons/<id>.png
 *
 * See docs/fieldsplit-data.md ("Skills") for the schema.
 */

import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync } from "fs";
import { dirname, join, resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, "../..");
const WZ_OUT = "/mnt/c/Users/Mason/Documents/coding_projects/WzDataExtractor/output";

const argv = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = argv.indexOf(name);
  return i !== -1 ? argv[i + 1] : fallback;
};
const SRC_DIR = arg("--src", join(WZ_OUT, "summon-skills"));
const OUT_DIR = join(REPO_ROOT, "public", "fieldsplit");

/**
 * Common skills besides the ones VCore lists for "all" classes (Erda Shower, Erda Nova, Solar
 * Crest, True Arachnid Reflection). Sol Janus: Dawn is drawn by the page itself (its range depends
 * on how many rings are down, see DAWN_BOXES in lib/fieldsplit/summons.js), so only its name and
 * icon are used. Erda Fountain (400001064) is hidden in the skill window (`invisible`), but it's
 * the summon every class places. Sol Janus: Dusk has no entry: the page carries it as a checkbox.
 */
const EXTRA_COMMON = ["500001002", "400001064"];

/**
 * Hidden (`invisible`) skills are mostly pieces of other skills, and many are the actual attack of
 * the skill in the window (Mo Xuan's Xuanshan Arts [Tian] fires 175141001). The data links them
 * (see hiddenListed); these are the ones it doesn't, listed by hand.
 */
const HIDDEN_INCLUDE = new Set([
  "2311014", // Bishop: Fountain of Vengeance (cast by Holy Fountain)
  "400001011", // Blitz Shield's attack (400001010 is the shield)
  "400001060", // Solar Crest's attack (400001059 is the cast)
]);

/** Skills the id, VCore and name rules put under the wrong classes, or under none. */
const CLASS_OVERRIDE = {
  // a "Shikigami Skill" (its description), so Kanna's; not in VCore, and 40002 is every magician
  400021114: ["Kanna"],
};

/** More than one of a summon can be down at once. Other summons: 1, and recasting moves it. */
const MAX = {
  35111002: 3, // Rock 'n Shock: three make the triangle (its only attack is attackTriangle)
  35141007: 3, // HEXA Rock 'n Shock
};
/** Attacks aren't left on the map: place as many as you like (up to the page's total). */
const ATTACK_MAX = 99;

/**
 * Skills the rules would take that aren't something a player places for mobbing, by name (base
 * name, so their HEXA versions and hidden copies go too).
 */
const EXCLUDE_NAMES = new Set([
  "Robo Conversion: CB-P1", // a transformation
  "Talisman: Warp Gate",
  "Spiritgate", // Shade
  "Lotus Flower",
  "Blink Shot", // teleport anchors
  "Blink Bolt",
  "Mirrored Target", // a decoy
]);
/** By id: Solar Crest's cast (400001059), whose attack is the summon 400001060. */
const EXCLUDE = new Set(["400001059"]);

/**
 * Skills whose changeSkill only swaps them out under a condition, so they're still cast as
 * themselves and stay listed. v.273: HEXA Divine Art: Howling Storm changes into Divine Art:
 * Sky-Shattering Strike only while Supreme Divine Assault (the 3rd HEXA node) is active.
 */
const KEEP_CHANGED = new Set(["175141006"]);

const src = JSON.parse(readFileSync(join(SRC_DIR, "summon-skills.json"), "utf8"));
const byId = new Map(src.skills.map((s) => [s.id, s]));

// class names by job code; beginner codes are shared (1000 is every Cygnus Knight), so a skill
// from one is listed under every class that has the code
const classesOf = new Map();
for (const [name, codes] of Object.entries(src.classes))
  for (const c of codes) classesOf.set(c, [...(classesOf.get(c) ?? []), name]);
const codesToClasses = (codes) => [...new Set(codes.flatMap((c) => classesOf.get(c) ?? []))];

const ALL = "all";
/**
 * A skill's name without its upgrade marks, so each version of it compares equal: HEXA/SHINE
 * anywhere ("[Execute] HEXA Poison Needle"), a leading Advanced/Enhanced/Mega (Zero's "Advanced
 * Rolling Assault" -> "HEXA Rolling Assault"), and a trailing roman numeral (Evan's "Mana Burst
 * I"-"IV" -> "HEXA Mana Burst", Kain's "Strike Arrow II").
 */
const baseName = (name) =>
  name
    .replace(/\b(HEXA|SHINE) /g, "")
    .trim()
    .replace(/^(Advanced|Enhanced|Mega) /, "")
    .replace(/ (I|II|III|IV|V)$/, "");
const sixth = (name) => /\b(HEXA|SHINE) /.test(name);

// VCore's classes for 5th job skills, by name too: their HEXA upgrades and hidden attack pieces
// (HEXA Phalanx Charge, Blitz Shield's attack) live in the shared 40000/50000 pools under the
// same name and aren't in VCore themselves
const vcoreByName = new Map();
for (const v of src.vcore) {
  const key = baseName(v.name);
  if (key && !vcoreByName.has(key)) vcoreByName.set(key, v.all ? ALL : codesToClasses(v.jobCodes));
}

/** The classes a skill belongs to, ALL for every class, or null. */
function classesFor(s) {
  if (CLASS_OVERRIDE[s.id]) return CLASS_OVERRIDE[s.id];
  if (s.vcoreAll) return ALL;
  if (s.jobCodes) return codesToClasses(s.jobCodes);
  const own = classesOf.get(s.jobCode);
  if (own) return own;
  return vcoreByName.get(baseName(s.name)) ?? null;
}

const links = src.links;
const jobOf = (id) => Math.floor(Number(id) / 10000);

// beginner job codes: the first code of a class whose next code is a whole job group away
// (Mo Xuan 17000 -> 17500), plus 0. Their hidden skills are event and ring summons every class
// shares (Archangel, Goddess' Guard), not class skills.
const BEGINNER = new Set([0]);
for (const codes of Object.values(src.classes)) if (codes[1] - codes[0] >= 100) BEGINNER.add(codes[0]);

// parents of hidden attack pieces, and the parents a later version requires: Xuanshan Strike
// [Tian] (175000001) is required by Xuanshan Cross [Tian] (175120017), which HEXA Xuanshan Arts
// [Tian] (175141000) requires, and each fires its own hidden attacks
const pieceParents = new Set(Object.values(links).flatMap((l) => (l.main ? [l.main] : [])));
const superseded = new Set();
for (const [id, l] of Object.entries(links))
  if (pieceParents.has(id) || sixth(l.name)) for (const r of l.req ?? []) if (pieceParents.has(r)) superseded.add(r);
for (const [id, l] of Object.entries(links)) if (l.change && !KEEP_CHANGED.has(id)) superseded.add(id);

// visible skills still in use (not replaced by a HEXA version), by class and base name: a hidden
// skill of the same class and base name is what they fire (Blitz Shield 400001010 -> 400001011,
// HEXA Rolling Rainbow 5341014 -> its summon 5341007), or its HEXA version (Buccaneer's HEXA Sea
// Serpent Burst, job 514, is the proc of Sea Serpent Burst, job 510). Where the visible one has a
// hitbox too, the list keeps that one (see finish).
const classesOfLink = (id, name) => {
  const own = classesOf.get(jobOf(id));
  if (own) return own;
  const v = vcoreByName.get(baseName(name));
  return v === ALL ? [ALL] : (v ?? []);
};
const inUse = new Set(
  Object.entries(links)
    .filter(([, l]) => !l.invisible && !l.change && l.name.trim())
    .flatMap(([id, l]) => classesOfLink(id, l.name).map((c) => `${c}|${baseName(l.name)}`)),
);

/** Whether a hidden skill is the real attack or summon of a skill in the window. */
function hiddenListed(s) {
  if (HIDDEN_INCLUDE.has(s.id)) return true;
  if (BEGINNER.has(s.jobCode)) return false;
  const main = links[s.id]?.main;
  if (main) return !superseded.has(main);
  return classesOfLink(s.id, s.name).some((c) => inUse.has(`${c}|${baseName(s.name)}`));
}

/**
 * Whether a summon follows you rather than staying where it's cast: its `moveAbility` when set
 * (0 stays; Support Monkey's 1 and Lethe's 3 follow), else whether it has a move or fly animation,
 * unless it's installed on a foothold (Jett's Turret Deployment has a move animation).
 */
function follows(s) {
  const set = s.summon.find((a) => a.name === "moveAbility")?.value;
  if (typeof set === "number") return set !== 0;
  if (s.flags.footholdInstallSummoned) return false;
  return s.summon.some((a) => a.name === "move" || a.name === "fly");
}
const attacks = (s) => ["mobCount", "damage", "attackCount"].some((k) => k in s.common);

/**
 * The range as [l, t, r, b], facing left as drawn. A summon's is attack1's range, or the first
 * other attack action's (other actions' ranges aren't attacks: Bots 'n Tots' `die` is its
 * self-destruct). An attack's is the skill's `lt`/`rb`, from where you stand.
 */
function rangeBox(s) {
  if (s.summon) {
    const list = s.summon.filter((a) => a.range?.lt && /^attack/.test(a.name));
    const a = list.find((x) => x.name === "attack1") ?? list[0];
    return a ? [...a.range.lt, ...a.range.rb] : null;
  }
  const r = s.ranges.lt;
  return r ? [...r.lt, ...r.rb] : null;
}

/** "summon", "attack", or null when the skill isn't placeable. */
function sortOf(s) {
  if (!s.name.trim() || EXCLUDE.has(s.id) || EXCLUDE_NAMES.has(baseName(s.name))) return null;
  if (s.flags.invisible && !hiddenListed(s)) return null;
  // replaced by its HEXA version (changeSkill), which is listed instead
  if (links[s.id]?.change && !KEEP_CHANGED.has(s.id)) return null;
  if (s.summon) return "summon";
  // an attack has a hitbox and hits monsters. Neither `psd` nor a missing action alone means
  // passive (Big Bang is psd, HEXA Qi Projection and hidden pieces have no action); a passive
  // proc like Frailty Curse is both.
  if ((!s.action && s.flags.psd) || !rangeBox(s) || !attacks(s)) return null;
  return "attack";
}

const skills = {};
const iconFiles = [];
function add(s, sort) {
  if (skills[s.id]) return;
  const entry = { name: s.name.trim(), sort };
  const box = rangeBox(s);
  if (box) entry.box = box;
  if (typeof s.common.time === "number" && sort === "summon") entry.time = s.common.time;
  if (sort === "summon" && follows(s)) entry.follows = true;
  const max = sort === "attack" ? ATTACK_MAX : MAX[s.id];
  if (max) entry.max = max;
  if (s.icon && existsSync(join(SRC_DIR, s.icon))) {
    entry.icon = true;
    iconFiles.push(s.id);
  }
  skills[s.id] = entry;
}

// pick, per class: skill ids
const perClass = new Map(Object.keys(src.classes).map((c) => [c, []]));
const common = [];
let skipped = 0;
for (const s of src.skills) {
  const sort = sortOf(s);
  if (!sort) {
    skipped++;
    continue;
  }
  const listed = classesFor(s);
  if (!listed) continue;
  if (listed === ALL) common.push(s.id);
  else for (const c of listed) perClass.get(c)?.push(s.id);
}
for (const id of EXTRA_COMMON) {
  if (!byId.has(id)) throw new Error(`common skill ${id} missing from the extract`);
  if (!common.includes(id)) common.push(id);
}

/**
 * A list as shown: one skill per name (a class can have several ids for one skill, like the six
 * HEXA Phalanx Charges), only the HEXA/SHINE version where there is one, else only the latest
 * version, summons before attacks, by id (so by job advancement).
 */
function finish(ids) {
  const list = ids.map((id) => byId.get(id));
  const hasSixth = new Set(list.filter((s) => sixth(s.name)).map((s) => baseName(s.name)));
  const seen = new Set();
  const out = [];
  // without a HEXA version, the latest version: Advanced/Enhanced/Mega over the plain one, the
  // highest numeral (Grim Contract III over II), then the highest id
  const rank = (s) => {
    const n = s.name.trim();
    const numeral = ["I", "II", "III", "IV", "V"].indexOf(/ (I|II|III|IV|V)$/.exec(n)?.[1]) + 1;
    return (/^(Advanced|Enhanced|Mega) /.test(n) ? 100 : 0) + numeral;
  };
  const later = (a, b) => rank(a) - rank(b) || Number(a.id) - Number(b.id);
  const latest = new Map();
  for (const s of list) {
    const key = baseName(s.name);
    if (!sixth(s.name) && (!latest.has(key) || later(s, latest.get(key)) > 0)) latest.set(key, s);
  }
  // the visible one of a name first, so a hidden copy doesn't stand in for it
  const pickOrder = [...list].sort((a, b) => !!a.flags.invisible - !!b.flags.invisible || Number(a.id) - Number(b.id));
  for (const s of pickOrder) {
    if (!sixth(s.name) && hasSixth.has(baseName(s.name))) continue;
    if (!sixth(s.name) && latest.get(baseName(s.name)).name.trim() !== s.name.trim()) continue;
    if (seen.has(s.name.trim())) continue;
    seen.add(s.name.trim());
    out.push(s);
  }
  out.sort((a, b) => Number(a.id) - Number(b.id));
  out.sort((a, b) => (sortOf(a) === sortOf(b) ? 0 : sortOf(a) === "summon" ? -1 : 1));
  for (const s of out) add(s, sortOf(s) ?? "summon");
  return out.map((s) => s.id);
}

const commonIds = finish(common);
const out = {
  generated: src.generated,
  // the page's own order up front: Dawn, then Erda Fountain
  common: [...EXTRA_COMMON, ...commonIds.filter((id) => !EXTRA_COMMON.includes(id))],
  // classes with nothing to place aren't in this version of the game yet (Iel)
  classes: [...perClass]
    .map(([name, ids]) => ({ name, skills: finish(ids) }))
    .filter((c) => c.skills.length)
    .sort((a, b) => a.name.localeCompare(b.name)),
  skills,
};

mkdirSync(OUT_DIR, { recursive: true });
rmSync(join(OUT_DIR, "skill-icons"), { recursive: true, force: true });
mkdirSync(join(OUT_DIR, "skill-icons"), { recursive: true });
for (const id of iconFiles) copyFileSync(join(SRC_DIR, "icons", `${id}.png`), join(OUT_DIR, "skill-icons", `${id}.png`));
writeFileSync(join(OUT_DIR, "skills.json"), JSON.stringify(out));

const listedCount = out.classes.reduce((n, c) => n + c.skills.length, 0);
console.log(
  `skills.json: ${Object.keys(skills).length} skills (${listedCount} class listings, ${out.common.length} common), ` +
    `${iconFiles.length} icons; ${skipped} skills not placeable`,
);
const show = (ids) =>
  ids.map((id) => `${skills[id].name}${skills[id].sort === "summon" ? (skills[id].follows ? "^" : "*") : ""}`).join(", ") || "-";
console.log(`  Common: ${show(out.common)}`);
for (const c of out.classes) console.log(`  ${c.name}: ${show(c.skills)}`);
