"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export type ExplorerItem = { label: string; note?: string; icon?: ReactNode; panel: ReactNode };

/**
 * Tabs with one panel on show. Every panel stays in the page (hidden), so search
 * engines can read them all. Arrow keys move between tabs.
 */
export default function Explorer({ items, label, layout = "side", start = 0 }: { items: ExplorerItem[]; label: string; layout?: "side" | "top"; start?: number }) {
  const [index, setIndex] = useState(start);
  const id = useId();

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + items.length) % items.length;
    setIndex(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className={layout === "side" ? "svc" : "exp-top"}>
      <div className={layout === "side" ? "svc-tabs" : "exp-pills"} role="tablist" aria-label={label} onKeyDown={onKey}>
        {items.map((item, i) => (
          <button key={item.label} id={`${id}-tab-${i}`} type="button" role="tab" aria-selected={i === index} aria-controls={`${id}-panel-${i}`} tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}>
            {item.icon}
            <span>
              {item.note && <small>{item.note}</small>}
              {item.label}
            </span>
            {layout === "side" && <ArrowRight className="svc-go w-4 h-4" aria-hidden />}
          </button>
        ))}
      </div>
      <div className="min-w-0">
        {items.map((item, i) => (
          <div key={item.label} id={`${id}-panel-${i}`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} hidden={i !== index} className="card svc-panel swap-in h-full">
            {item.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
