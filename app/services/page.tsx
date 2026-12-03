import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MessageCircle, ArrowRight, Bot, Users, Zap, TrendingUp, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import HandCostCalc from "@/components/HandCostCalc";
import SectionNav from "@/components/SectionNav";
import Explorer from "@/components/Explorer";
import Stepper from "@/components/Stepper";

export const metadata: Metadata = {
  title: "Services | Israel Afolabi",
  description: "AI automation solutions, corporate training, personal coaching, and end-to-end project consulting by Israel Afolabi.",
};

const CAL = "https://calendar.app.google/8Pfj98atpuSk14RH9";
const WA = "https://wa.me/2348139464398?text=Hi%20Israel%2C%20I%20will%20love%20to%20have%20conversations%20with%20you";

const services = [
  {
    icon: Bot,
    title: "AI & Automation Solutions",
    tagline: "Let your business run itself",
    desc: "I design and deploy end-to-end automation systems tailored to your business — from lead generation bots to full data processing pipelines.",
    features: [
      "Custom n8n & Make.com workflow builds",
      "AI chatbots for lead qualification & support",
      "Data extraction & processing automation",
      "WhatsApp & Slack notification systems",
      "CRM & database integrations",
      "24/7 automated reporting",
    ],
    cta: "Build my automation",
  },
  {
    icon: Users,
    title: "AI Training & Consulting",
    tagline: "Upskill your entire team",
    desc: "Corporate training programmes that equip your team with practical AI skills — no fluff, just tools and workflows they can use from day one.",
    features: [
      "Team AI literacy workshops",
      "Hands-on tool training (n8n, Make.com, Claude)",
      "Department-specific automation strategies",
      "Train-the-trainer programmes",
      "Ongoing advisory retainers",
      "Custom learning paths",
    ],
    cta: "Book a training session",
  },
  {
    icon: Zap,
    title: "Personal AI Coaching",
    tagline: "Your personal AI acceleration",
    desc: "One-to-one coaching tailored to your role, goals and current skill level — whether you are a professional, freelancer or entrepreneur.",
    features: [
      "Personalised AI tool recommendations",
      "Weekly 1-on-1 sessions",
      "Career AI integration roadmap",
      "Build your first automation live",
      "Access to a private resource library",
      "WhatsApp support between sessions",
    ],
    cta: "Start coaching",
  },
  {
    icon: TrendingUp,
    title: "AI Projects & Consulting",
    tagline: "From idea to deployed system",
    desc: "End-to-end project delivery — I scope, design, build, test and hand over a fully working system your team can maintain.",
    features: [
      "Project scoping & requirements analysis",
      "Architecture design & tool selection",
      "Full system build & testing",
      "Team handover & documentation",
      "Post-launch support period",
      "Scalability planning",
    ],
    cta: "Discuss my project",
  },
];

const process = [
  { step: "01", title: "Discovery call", desc: "We talk for 20 minutes — free. I listen, ask questions, and tell you honestly what automation can and cannot do for your situation." },
  { step: "02", title: "Proposal & scope", desc: "I put together a clear proposal: what I will build, how long it takes and what it costs. No surprises." },
  { step: "03", title: "Build & test", desc: "I build the system, run it through real scenarios, and make sure it works exactly as expected before handing it over." },
  { step: "04", title: "Handover & support", desc: "You get the live system, documentation and a support window so your team can hit the ground running." },
];

const NAV = [
  { id: "offer", label: "Services" },
  { id: "cost", label: "Your numbers" },
  { id: "process", label: "How we work" },
];

export default function ServicesPage() {
  return (
    <>
      {/* ══════════════ HERO ══════════════ */}
      <section className="relative overflow-hidden" style={{ paddingTop: "9rem", paddingBottom: "4rem" }}>
        <div className="absolute inset-0 grid-bg pointer-events-none" aria-hidden />
        <div className="glow" style={{ top: "-6rem", left: "10%", width: "30rem", height: "24rem", background: "var(--primary)" }} aria-hidden />

        <div className="container-wide relative text-center">
          <div className="hero-in">
            <span className="eyebrow justify-center">Services</span>
            <h1 className="mb-6 mx-auto max-w-4xl">
              Everything you need to <em className="mark">operate intelligently</em>
            </h1>
            <p className="section-lead mx-auto mb-9 text-center">
              Whether you need a system built, a team trained, or a second opinion on your
              AI strategy — here is exactly how I can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={CAL} target="_blank" rel="noopener noreferrer" className="btn-primary btn-lg">
                <Calendar className="w-[18px] h-[18px]" /> Book a free call <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/service-packages" className="btn-secondary btn-lg">
                See pricing &amp; packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SectionNav items={NAV} />

      {/* ══════════════ SERVICES ══════════════ */}
      <section id="offer" data-anchor className="section-padding">
        <div className="container-wide">
          <Explorer
            label="Services"
            items={services.map((s) => {
              const Icon = s.icon;
              return {
                label: s.title,
                icon: <Icon className="w-5 h-5 flex-shrink-0" aria-hidden />,
                panel: (
                  <>
                    <h2 className="mb-1" style={{ fontSize: "clamp(1.5rem,2.6vw,2rem)" }}>{s.title}</h2>
                    <p className="text-sm font-medium mb-4" style={{ color: "var(--primary-text)" }}>{s.tagline}</p>
                    <p className="leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>{s.desc}</p>
                    <ul className="grid sm:grid-cols-2 gap-2.5 mb-7">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--text-body)" }}>
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--primary-text)" }} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a href={`https://wa.me/2348139464398?text=${encodeURIComponent(`Hi Israel, I am interested in: ${s.title}`)}`} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      {s.cta} <ArrowRight className="w-4 h-4" />
                    </a>
                  </>
                ),
              };
            })}
          />
        </div>
      </section>

      <section id="cost" data-anchor style={{ paddingBottom: "4rem" }}>
        <div className="container-wide"><Reveal><HandCostCalc /></Reveal></div>
      </section>

      {/* ══════════════ PROCESS ══════════════ */}
      <section id="process" data-anchor className="section-padding section-alt" style={{ borderBlock: "1px solid var(--border)" }}>
        <div className="container-wide">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <span className="eyebrow">The process</span>
              <h2 className="mb-4">How we work together</h2>
              <p className="section-lead">
                Four stages, clearly defined. You always know where the project stands.
              </p>
            </div>
          </Reveal>

          <Stepper steps={process.map((p) => ({ title: p.title, desc: p.desc }))} />
        </div>
      </section>

      {/* ══════════════ CTA ══════════════ */}
      <section className="section-padding">
        <div className="container-wide">
          <Reveal>
            <div
              className="rounded-3xl px-8 py-14 sm:px-14 sm:py-16 text-center"
              style={{ background: "linear-gradient(135deg, var(--primary-fill) 0%, #003a96 100%)", boxShadow: "var(--shadow-xl)" }}
            >
              <h2 className="mb-4" style={{ color: "#fff" }}>Not sure which service fits?</h2>
              <p className="text-lg mb-9 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.82)" }}>
                Tell me about your business on a free call and I will point you to the right
                option — even if that turns out to be no service at all.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={CAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lg inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: "#fff", color: "var(--primary-text)", boxShadow: "var(--shadow-lg)" }}
                >
                  <Calendar className="w-[18px] h-[18px]" /> Book free call <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lg inline-flex items-center justify-center gap-2 rounded-xl font-semibold"
                  style={{ backgroundColor: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)" }}
                >
                  <MessageCircle className="w-[18px] h-[18px]" /> WhatsApp Israel
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
