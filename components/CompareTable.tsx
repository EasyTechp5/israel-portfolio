"use client";

import { useState } from "react";
import { Check, Minus } from "lucide-react";

type Props = { tiers: string[]; rows: { label: string; values: (boolean | string)[] }[]; start?: number };

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === "string") return <span className="text-sm font-medium" style={{ color: "var(--text-body)" }}>{value}</span>;
  return value
    ? <Check className="w-[18px] h-[18px] mx-auto" style={{ color: "var(--success)" }} aria-label="Included" />
    : <Minus className="w-[18px] h-[18px] mx-auto" style={{ color: "var(--text-subtle)", opacity: 0.5 }} aria-label="Not included" />;
}

/** Pick a tier to light up its column. On a phone only that column is shown. */
export default function CompareTable({ tiers, rows, start = 1 }: Props) {
  const [picked, setPicked] = useState(start);
  const col = (i: number) => (i === picked ? "cmp-col is-picked" : "cmp-col");

  return (
    <>
      <div className="exp-pills mb-4" role="group" aria-label="Highlight a tier">
        {tiers.map((t, i) => (
          <button key={t} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{t}</button>
        ))}
      </div>
      <div className="card overflow-hidden">
        <table className="cmp">
          <thead>
            <tr>
              <th><span className="sr-only">Feature</span></th>
              {tiers.map((t, i) => <th key={t} className={col(i)}>{t}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <td>{r.label}</td>
                {r.values.map((v, i) => <td key={i} className={col(i)}><Cell value={v} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
