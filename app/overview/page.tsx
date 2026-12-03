import Link from "next/link";
import Image from "next/image";
import { Calendar, MessageCircle, ArrowRight, Search, PenTool, Rocket, LifeBuoy } from "lucide-react";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import IntroVideoSection from "@/components/IntroVideo";
import CountUp from "@/components/CountUp";
import FeaturedWork from "@/components/FeaturedWork";
import HandCostCalc from "@/components/HandCostCalc";
import SectionNav from "@/components/SectionNav";
import Stepper from "@/components/Stepper";
import RunDemo from "@/components/overview/RunDemo";
import ServiceExplorer from "@/components/overview/ServiceExplorer";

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

const NAV = [
  { id: "demo", label: "See it work" },
  { id: "services", label: "Services" },
  { id: "method", label: "Method" },
  { id: "cost", label: "Your numbers" },
  { id: "work", label: "Work" },
  { id: "questions", label: "Questions" },
];

const facts = (you: string, get: string) => [{ label: "What I need from you", text: you }, { label: "What you get", text: get }];
const method = [
  { icon: <Search className="w-5 h-5" />, title: "Discover", desc: "We map your current workflow and find exactly where time and money leak out of the business.", facts: facts("Walk me through the task as you do it today.", "An honest view of whether it is worth automating.") },
  { icon: <PenTool className="w-5 h-5" />, title: "Design", desc: "I plan the automation: the tools, the logic and the fail-safes, and show you before a line is built.", facts: facts("Comments on the plan and access to examples.", "A clear plan, with cost and timeline, before work begins.") },
  { icon: <Rocket className="w-5 h-5" />, title: "Deploy", desc: "The system goes live, is tested against real data, and your team is trained to run it.", facts: facts("Someone to test it with real cases.", "A working system, documentation and a handover walkthrough.") },
  { icon: <LifeBuoy className="w-5 h-5" />, title: "Support", desc: "Monitoring and refinements after launch, so the system keeps performing as your business grows.", facts: facts("Tell me what changes in your process.", "A support window, with ongoing retainers if you prefer.") },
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

      <SectionNav items={NAV} />

      <section id="demo" className="section-padding">
        <div className="container-wide">
          <Reveal variant="blur">
            <div className="max-w-2xl mb-10">
              <span className="eyebrow">See it work</span>
              <h2 className="mb-4">Watch a task run itself</h2>
              <p className="section-lead">Choose a task you know and follow it from trigger to finish. Notice where a person still decides.</p>
            </div>
          </Reveal>
          <RunDemo />
        </div>
      </section>

      {/* ══════════════ INTRO VIDEO ══════════════ */}
      <IntroVideoSection />

      <section id="services" className="section-padding section-alt" style={{ borderBlock: "1px solid var(--border)" }}>
        <div className="container-wide">
          <Reveal variant="blur">
            <div className="max-w-2xl mb-10">
              <span className="eyebrow">Services</span>
              <h2 className="mb-4">What I do for your business</h2>
              <p className="section-lead">Choose the kind of help you need.</p>
            </div>
          </Reveal>
          <ServiceExplorer />
        </div>
      </section>

      <section id="method" className="section-padding">
        <div className="container-wide">
          <Reveal variant="blur">
            <div className="max-w-2xl mb-10">
              <span className="eyebrow">The method</span>
              <h2 className="mb-4">A clear path from problem to working system</h2>
              <p className="section-lead">Step through the four stages to see what happens, and what is expected of each of us.</p>
            </div>
          </Reveal>
          <Stepper steps={method} />
        </div>
      </section>

      <section id="cost" className="section-padding section-alt" style={{ borderBlock: "1px solid var(--border)" }}>
        <div className="container-wide">
          <HandCostCalc />
        </div>
      </section>

      {/* ══════════════ WORKED EXAMPLES ══════════════ */}
      <FeaturedWork />

      {/* ══════════════ FAQ ══════════════ */}
      <section id="questions" className="section-padding section-alt" style={{ borderBlock: "1px solid var(--border)" }}>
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
