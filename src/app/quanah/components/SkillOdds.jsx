import { SKILL_RANKS, SKILL_RANK_ODDS } from "@/data/quanahMissions";

// out of 100,000 -> "67.49%", "0.007%"; 0 -> a dash
const pct = (n) => (n ? `${Number((n / 1000).toFixed(3))}%` : "–");

// Dimensional Skill rank odds per Dimensional grade. `current` highlights one grade's row.
// No hooks, so it renders in both the server-side info page and the client calculator.
export default function SkillOdds({ current }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-primary/15">
      <table className="w-full text-sm">
        <thead className="bg-background-bright/40">
          <tr>
            <th className="px-3 first:pl-5 py-2 text-left font-semibold text-primary-bright whitespace-nowrap">
              Dimensional grade
            </th>
            {SKILL_RANKS.map((r, i) => (
              <th
                key={r}
                className="px-3 py-2 text-right font-semibold text-primary-bright whitespace-nowrap"
              >
                {r}
                <span className="block text-[11px] font-normal text-primary-dim">
                  Grade {i + 1} skills
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-primary/10">
          {SKILL_RANK_ODDS.map((row, g) => {
            const on = current === g + 1;
            return (
              <tr
                key={g}
                className={on ? "bg-secondary/15 text-primary-bright" : ""}
              >
                <td className="px-3 first:pl-5 py-2 whitespace-nowrap">
                  Grade {g + 1}
                  {on && (
                    <span className="ml-2 text-xs text-primary-dim">(you)</span>
                  )}
                </td>
                {row.map((n, i) => (
                  <td
                    key={i}
                    className={`px-3 py-2 text-right tabular-nums ${
                      n ? "" : "text-primary-dim"
                    }`}
                  >
                    {pct(n)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
