"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Loader2, Play, RotateCcw, UserCheck, Mail, FileText, UserPlus } from "lucide-react";

type Step = { title: string; detail: string; human?: boolean };
type Flow = { id: string; label: string; icon: typeof Mail; trigger: string; steps: Step[] };

const flows: Flow[] = [
  {
    id: "enquiry",
    label: "New enquiry",
    icon: Mail,
    trigger: "A message arrives: “Can you help us automate our bookings?”",
    steps: [
      { title: "Capture", detail: "The message and contact details are saved to one list." },
      { title: "Understand", detail: "An AI model reads it and works out what is being asked and how urgent it is." },
      { title: "Draft a reply", detail: "A reply is written using only facts about your business." },
      { title: "You approve", detail: "You read the draft, edit it if you like, and press send.", human: true },
      { title: "Follow up", detail: "A reminder is scheduled in case there is no answer." },
    ],
  },
  {
    id: "invoice",
    label: "Invoice received",
    icon: FileText,
    trigger: "A supplier emails an invoice as a PDF.",
    steps: [
      { title: "Collect", detail: "The attachment is picked up from the inbox." },
      { title: "Read", detail: "Supplier, amount, date and reference are extracted." },
      { title: "Check", detail: "Duplicates and missing details are flagged." },
      { title: "You approve", detail: "Anything unusual waits for a person to decide.", human: true },
      { title: "Record", detail: "The entry is added to your sheet and the file is stored." },
    ],
  },
  {
    id: "onboarding",
    label: "Client onboarding",
    icon: UserPlus,
    trigger: "A new client submits your sign-up form.",
    steps: [
      { title: "Register", detail: "Their record is created from the form." },
      { title: "Prepare", detail: "Documents are generated from your templates." },
      { title: "Welcome", detail: "A welcome email goes out with the next steps." },
      { title: "Schedule", detail: "A link to book the first meeting is shared." },
      { title: "Notify the team", detail: "The right person is told, with everything attached." },
    ],
  },
];

/** A walk-through of how a workflow runs. It is an illustration: nothing is sent anywhere. */
export default function RunDemo() {
  const [flowId, setFlowId] = useState(flows[0].id);
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const flow = flows.find((f) => f.id === flowId)!;
  const finished = done === flow.steps.length;

  // Play once on its own the first time it scrolls into view.
  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setRunning(true);
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running || finished) return;
    const t = window.setTimeout(() => setDone((d) => d + 1), 1100);
    return () => window.clearTimeout(t);
  }, [running, done, finished]);

  const start = (id = flowId) => {
    setFlowId(id);
    setDone(0);
    setRunning(true);
  };

  return (
    <div ref={box} className="demo card">
      <div className="demo-side">
        <p className="mono-label mb-3">Pick a task</p>
        <div className="flex flex-col gap-2" role="group" aria-label="Choose a workflow">
          {flows.map((f) => {
            const Icon = f.icon;
            return (
              <button key={f.id} type="button" className="demo-pick" aria-pressed={f.id === flowId} onClick={() => start(f.id)}>
                <Icon className="w-[18px] h-[18px]" aria-hidden /> {f.label}
              </button>
            );
          })}
        </div>
        <button type="button" className="btn-primary mt-5 w-full" onClick={() => start()}>
          {finished ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {finished ? "Run it again" : "Run workflow"}
        </button>
        <p className="text-xs mt-3" style={{ color: "var(--text-subtle)" }}>
          An illustration of how a workflow runs. No data is sent anywhere.
        </p>
      </div>

      <div className="demo-main">
        <p className="demo-trigger"><strong>Trigger:</strong> {flow.trigger}</p>
        <ol className="demo-steps">
          {flow.steps.map((s, i) => {
            const state = i < done ? "done" : running && i === done ? "now" : "wait";
            return (
              <li key={`${flow.id}-${s.title}`} data-state={state} data-human={s.human || undefined}>
                <span className="demo-dot" aria-hidden>
                  {state === "done" ? <Check className="w-4 h-4" /> : state === "now" ? <Loader2 className="w-4 h-4 animate-spin" /> : i + 1}
                </span>
                <span>
                  <span className="demo-title">
                    {s.title}
                    {s.human && <em><UserCheck className="w-3.5 h-3.5" aria-hidden /> person decides</em>}
                  </span>
                  <span className="demo-detail">{s.detail}</span>
                </span>
              </li>
            );
          })}
        </ol>
        <p className="sr-only" aria-live="polite">{finished ? `${flow.label} workflow finished.` : ""}</p>
      </div>
    </div>
  );
}
