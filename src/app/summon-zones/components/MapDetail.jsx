"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowLeftRight, X } from "lucide-react";
import { cellBox, cellIndex, geometry, safeSummonCells } from "@/lib/fieldsplit/grid";
import {
  KINDS,
  MAX_SUMMONS,
  approachFrom,
  bodyBox,
  coveredSpawns,
  isPlaced,
  labels as summonLabels,
  maxOf,
  nameOf,
  ordinals,
  pausePlan,
  rangeBoxes,
  spacingIssues,
  statusesAt,
  summonZones,
  typeOf,
} from "@/lib/fieldsplit/summons";
import { DAWN_ID } from "@/lib/fieldsplit/skills";
import ClassPicker from "./ClassPicker";
import {
  KIND_COLOR,
  LINE_BOUNDARY,
  LINE_TRANSITION,
  SAFE_SPOT,
  SPAWN,
  STANDING,
  STATUS,
  ZONE_FILL,
  entryColors,
  tint,
} from "./colors";

const STATUS_TEXT = { visible: "active", depends: "depends on direction", hidden: "paused" };
const cellList = (cells) => cells.map((c) => `${c.c},${c.r}`).join(", ");
const nameList = (names) =>
  names.length < 3 ? names.join(" and ") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;

export default function MapDetail({ map, data, summons: saved, onSummons, dusk, onDusk, jobClass, onJobClass }) {
  // largeSplit maps use a bigger grid than we can draw; the standard one is only shown on request
  const nonStandard = map.largeSplit != null;
  const [showGrid, setShowGrid] = useState(!nonStandard);
  const [showSpawns, setShowSpawns] = useState(true);
  const [showHitboxes, setShowHitboxes] = useState(true);
  // what a click places: a kind ("you", "dawn", "other") or a listed skill's id (see typeOf)
  const [pick, setPick] = useState("dawn");
  const [hover, setHover] = useState(null);
  // while dragging a marker, the layout lives here and goes to the URL on release
  const [draft, setDraft] = useState(null);
  const all = draft ?? saved;
  // Dusk and Dawn can't be active together: with Dusk on, the Dawn rings are kept (in the URL too)
  // but set aside until it's turned off. Everything below works on the entries in play.
  const { summons, playIdx, setAside } = useMemo(() => {
    const inPlay = (s) => !(dusk && s.kind === "dawn");
    const idx = all.flatMap((s, i) => (inPlay(s) ? [i] : []));
    return { summons: idx.map((i) => all[i]), playIdx: idx, setAside: all.filter((s) => !inPlay(s)) };
  }, [all, dusk]);
  // set-aside entries are all Dawn rings, and there are no Dawn rings in play while they're aside,
  // so putting them first keeps the rings' numbering
  const setSummons = (next) => onSummons([...setAside, ...next]);
  const me = summons.find((s) => s.kind === "you");
  const pickClass = (c) => {
    onJobClass(c);
    const common = pick in KINDS || data.skills.common.includes(pick);
    if (!common && !data.skills.byClass.get(c)?.includes(pick)) setPick(dusk ? "you" : "dawn");
  };
  const toggleDusk = (v) => {
    onDusk(v);
    if (v && pick === "dawn") setPick(me ? "other" : "you");
  };

  const g = useMemo(() => geometry(map, data), [map, data]);
  const safe = useMemo(() => safeSummonCells(g), [g]);
  // only "hides" maps can pause a summon, so zones and loot warnings only apply there
  const hides = map.status === "hides";

  const names = useMemo(() => summonLabels(summons), [summons]);
  const nth = useMemo(() => ordinals(summons), [summons]);
  const colors = useMemo(() => entryColors(summons), [summons]);
  const boxes = useMemo(() => rangeBoxes(summons, { dusk }), [summons, dusk]);
  const bodies = useMemo(() => map.mobs.map((id) => bodyBox(data.hitboxes[id])), [map, data]);
  const covered = useMemo(
    () => coveredSpawns(summons, boxes, map.spawnPts, bodies),
    [summons, boxes, map, bodies],
  );
  const anyPlaced = summons.some(isPlaced);
  // each placed summon's state from where your character idles
  const standing = me && hides && anyPlaced ? statusesAt(g, summons, me.x, me.y) : null;
  const plan = useMemo(() => (hides && anyPlaced ? pausePlan(g, summons) : null), [g, summons, hides, anyPlaced]);
  const spacing = useMemo(() => spacingIssues(summons), [summons]);

  const mobCounts = useMemo(() => {
    const c = new Array(map.mobs.length).fill(0);
    for (const [, , i] of map.spawnPts) c[i]++;
    return map.mobs.map((id, i) => ({ id, name: data.mobs[id]?.[0] ?? `Mob ${id}`, lv: data.mobs[id]?.[1], n: c[i] }));
  }, [map, data]);

  // a click adds a summon of the picked kind, or when that kind is at its limit, moves the nearest
  // one of that kind there
  const place = (p) => {
    const def = data.skills.skills[pick];
    const entry = def ? { kind: "skill", skill: pick, def, flip: false, ...p } : { kind: pick, ...p };
    const same = summons.flatMap((s, i) => (typeOf(s) === pick ? [i] : []));
    if (same.length < maxOf(entry) && summons.length < MAX_SUMMONS) return setSummons([...summons, entry]);
    if (!same.length) return;
    const dist = (i) => Math.hypot(summons[i].x - p.x, summons[i].y - p.y);
    const k = same.reduce((a, b) => (dist(b) < dist(a) ? b : a));
    setSummons(summons.map((s, i) => (i === k ? { ...s, ...p } : s)));
  };
  const drag = {
    // i indexes the entries in play; the draft holds the whole layout
    move: (i, p) => setDraft((d) => (d ?? saved).map((s, j) => (j === playIdx[i] ? { ...s, ...p } : s))),
    end: () => {
      if (draft) onSummons(draft);
      setDraft(null);
    },
  };

  return (
    <section className="space-y-4">
      <header>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="text-2xl font-bold text-primary-bright">{map.name}</h2>
          <span className="text-primary-dim text-sm">#{map.id}</span>
        </div>
        <p className="text-primary">
          {map.street} · {map.region}
          {map.minLv != null && ` · Lv ${map.minLv}${map.maxLv !== map.minLv ? `–${map.maxLv}` : ""}`}
        </p>
      </header>

      <Verdict map={map} safe={safe} />

      <SummonPicker
        catalog={data.skills}
        jobClass={jobClass}
        onJobClass={pickClass}
        summons={summons}
        names={names}
        colors={colors}
        onSummons={setSummons}
        pick={pick}
        onPick={setPick}
        dusk={dusk}
        onDusk={toggleDusk}
      />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-primary">
        {nonStandard && (
          <Toggle checked={showGrid} onChange={setShowGrid}>
            Show standard grid
          </Toggle>
        )}
        <Toggle checked={showSpawns} onChange={setShowSpawns}>
          Monster spawns
        </Toggle>
        <Toggle checked={showHitboxes} onChange={setShowHitboxes}>
          Monster hitboxes
        </Toggle>
      </div>

      <Viewer
        map={map}
        g={g}
        gridOn={showGrid}
        hides={hides}
        showSpawns={showSpawns}
        showHitboxes={showHitboxes}
        bodies={bodies}
        safe={safe}
        summons={summons}
        names={names}
        nth={nth}
        colors={colors}
        boxes={boxes}
        standing={standing}
        covered={covered}
        onClick={place}
        drag={drag}
        onHover={setHover}
      />

      <Readout g={g} gridOn={showGrid} hides={hides} hover={hover} summons={summons} names={names} />
      <LootNotes g={g} map={map} summons={summons} names={names} boxes={boxes} covered={covered} plan={plan} spacing={spacing} />
      <Legend gridOn={showGrid} hides={hides} showHitboxes={showHitboxes} summons={summons} colors={colors} boxes={boxes} safe={!!safe} />

      <div className="text-sm text-primary">
        <h3 className="mb-1 font-bold text-primary-bright">Monsters</h3>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {mobCounts.map((m) => (
            <li key={m.id}>
              {m.name}
              {m.lv != null && <span className="text-primary-dim"> Lv {m.lv}</span>}
              <span className="text-primary-dim"> ×{m.n}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Verdict({ map, safe }) {
  let note = null;
  if (map.status === "unknown") note = "This map's larger grid hasn't been worked out, so its zones can't be shown.";
  else if (map.status === "safe" && map.largeSplit != null) note = "Uses a larger grid than usual.";
  else if (map.status === "hides" && !safe) note = "No single spot covers the whole map.";
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 text-primary">
      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${STATUS[map.status].dot}`} />
      <span className="font-bold text-primary-bright">{STATUS[map.status].label}</span>
      {note && <span>{note}</span>}
    </div>
  );
}

/**
 * What looting does to the placed summons. Below the map rather than above it, so placing a summon
 * doesn't push the map down under the cursor.
 */
function LootNotes({ g, map, summons, names, boxes, covered, plan, spacing }) {
  const me = summons.find((s) => s.kind === "you");
  const anyRange = boxes.some(Boolean);
  if (!plan && !anyRange && !spacing.length) return null;
  const cells = (list) => `cell${list.length > 1 ? "s" : ""} ${cellList(list)}`;

  return (
    <div className="rounded-lg border border-primary-dim/40 bg-background-bright p-4 text-primary space-y-1.5 text-sm">
      {plan && !plan.home.length && (
        <p className="font-bold text-primary-bright">No spot keeps every summon active.</p>
      )}
      {plan && plan.home.length > 0 && !plan.pauses.length && <p>All active everywhere.</p>}
      {plan && plan.home.length > 0 && plan.pauses.length > 0 && (
        <>
          <p>
            <span style={{ color: SAFE_SPOT }}>All active</span>: {cells(plan.home)}
          </p>
          {plan.pauses.map((p) => (
            <p key={p.summons.join()}>
              {nameList(p.summons.map((i) => names[i]))} paused: {cells(p.cells)}
            </p>
          ))}
        </>
      )}
      {me && plan && <StandingCheck g={g} summons={summons} names={names} me={me} />}
      {anyRange && (
        <p className="text-primary-dim">
          {covered.size}/{map.spawnPts.length} spawns in range
        </p>
      )}
      {spacing.map((s) => (
        <p key={`${s.i}-${s.j}`} className="text-progress-orange">
          {names[s.i]} and {names[s.j]} are {Math.round(s.dist)} apart (
          {s.kind === "close" ? `min ${KINDS.dawn.minGap}` : `max ${KINDS.dawn.maxGap}`})
        </p>
      ))}
    </div>
  );
}

/** Which summons keep attacking while your character idles where it's placed. */
function StandingCheck({ g, summons, names, me }) {
  const st = statusesAt(g, summons, me.x, me.y);
  const hidden = st.flatMap((v, i) => (v === "hidden" ? [i] : []));
  const depends = st.flatMap((v, i) => (v === "depends" ? [i] : []));
  return (
    <p>
      <strong className="text-primary-bright">At your character: </strong>
      {!hidden.length && !depends.length && "all active"}
      {hidden.length > 0 && (
        <span className="text-progress-red">{nameList(hidden.map((i) => names[i]))} paused. </span>
      )}
      {depends.map((i) => (
        <span key={i} className="text-progress-orange">
          {names[i]} only active coming from {nameList(approachFrom(g, summons[i], me.x, me.y))}.{" "}
        </span>
      ))}
    </p>
  );
}

/**
 * What a click places, like a map planner: the common summons every class has, then the placed
 * summons of the class picked (kept in the URL), then the summons placed so far.
 */
function SummonPicker({ catalog, jobClass, onJobClass, summons, names, colors, onSummons, pick, onPick, dusk, onDusk }) {
  const count = (t) => summons.filter((s) => typeOf(s) === t).length;
  // a tile's name, limit, icon and duration, for a kind or a listed skill
  const info = (t) => {
    if (catalog.skills[t] && t !== DAWN_ID) return catalog.skills[t];
    const dawn = t === "dawn" ? catalog.skills[DAWN_ID] : null;
    return { name: KINDS[t].name, max: KINDS[t].max, icon: dawn?.icon ?? null, time: dawn?.time ?? null };
  };
  const isAttack = (t) => catalog.skills[t] && !catalog.skills[t].summon;
  const common = ["you", "dawn", ...catalog.common.filter((id) => id !== DAWN_ID), "other"];
  const classSkills = catalog.byClass.get(jobClass) ?? [];
  const classSummons = classSkills.filter((t) => !isAttack(t));
  const classAttacks = classSkills.filter(isAttack);
  const picked = info(pick);
  const classNames = useMemo(() => catalog.classes.map((c) => c.name), [catalog]);

  const tile = (t) => {
    const it = info(t);
    const n = count(t);
    const color = KIND_COLOR[t];
    return (
      <button
        key={t}
        type="button"
        title={it.name}
        aria-label={it.name}
        aria-pressed={pick === t}
        onClick={() => onPick(t)}
        disabled={dusk && t === "dawn"}
        className={`relative flex items-center justify-center h-11 min-w-[2.75rem] rounded-md border px-1 disabled:opacity-40 disabled:cursor-not-allowed ${
          pick === t ? "border-secondary bg-background ring-1 ring-secondary" : "border-primary-dim/50 enabled:hover:border-secondary"
        }`}
      >
        {it.icon ? (
          // eslint-disable-next-line @next/next/no-img-element -- 32px game icon
          <img src={it.icon} alt="" className="w-8 h-8" draggable={false} />
        ) : KINDS[t] ? (
          <span className="flex items-center gap-1.5 px-1 text-sm">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
            {KINDS[t].short}
          </span>
        ) : (
          // a skill with no icon in the game data: its initials
          <span className="px-1 text-sm font-bold">{it.name.match(/\b\w/g).slice(0, 2).join("")}</span>
        )}
        {n > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[1.1rem] rounded-full bg-secondary px-1 text-center text-[11px] leading-[1.1rem] text-background">
            {n}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="rounded-lg border border-primary-dim/40 bg-background-bright p-4 text-primary space-y-3">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <div className="flex items-center gap-2">
          <span className="font-bold text-primary-bright">Class</span>
          <ClassPicker classes={classNames} value={jobClass} onChange={onJobClass} />
        </div>
        <label className="flex items-center gap-1.5 cursor-pointer select-none">
          <input type="checkbox" checked={dusk} onChange={(e) => onDusk(e.target.checked)} />
          Sol Janus: Dusk
        </label>
      </div>

      <SkillRow title="Common">{common.map(tile)}</SkillRow>
      {jobClass && classSummons.length > 0 && <SkillRow title={`${jobClass} summons`}>{classSummons.map(tile)}</SkillRow>}
      {jobClass && classAttacks.length > 0 && <SkillRow title={`${jobClass} skills`}>{classAttacks.map(tile)}</SkillRow>}

      <p className="text-sm">
        Click the map to place <strong className="text-primary-bright">{picked.name}</strong>
        <span className="text-primary-dim">
          {" "}
          {isAttack(pick) ? `${count(pick)} placed` : `${count(pick)}/${picked.max}`}
          {picked.time ? ` · ${picked.time}s` : ""}
          {picked.id && !picked.box ? " · no range" : ""}
        </span>
      </p>

      {/* always rendered at the same height, so the map doesn't move under the cursor */}
      <div className="flex flex-wrap items-center gap-2 min-h-[1.75rem]">
        {summons.map((s, i) => (
          <span key={i} className="flex items-center gap-1.5 rounded-full border border-primary-dim/60 pl-2 pr-1 py-0.5 text-sm">
            {s.kind === "skill" && s.def.icon ? (
              // eslint-disable-next-line @next/next/no-img-element -- 32px game icon, shown small
              <img src={s.def.icon} alt="" className="w-4 h-4" style={{ outline: `2px solid ${colors[i].marker}` }} />
            ) : (
              <span className="w-2 h-2 rounded-full" style={{ background: colors[i].marker }} />
            )}
            {names[i]}
            {s.kind === "skill" && s.def.flips && (
              <button
                type="button"
                aria-label={`Face ${names[i]} ${s.flip ? "left" : "right"}`}
                title={`Facing ${s.flip ? "right" : "left"}`}
                aria-pressed={s.flip}
                onClick={() => onSummons(summons.map((x, j) => (j === i ? { ...x, flip: !x.flip } : x)))}
                className={`rounded-full p-0.5 hover:bg-background ${s.flip ? "text-secondary" : ""}`}
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              aria-label={`Remove ${names[i]}`}
              onClick={() => onSummons(summons.filter((_, j) => j !== i))}
              className="rounded-full p-0.5 hover:bg-background"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        ))}
        {summons.length > 0 && (
          <button type="button" className="text-sm text-primary-dim hover:text-primary-bright underline" onClick={() => onSummons([])}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

function SkillRow({ title, children }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-full text-xs font-bold uppercase tracking-wide text-primary-dim">{title}</span>
      {children}
    </div>
  );
}

function Toggle({ checked, onChange, children }) {
  return (
    <label className="flex items-center gap-1.5 cursor-pointer select-none">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {children}
    </label>
  );
}

/**
 * The game's minimap with an SVG overlay in map units: minimap pixel = (map coord + center) /
 * 2^mag, so a viewBox of (-centerX, -centerY, width, height) lines the two up.
 */
function Viewer({ map, g, gridOn, hides, showSpawns, showHitboxes, bodies, safe, summons, names, nth, colors, boxes, standing, covered, onClick, drag, onHover }) {
  const svgRef = useRef(null);
  const dragging = useRef(null); // { i, moved }
  const justDragged = useRef(false);
  const [cx, cy, , w, h] = map.miniMap;
  const [fl, ft, fr, fb] = map.fh;
  const unit = w / 1000; // marker sizes scale with the map so they read the same on any map
  const anyRange = boxes.some(Boolean);
  const clamp = (p) => ({ x: Math.min(Math.max(p.x, fl), fr), y: Math.min(Math.max(p.y, ft - 200), fb) });

  const toMap = (e) => {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!ctm) return null;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  };

  const zoneRects = useMemo(
    () => (gridOn && hides && summons.some(isPlaced) ? summonZones(g, summons) : []),
    [g, gridOn, hides, summons],
  );
  const safeBox = gridOn && hides && !summons.some(isPlaced) && safe ? cellBox(g, safe.cols, safe.rows) : null;

  const cellLabels = [];
  if (gridOn) {
    for (let c = 0; c < g.x.n; c++)
      for (let r = 0; r < g.y.n; r++)
        cellLabels.push({ c, r, x: g.x.start + c * g.x.size, y: g.y.start + r * g.y.size });
  }

  return (
    <div
      className="relative w-full mx-auto overflow-hidden rounded-lg border border-primary-dim/40 bg-background-dim"
      // tall maps would fill several screens at full width, so cap the height and keep the ratio
      style={{ aspectRatio: `${w} / ${h}`, maxWidth: `calc(70vh * ${w / h})` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static minimap, sized by the overlay */}
      <img
        src={`/fieldsplit/minimap/${map.id}.png`}
        alt={`${map.name} minimap`}
        className="absolute inset-0 w-full h-full select-none"
        draggable={false}
      />
      <svg
        ref={svgRef}
        viewBox={`${-cx} ${-cy} ${w} ${h}`}
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full cursor-crosshair"
        onPointerMove={(e) => {
          const p = toMap(e);
          onHover(p);
          const d = dragging.current;
          if (d && p) {
            d.moved = true;
            drag.move(d.i, clamp(p));
          }
        }}
        onPointerUp={() => {
          const d = dragging.current;
          if (!d) return;
          dragging.current = null;
          justDragged.current = d.moved;
          drag.end();
        }}
        onPointerLeave={() => onHover(null)}
        onClick={(e) => {
          // the click that ends a drag (or lands on a marker) doesn't place anything
          if (justDragged.current || e.target.closest("[data-marker]")) {
            justDragged.current = false;
            return;
          }
          const p = toMap(e);
          // summons go where you stand, or a little above when cast mid-jump
          if (p) onClick(clamp(p));
        }}
      >
        {zoneRects.map((z, i) => (
          <rect
            key={i}
            x={z.x0}
            y={z.y0}
            width={z.x1 - z.x0}
            height={z.y1 - z.y0}
            fill={ZONE_FILL[z.hidden.length ? "hidden" : z.depends.length ? "depends" : "visible"]}
          />
        ))}

        {safeBox && (
          <rect
            x={safeBox.x0}
            y={safeBox.y0}
            width={safeBox.x1 - safeBox.x0}
            height={safeBox.y1 - safeBox.y0}
            fill="hsla(126, 60%, 50%, 0.18)"
            stroke={SAFE_SPOT}
            strokeWidth={2}
            strokeDasharray="6 4"
            vectorEffect="non-scaling-stroke"
          />
        )}

        {gridOn &&
          g.x.bounds.map((b) => (
            <g key={`x${b}`}>
              <Line x1={b - g.x.before} y1={-cy} x2={b - g.x.before} y2={h - cy} color={LINE_TRANSITION} />
              <Line x1={b + g.x.after} y1={-cy} x2={b + g.x.after} y2={h - cy} color={LINE_TRANSITION} />
              <Line x1={b} y1={-cy} x2={b} y2={h - cy} color={LINE_BOUNDARY} />
            </g>
          ))}
        {gridOn &&
          g.y.bounds.map((b) => (
            <g key={`y${b}`}>
              <Line x1={-cx} y1={b - g.y.before} x2={w - cx} y2={b - g.y.before} color={LINE_TRANSITION} />
              <Line x1={-cx} y1={b + g.y.after} x2={w - cx} y2={b + g.y.after} color={LINE_TRANSITION} />
              <Line x1={-cx} y1={b} x2={w - cx} y2={b} color={LINE_BOUNDARY} />
            </g>
          ))}

        {cellLabels.map((l) => (
          <Label key={`${l.c},${l.r}`} x={Math.max(l.x, -cx) + 8 * unit} y={Math.max(l.y, -cy) + 22 * unit} size={18 * unit}>
            {l.c},{l.r}
          </Label>
        ))}

        {/* attack ranges under the spawn dots, so you can see which spawns they reach */}
        {summons.map((s, i) => {
          const box = boxes[i];
          if (!box) return null;
          // a summon paused where your character idles does nothing, so its range fades
          const paused = standing?.[i] === "hidden";
          return (
            <rect
              key={`range${i}`}
              x={s.x + box.l}
              y={s.y + box.t}
              width={box.r - box.l}
              height={box.b - box.t}
              fill={tint(colors[i].range, paused ? 0.04 : 0.12)}
              stroke={colors[i].range}
              strokeOpacity={paused ? 0.35 : 1}
              strokeWidth={1.5}
              strokeDasharray="5 4"
              vectorEffect="non-scaling-stroke"
              className="pointer-events-none"
            />
          );
        })}

        {/* what a range has to overlap to hit the monster; the dot is only where its feet are */}
        {showHitboxes &&
          map.spawnPts.map(([x, y, m], i) => {
            const body = bodies[m];
            const out = anyRange && !covered.has(i);
            return (
              <rect
                key={`hitbox${i}`}
                x={x + body.l}
                y={y + body.t}
                width={body.r - body.l}
                height={body.b - body.t}
                fill={out ? "none" : tint(SPAWN, 0.18)}
                stroke={out ? "white" : SPAWN}
                strokeOpacity={out ? 0.6 : 1}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
                className="pointer-events-none"
              />
            );
          })}

        {showSpawns &&
          map.spawnPts.map(([x, y], i) => {
            const mine = anyRange && !covered.has(i);
            return (
              <circle
                key={i}
                cx={x}
                cy={y - 6 * unit}
                r={5 * unit}
                fill={mine ? "white" : SPAWN}
                stroke={mine ? SPAWN : "black"}
                strokeWidth={mine ? 2 : 1}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}

        {summons.map((s, i) => {
          // where the marker's middle sits above the summon's position
          const mid = (s.kind === "you" ? 18 : s.kind === "skill" ? 17 : 14) * unit;
          // a skill is told apart by its icon; only a number when there's more than one of it
          const label = s.kind !== "skill" ? names[i] : nth[i];
          return (
            <g
              key={`summon${i}`}
              data-marker
              className="cursor-grab"
              style={{ touchAction: "none" }}
              onPointerDown={(e) => {
                e.preventDefault();
                svgRef.current?.setPointerCapture(e.pointerId);
                dragging.current = { i, moved: false };
              }}
            >
              <title>{s.kind === "skill" ? names[i] : nameOf(s)}</title>
              {s.kind === "you" ? (
                <rect
                  x={s.x - 10 * unit}
                  y={s.y - 36 * unit}
                  width={20 * unit}
                  height={36 * unit}
                  rx={6 * unit}
                  fill={colors[i].marker}
                  stroke="black"
                  strokeWidth={2}
                  vectorEffect="non-scaling-stroke"
                />
              ) : s.kind === "skill" ? (
                <>
                  <rect
                    x={s.x - 15 * unit}
                    y={s.y - mid - 15 * unit}
                    width={30 * unit}
                    height={30 * unit}
                    rx={4 * unit}
                    fill="black"
                    fillOpacity={0.6}
                    stroke={colors[i].marker}
                    strokeWidth={2.5}
                    // dashed when it can't be paused: an attack (where you cast it) or a summon that
                    // follows you
                    strokeDasharray={isPlaced(s) ? undefined : "4 3"}
                    vectorEffect="non-scaling-stroke"
                  />
                  {s.def.icon && (
                    <image
                      href={s.def.icon}
                      x={s.x - 13 * unit}
                      y={s.y - mid - 13 * unit}
                      width={26 * unit}
                      height={26 * unit}
                      transform={s.flip ? `translate(${2 * s.x} 0) scale(-1 1)` : undefined}
                    />
                  )}
                </>
              ) : (
                <circle cx={s.x} cy={s.y - mid} r={11 * unit} fill={colors[i].marker} stroke="black" strokeWidth={2} vectorEffect="non-scaling-stroke" />
              )}
              {standing?.[i] && (
                <circle
                  cx={s.x}
                  cy={s.y - mid}
                  r={(s.kind === "skill" ? 23 : 17) * unit}
                  fill="none"
                  stroke={STANDING[standing[i]]}
                  strokeWidth={4}
                  vectorEffect="non-scaling-stroke"
                />
              )}
              {/* a bigger invisible target, so markers are easy to grab on a phone */}
              <circle cx={s.x} cy={s.y - mid} r={28 * unit} fill="transparent" />
              {label && (
                <Label x={s.x} y={s.y - mid - (s.kind === "you" ? 26 : s.kind === "skill" ? 22 : 18) * unit} size={17 * unit} anchor="middle">
                  {label}
                </Label>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Label({ x, y, size, anchor, children }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor={anchor}
      fill="white"
      stroke="black"
      strokeWidth={size / 6}
      paintOrder="stroke"
      className="pointer-events-none select-none"
    >
      {children}
    </text>
  );
}

function Line({ color, ...p }) {
  return <line {...p} stroke={color} strokeWidth={2} vectorEffect="non-scaling-stroke" />;
}

function Readout({ g, gridOn, hides, hover, summons, names }) {
  let text = summons.length ? "" : "Click the map to place.";
  if (hover && gridOn) {
    const cell = `${cellIndex(hover.x, g.x)},${cellIndex(hover.y, g.y)}`;
    if (summons.some(isPlaced) && hides) {
      const st = statusesAt(g, summons, hover.x, hover.y);
      text = `Cell ${cell}: ${st
        .flatMap((s, i) => (s ? [`${names[i]} ${STATUS_TEXT[s]}`] : []))
        .join(" · ")}`;
    } else {
      text = `Cell ${cell}`;
    }
  }
  return <p className="min-h-[1.5rem] text-sm text-primary">{text}</p>;
}

function Legend({ gridOn, hides, showHitboxes, summons, colors, boxes, safe }) {
  const items = [];
  if (gridOn) {
    items.push(
      { swatch: <LineSwatch color={LINE_BOUNDARY} />, label: "Cell boundary" },
      { swatch: <LineSwatch color={LINE_TRANSITION} />, label: "Transition line" },
    );
  }
  const ranges = new Map();
  summons.forEach((s, i) => {
    if (!boxes[i]) return;
    const label =
      s.kind === "you" ? "Dusk range" : s.kind === "dawn" ? "Dawn range" : `${nameOf(s)} ${s.def?.summon === false ? "hitbox" : "range"}`;
    ranges.set(s.kind === "you" ? "dusk" : typeOf(s), { color: colors[i].range, label });
  });
  for (const r of ranges.values()) {
    items.push({ swatch: <Box fill={tint(r.color, 0.12)} border={r.color} />, label: r.label });
  }
  if (ranges.size) {
    items.push(
      { swatch: <Dot color={SPAWN} />, label: "Spawn in range" },
      { swatch: <Dot color="white" border={SPAWN} />, label: "Spawn out of range" },
    );
  } else {
    items.push({ swatch: <Dot color={SPAWN} />, label: "Monster spawn" });
  }
  if (showHitboxes) {
    items.push({
      swatch: <span className="inline-block w-3 h-4" style={{ background: tint(SPAWN, 0.18), border: `1px solid ${SPAWN}` }} />,
      label: "Monster hitbox",
    });
  }
  if (gridOn && hides && summons.some(isPlaced)) {
    items.push(
      { swatch: <Box fill={ZONE_FILL.visible} />, label: "All active" },
      { swatch: <Box fill={ZONE_FILL.depends} />, label: "Depends on direction" },
      { swatch: <Box fill={ZONE_FILL.hidden} />, label: "A summon is paused" },
    );
  } else if (gridOn && hides && safe) {
    items.push({ swatch: <Box fill="hsla(126, 60%, 50%, 0.3)" border={SAFE_SPOT} />, label: "Covers the whole map" });
  }
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-primary">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-1.5">
          {it.swatch}
          {it.label}
        </li>
      ))}
    </ul>
  );
}

const LineSwatch = ({ color }) => <span className="inline-block w-4 h-0.5" style={{ background: color }} />;
const Dot = ({ color, border }) => (
  <span
    className="inline-block w-2.5 h-2.5 rounded-full"
    style={{ background: color, border: border ? `2px solid ${border}` : undefined }}
  />
);
const Box = ({ fill, border }) => (
  <span
    className="inline-block w-4 h-3 rounded-sm"
    style={{ background: fill, border: border ? `1px dashed ${border}` : undefined }}
  />
);
