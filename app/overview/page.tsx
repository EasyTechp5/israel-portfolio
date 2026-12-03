import Link from "next/link";
import Image from "next/image";
import {
  Calendar, MessageCircle, ArrowRight, Bot, Zap, Users, TrendingUp,
  CheckCircle2, Search, PenTool, Rocket, LifeBuoy, Quote,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import IntroVideoSection from "@/components/IntroVideo";
import CountUp from "@/components/CountUp";
import FeaturedWork from "@/components/FeaturedWork";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Overview | Israel Afolabi: AI Automation Engineer",
  description:
    "The plain-page version of the home page: what I do, how I work, worked examples and answers to common questions about AI automation.",
};

const CAL = "https://calendar.app.google/8Pfj98atpuSk14RH9";
const WA = "https://wa.me/2348139464398?text=Hi%20Israel%2C%20I%20will%20love%20to%20have%20conversations%20with%20you";

const stats = [
  { value: "1,500+", label: "Professionals trained" },
  { value: "10+", label: "Organizations served" },
  { value: "3+", label: "Years automating" },
  { value: "Worldwide", label: "Clients served remotely" },
];

const services = [
  {
    icon: Bot,
    title: "AI & Automation Systems",
    desc: "Custom workflows built with n8n, Make.com and AI agents that run 24/7 without human intervention.",
    points: ["Workflow automation", "AI agents", "System integrations"],
  },
  {
    icon: Users,
    title: "AI Training & Consulting",
    desc: "Corporate programmes that upskill your team to use AI tools confidently and effectively.",
    points: ["Team workshops", "Hands-on labs", "Adoption roadmaps"],
  },
  {
    icon: Zap,
    title: "Personal AI Coaching",
    desc: "One-to-one sessions tailored to your role — whether you lead a team or run the whole business.",
    points: ["1-on-1 sessions", "Role-specific", "Practical outcomes"],
  },
  {
    icon: TrendingUp,
    title: "End-to-End Delivery",
    desc: "From scoping and design through to deployment, documentation and handover.",
    points: ["Discovery & scoping", "Build & test", "Deploy & handover"],
  },
];

const process = [
  { icon: Search, step: "01", title: "Discover", desc: "We map your current workflow and find exactly where time and money leak out of the business." },
  { icon: PenTool, step: "02", title: "Design", desc: "I architect the automation — the tools, the logic, the fail-safes — and show you the plan before a line is built." },
  { icon: Rocket, step: "03", title: "Deploy", desc: "The system goes live, gets tested against real data, and your team is trained to run it." },
  { icon: LifeBuoy, step: "04", title: "Support", desc: "Post-launch monitoring and refinements, so the system keeps performing as your business grows." },
];

const testimonials = [
  {
    text: "Israel built an automation that processes all our client onboarding. What used to take three hours now takes zero human time.",
    name: "Business Owner",
    role: "Lagos, Nigeria",
  },
  {
    text: "The training was eye-opening. I went from zero to building my own AI workflows in two weeks.",
    name: "HR Manager",
    role: "Corporate Professional",
  },
  {
    text: "Our lead generation bot runs 24/7, qualifying prospects while we sleep. The ROI was immediate.",
    name: "Startup Founder",
    role: "Technology Sector",
  },
];

const faqs = [
  {
    q: "How long does a typical automation take to build?",
    a: "Most systems are delivered in one to three weeks depending on complexity. Simple workflows — invoice automation, booking systems, email sequences — are often live within five working days. Larger agentic AI systems take four to eight weeks.",
  },
  {
    q: "Do I need technical knowledge to work with you?",
    a: "Not at all. My background is teaching, so explaining technical systems in plain language is the part I enjoy most. You describe the business problem; I handle the technical decisions and train your team on the finished system.",
  },
  {
    q: "What happens after the system is delivered?",
    a: "Every project includes documentation, a handover walkthrough and a support window. I stay available for refinements as your process evolves, and ongoing support retainers are available if you would prefer I manage the system for you.",
  },
  {
    q: "Do you work with clients outside Nigeria?",
    a: "Yes. I work remotely with clients across time zones. Calls are scheduled around your working hours and all delivery, documentation and training happens online.",
  },
  {
    q: "What does the free consultation involve?",
    a: "A 20 to 30 minute call where you walk me through your current process. I will tell you honestly whether automation is worth it for your situation, roughly what it would cost, and how long it would take. No pitch, no obligation.",
  },
];

