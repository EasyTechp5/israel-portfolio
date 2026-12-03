"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Users, Zap, TrendingUp, CheckCircle2 } from "lucide-react";

const services = [
  {
    id: "systems", icon: Bot, title: "AI & automation systems",
    desc: "Custom workflows and AI agents that handle the repeated work around the clock, with a person in the loop where a decision matters.",
    points: ["Workflow automation", "AI agents and LLM applications", "RAG over your own documents", "System integrations"],
    tools: ["n8n", "Make.com", "Claude", "OpenAI", "Python", "Supabase"],
    fit: "Your team copies the same information between tools every week.",
  },
  {
    id: "training", icon: Users, title: "AI training & consulting",
    desc: "Corporate programmes that help your team use AI tools confidently, safely and on real work.",
    points: ["Team workshops", "Hands-on labs", "Adoption roadmaps", "Responsible use guidance"],
    tools: ["Claude", "ChatGPT", "Gemini", "n8n"],
    fit: "Your people have access to AI tools but are not sure how to use them well.",
  },
  {
    id: "coaching", icon: Zap, title: "Personal AI coaching",
    desc: "One-to-one sessions shaped around your role, whether you lead a team or run the whole business.",
    points: ["1-on-1 sessions", "Role-specific practice", "Practical outcomes"],
    tools: ["Claude", "ChatGPT", "Google Apps Script"],
    fit: "You want to build your own skill, not only hand the work to someone else.",
  },
  {
    id: "delivery", icon: TrendingUp, title: "End-to-end delivery",
    desc: "From scoping and design through to deployment, documentation and handover of a complete product.",
    points: ["Discovery and scoping", "Build and test", "Deploy and hand over"],
    tools: ["Next.js", "TypeScript", "PostgreSQL", "Vercel"],
    fit: "You have an idea for a platform and need one person to take it to live.",
  },
];

/** Pick a service on the left, read it on the right. Arrow keys move between them. */
export default function ServiceExplorer() {
  const [index, setIndex] = useState(0);
  const s = services[index];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + services.length) % services.length;
    setIndex(next);
    document.getElementById(`svc-tab-${services[next].id}`)?.focus();
  };

  return (
    <div className="svc">
      <div className="svc-tabs" role="tablist" aria-label="Services" onKeyDown={onKey}>
        {services.map((item, i) => {
          const Icon = item.icon;
          const on = i === index;
          return (
            <button key={item.id} id={`svc-tab-${item.id}`} type="button" role="tab" aria-selected={on} aria-controls="svc-panel" tabIndex={on ? 0 : -1} onClick={() => setIndex(i)}>
              <Icon className="w-5 h-5 flex-shrink-0" aria-hidden />
              <span>{item.title}</span>
              <ArrowRight className="svc-go w-4 h-4" aria-hidden />
            </button>
          );
        })}
      </div>

      <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${s.id}`} className="card svc-panel">
        <div key={s.id} className="swap-in">
          <h3 className="mb-3" style={{ fontSize: "clamp(1.5rem,2.6vw,2rem)" }}>{s.title}</h3>
          <p className="mb-6 leading-relaxed" style={{ color: "var(--text-muted)" }}>{s.desc}</p>
          <ul className="grid sm:grid-cols-2 gap-2.5 mb-6">
            {s.points.map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-sm" style={{ color: "var(--text-body)" }}>
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "var(--primary-text)" }} aria-hidden /> {p}
              </li>
            ))}
          </ul>
          <p className="svc-fit"><strong>A good fit when:</strong> {s.fit}</p>
          <ul className="flex flex-wrap gap-2 my-6" aria-label="Typical tools">
            {s.tools.map((t) => <li key={t} className="svc-tool">{t}</li>)}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Link href="/services" className="btn-primary">Full details <ArrowRight className="w-4 h-4" /></Link>
            <Link href="/service-packages" className="btn-secondary">Pricing &amp; packages</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
