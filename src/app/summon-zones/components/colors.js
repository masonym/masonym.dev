// Overlay colours. Fixed hsl rather than theme variables: they sit on the minimap image, which
// looks the same in both themes.
export const LINE_BOUNDARY = "hsl(300, 75%, 62%)";
export const LINE_TRANSITION = "hsl(185, 80%, 55%)";
export const SPAWN = "hsl(0, 85%, 58%)";
import { typeOf } from "@/lib/fieldsplit/summons";

// markers by kind (see KINDS in lib/fieldsplit/summons.js), and Sol Janus: Dusk's range
export const KIND_COLOR = {
  you: "hsl(330, 90%, 70%)",
  dawn: "hsl(50, 100%, 60%)",
  other: "hsl(195, 90%, 70%)",
};
export const DUSK_COLOR = "hsl(275, 85%, 72%)";
// listed skills, one per skill in the order they were first placed; hues clear of the kinds above,
// the grid lines and the zone fills
const SKILL_COLORS = [
  "hsl(20, 95%, 62%)",
  "hsl(220, 90%, 70%)",
  "hsl(90, 75%, 55%)",
  "hsl(160, 75%, 50%)",
  "hsl(250, 85%, 78%)",
  "hsl(0, 0%, 92%)",
];

/** Each entry's marker colour and range colour (Dusk's, for your character). */
export function entryColors(summons) {
  const order = [];
  return summons.map((s) => {
    if (s.kind !== "skill") return { marker: KIND_COLOR[s.kind], range: s.kind === "you" ? DUSK_COLOR : KIND_COLOR[s.kind] };
    if (!order.includes(s.skill)) order.push(s.skill);
    const c = SKILL_COLORS[order.indexOf(typeOf(s)) % SKILL_COLORS.length];
    return { marker: c, range: c };
  });
}
export const tint = (hsl, alpha) => hsl.replace("hsl(", "hsla(").replace(")", `, ${alpha})`);

export const ZONE_FILL = {
  visible: "hsla(126, 60%, 50%, 0.28)",
  depends: "hsla(38, 95%, 55%, 0.38)",
  hidden: "hsla(0, 75%, 50%, 0.42)",
};
export const SAFE_SPOT = "hsl(126, 60%, 55%)";
// a summon's state from where your character idles, as a ring around its marker
export const STANDING = {
  visible: "hsl(126, 70%, 55%)",
  depends: "hsl(38, 95%, 55%)",
  hidden: "hsl(0, 85%, 55%)",
};

export const STATUS = {
  hides: { label: "Map can hide summons", short: "Can hide", dot: "bg-progress-red" },
  unknown: { label: "Grid unknown", short: "Unknown", dot: "bg-progress-orange" },
  safe: { label: "Summons always visible", short: "Safe", dot: "bg-progress-green" },
};
