/**
 * The skills the summon zones planner can place: per class, the summons that stay where you cast
 * them and the attacks with a hitbox, and the common ones every class has. No React here.
 *
 * Data: public/fieldsplit/skills.json, built by src/scripts/build-summon-skills.mjs from the
 * WzDataExtractor SummonSkillExtractor dump (docs/fieldsplit-data.md, "Skills").
 */

const DATA_URL = "/fieldsplit/skills.json";

/** Sol Janus: Dawn, drawn by the page itself (see KINDS.dawn in summons.js). */
export const DAWN_ID = "500001002";

export const iconUrl = (id) => `/fieldsplit/skill-icons/${id}.png`;

let cache = null;
let inflight = null;

/** Fetches the skill list once per page load. */
export async function loadSkills() {
  if (cache) return cache;
  if (inflight) return inflight;
  inflight = (async () => {
    const res = await fetch(DATA_URL);
    if (!res.ok) throw new Error(`Could not load the skill data (${res.status})`);
    const raw = await res.json();
    const skills = {};
    for (const [id, s] of Object.entries(raw.skills)) {
      const [l, t, r, b] = s.box ?? [];
      skills[id] = {
        id,
        name: s.name,
        icon: s.icon ? iconUrl(id) : null,
        time: s.time ?? null,
        max: s.max ?? 1,
        // a summon, or an attack cast from where you stand
        summon: s.sort === "summon",
        // a summon that follows you: it stays in your cell, so the grid never pauses it
        follows: !!s.follows,
        box: s.box ? { l, t, r, b } : null,
        // drawn facing left; only a lopsided range changes when the summon faces right
        flips: !!s.box && l !== -r,
      };
    }
    cache = { ...raw, skills, byClass: new Map(raw.classes.map((c) => [c.name, c.skills])) };
    return cache;
  })();
  try {
    return await inflight;
  } finally {
    inflight = null;
  }
}

/** A range box facing right instead of left. */
export const mirror = (box) => ({ l: -box.r, t: box.t, r: -box.l, b: box.b });