export default function OverviewPage() {
  return (
    <>
      {/* ══════════════ HERO ══════════════ */}
      <section style={{ paddingTop: "6.5rem", paddingBottom: "3rem" }}>
        <div className="container-wide">
          <div className="ov-hero hero-in">
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7">
                <span className="ov-kicker"><i aria-hidden /> Open for new projects</span>
                <h1 className="mb-6">
                  I build AI systems that make your business <em>run itself</em>
                </h1>
                <p className="ov-lead">
                  I design automation that removes manual work, train teams to use AI well,
                  and help businesses grow without piling more work on people.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={CAL} target="_blank" rel="noopener noreferrer" className="ov-btn ov-btn-solid">
                    <Calendar className="w-[18px] h-[18px]" /> Book a free call
                  </a>
                  <Link href="/projects" className="ov-btn ov-btn-line">
                    See my work <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="ov-photo">
                  <Image
                    src="/images/israel-hero.jpg"
                    alt="Israel Afolabi, AI Engineer and Automation Specialist"
                    fill
                    sizes="23rem"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          <dl className="ov-stats">
            {stats.map((s) => (
              <div key={s.label} className="ov-stat">
                <dt className="mono-label" style={{ letterSpacing: "0.1em" }}>{s.label}</dt>
                <dd><CountUp value={s.value} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ══════════════ INTRO VIDEO ══════════════ */}
      <IntroVideoSection />

      {/* ══════════════ SERVICES ══════════════ */}
      <section id="services" className="section-padding">
        <div className="container-wide">
          <Reveal variant="blur">
            <div className="max-w-2xl mb-14">
              <span className="eyebrow">Services</span>
              <h2 className="mb-4">What I do for your business</h2>
              <p className="section-lead">
                From complete automation builds to team training — everything you need to
                operate intelligently and scale without adding headcount.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={(i % 2) * 90} variant={i % 2 === 0 ? "left" : "right"}>
                  <div className="card card-hover p-7 h-full flex flex-col">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                      style={{ backgroundColor: "var(--primary-soft)", border: "1px solid var(--primary-line)" }}
                    >
                      <Icon className="w-5 h-5" style={{ color: "var(--primary-text)" }} />
                    </div>

                    <h3 className="mb-2.5">{s.title}</h3>
                    <p className="leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>{s.desc}</p>

                    <ul className="space-y-2 mb-6">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-center gap-2.5 text-sm" style={{ color: "var(--text-body)" }}>
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "var(--primary-text)" }} />
                          {p}
                        </li>
                      ))}
                    </ul>

                    <Link href="/services" className="link-arrow mt-auto">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/services" className="btn-secondary">
                View all services <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/service-packages" className="btn-ghost">
                See pricing &amp; packages <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════ PROCESS ══════════════ */}
      <section id="method" className="section-padding section-alt" style={{ borderBlock: "1px solid var(--border)" }}>
        <div className="container-wide">
          <Reveal variant="blur">
            <div className="max-w-2xl mb-14">
              <span className="eyebrow">The method</span>
              <h2 className="mb-4">A clear path from problem to working system</h2>
              <p className="section-lead">
                No jargon, no surprises. You know what is happening at every stage,
                and what it will cost before any work begins.
              </p>
            </div>
          </Reveal>

          {/* Pipeline graphic: a pulse runs along the line and lights each stage in turn */}
          <div className="process-track hidden lg:block" aria-hidden>
            <span className="track-line" />
            <span className="track-pulse" />
            {process.map((p, i) => (
              <span key={p.step} className="track-node" style={{ left: `${12.5 + i * 25}%`, "--i": i } as React.CSSProperties} />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.step} delay={i * 110} variant="scale">
                  <div className="card card-hover p-7 h-full relative">
                    <span
                      className="absolute top-6 right-6 text-4xl font-bold leading-none select-none"
                      style={{ color: "var(--primary-text)", opacity: 0.12, fontFamily: "var(--font-display)" }}
                      aria-hidden
                    >
                      {p.step}
                    </span>
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                      style={{ backgroundColor: "var(--primary-soft)", border: "1px solid var(--primary-line)" }}
                    >
                      <Icon className="w-5 h-5" style={{ color: "var(--primary-text)" }} />
                    </div>
                    <h3 className="mb-2">{p.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{p.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════ WORKED EXAMPLES ══════════════ */}
      <FeaturedWork />

      {/* ══════════════ TESTIMONIALS ══════════════ */}
      <section id="results" className="section-padding section-alt" style={{ borderBlock: "1px solid var(--border)" }}>
        <div className="container-wide">
          <Reveal variant="blur">
            <div className="max-w-2xl mb-14">
              <span className="eyebrow">Client results</span>
              <h2 className="mb-4">Real systems. Real results.</h2>
              <p className="section-lead">
                Every project is measured the same way: how much time it gives back,
                and how much it costs to run.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 120} variant="scale">
                <figure className="card card-hover p-7 h-full flex flex-col">
                  <Quote className="w-7 h-7 mb-4" style={{ color: "var(--primary-text)", opacity: 0.35 }} aria-hidden />
                  <blockquote className="leading-relaxed mb-6 flex-1" style={{ color: "var(--text-body)" }}>
                    {t.text}
                  </blockquote>
                  <figcaption className="pt-5" style={{ borderTop: "1px solid var(--border)" }}>
                    <p className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{t.name}</p>
                    <p className="text-sm" style={{ color: "var(--text-subtle)" }}>{t.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ FAQ ══════════════ */}
      <section id="questions" className="section-padding">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5" variant="left">
              <span className="eyebrow">FAQ</span>
              <h2 className="mb-4">Questions, answered</h2>
              <p className="section-lead mb-7">
                Still unsure about something? Send me a message and I will answer
                it directly — usually within a few hours.
              </p>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <MessageCircle className="w-[18px] h-[18px]" /> Ask a question
              </a>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-7" variant="right">
              <Faq items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════ CTA ══════════════ */}
      <section id="contact" className="section-padding relative overflow-hidden">
        <div className="glow" style={{ top: "-8rem", left: "50%", transform: "translateX(-50%)", width: "36rem", height: "26rem", background: "var(--primary)" }} aria-hidden />
        <div className="container-wide relative">
          <Reveal variant="scale">
            <div
              className="cta-band rounded-3xl px-8 py-14 sm:px-14 sm:py-16 text-center"
              style={{ boxShadow: "var(--shadow-xl)" }}
            >
              <span className="cta-orb" style={{ width: "16rem", height: "16rem", top: "-6rem", left: "-4rem" }} aria-hidden />
              <span className="cta-orb" style={{ width: "13rem", height: "13rem", bottom: "-5rem", right: "-3rem", animationDelay: "-6s" }} aria-hidden />
              <h2 className="relative mb-4" style={{ color: "#fff" }}>Bring me the problem. <em>I will show my working.</em></h2>
              <p className="relative text-lg mb-9 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.82)" }}>
                Book a free 20-minute call and walk me through the task that eats your week.
                No pitch, no obligation: just an honest answer on whether automation is worth it.
              </p>
              <div className="relative flex flex-col sm:flex-row gap-3 justify-center">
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
                  className="btn-lg inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors"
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
