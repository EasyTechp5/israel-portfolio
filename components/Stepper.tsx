"use client";

import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type Step = { title: string; desc: string; icon?: ReactNode; facts?: { label: string; text: string }[] };

/** Stages the reader can step through, with a progress line. */
export default function Stepper({ steps }: { steps: Step[] }) {
  const [at, setAt] = useState(0);
  const last = steps.length - 1;
  const vars = { "--progress": at / last, "--n": steps.length } as React.CSSProperties;

  return (
    <div>
      <ol className="steps" style={vars}>
        {steps.map((s, i) => (
          <li key={s.title}>
            <button type="button" onClick={() => setAt(i)} aria-current={i === at ? "step" : undefined} data-passed={i <= at || undefined}>
              <span className="steps-dot">{s.icon ?? i + 1}</span>
              <span className="steps-name">{s.title}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="card p-7 sm:p-9 mt-6" aria-live="polite">
        {steps.map((s, i) => (
          <div key={s.title} hidden={i !== at} className={`swap-in ${s.facts ? "grid lg:grid-cols-[1.2fr_1fr] gap-8" : ""}`}>
            <div>
              <span className="mono-label" style={{ color: "var(--primary-text)" }}>Stage {i + 1} of {steps.length}</span>
              <h3 className="my-2" style={{ fontSize: "clamp(1.5rem,2.6vw,2rem)" }}>{s.title}</h3>
              <p className="leading-relaxed max-w-2xl" style={{ color: "var(--text-muted)" }}>{s.desc}</p>
            </div>
            {s.facts && (
              <dl className="steps-facts">
                {s.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>)}
              </dl>
            )}
          </div>
        ))}
        <div className="flex justify-between gap-3 mt-7">
          <button type="button" className="btn-ghost" onClick={() => setAt(at - 1)} disabled={at === 0} style={{ opacity: at === 0 ? 0.35 : 1 }}>
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <button type="button" className="btn-secondary" onClick={() => setAt(at === last ? 0 : at + 1)}>
            {at === last ? "Start again" : "Next stage"} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
