import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MessageCircle, ArrowRight, CheckCircle2, Quote, ArrowUpRight } from "lucide-react";
import Gallery, { type Shot } from "@/components/Gallery";
import IntroVideoSection from "@/components/IntroVideo";
import HeroPortrait from "@/components/HeroPortrait";
import SectionNav from "@/components/SectionNav";
import Explorer from "@/components/Explorer";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About | Israel Afolabi",
  description: "From Mathematics teacher to AI Engineer, Automation Specialist, and AI Consultant — the story of Israel Afolabi.",
};

const timeline = [
  {
    year: "2021 – 2023",
    role: "Mathematics Teacher",
    desc: "I started my career teaching Mathematics and impacting young minds. Teaching taught me that complex problems can be broken down, simplified, and solved when you understand the fundamentals.",
    tools: [] as string[],
    impact: null as string | null,
    isCurrent: false,
  },
  {
    year: "2023",
    role: "Data Analysis Instructor",
    desc: "I transitioned into Data Analysis and began helping people understand how to turn raw data into meaningful insights. Teaching Data Analysis taught me how to simplify complex technical concepts, communicate insights clearly, and help people use technology to solve real problems.",
    tools: ["Excel", "Power BI", "SQL", "MicroStrategy"],
    impact: "1,000+ learners trained",
    isCurrent: false,
  },
  {
    year: "2024",
    role: "Business Intelligence Analyst",
    desc: "I moved from teaching people how to work with data to using data to solve real business problems.",
    tools: ["Excel", "Power BI", "SQL", "Python"],
    impact: null,
    isCurrent: false,
  },
  {
    year: "2025",
    role: "AI Engineer → AI Automation Specialist",
    desc: "I built AI-powered applications and automation systems that could do more than analyze information — they could take action.",
    tools: ["n8n", "Make", "Zapier", "Google Apps Script", "Power Automate", "Lovable", "Base44", "Replit", "GitHub", "LangChain", "Streamlit", "Supabase", "Docker"],
    impact: null,
    isCurrent: false,
    toolGroups: [
      { label: "AI & Automation", items: ["n8n", "Make", "Zapier", "Google Apps Script", "Power Automate"] },
      { label: "Development & Building", items: ["Lovable", "Base44", "Replit", "GitHub"] },
      { label: "AI Engineering", items: ["LangChain", "Streamlit", "Supabase", "Docker"] },
    ],
  },
  {
    year: "2026",
    role: "AI Consultant & Strategist",
    desc: "I now work with founders and business leaders to identify opportunities where AI can transform their operations — improving productivity, automating repetitive processes, reducing operational bottlenecks, redesigning workflows, improving decision-making, and building scalable business systems.",
    tools: [],
    impact: null,
    isCurrent: true,
    focus: ["Agentic AI", "AI Automation", "AI Strategy", "Claude", "Codex"],
    outcomes: ["Improve productivity", "Automate repetitive processes", "Reduce operational bottlenecks", "Redesign workflows", "Improve decision-making", "Build scalable systems"],
  },
];

const credentials = [
  "AI Engineer & AI Automation Specialist (3+ years)",
  "LLM applications with Claude, OpenAI GPT and Google Gemini",
  "Agentic AI, multi-agent orchestration and MCP server development",
  "RAG pipelines, embeddings, semantic search and vector databases",
  "LLM fine-tuning, prompt and context engineering",
  "Full-stack AI products with Next.js, TypeScript, Python and Postgres",
  "Workflow automation with n8n, Make.com and Google Apps Script",
  "Founder, EasyTech Academy",
  "1500+ individuals trained",
  "10+ organizations consulted",
  "Trusted by teams across multiple industries",
];

const builds = [
  { t: "AI products and platforms", d: "A customer-engagement platform, a social publisher, an AI video studio, a proposal and outreach system and AI voice interviews." },
  { t: "Agentic AI and MCP", d: "AI agents that use tools and complete multi-step work, including a custom MCP server that lets Claude draft, schedule and publish social posts." },
  { t: "RAG and knowledge systems", d: "A PDF knowledge assistant and support chatbots that answer from your own documents instead of guessing." },
  { t: "Voice and conversational agents", d: "Voice agents, website assistants, WhatsApp chatbots, lead qualification and booking agents." },
  { t: "Learning platforms", d: "Learning management systems with payments, student and admin portals and verifiable certificates, plus AI-assisted admissions and an insurance LMS." },
  { t: "Lead generation and outreach", d: "Pipelines that turn a plain-English request into verified leads, and AI email marketing that follows up for you." },
  { t: "Business automation and data", d: "Invoicing, onboarding, document and reporting workflows, with Power BI dashboards and SQL data cleaning." },
  { t: "Websites and web tools", d: "Websites for people and organisations, a tutoring marketplace, a productivity tracker and personalised flyer generators." },
];

const skillGroups = [
  { label: "Generative AI and LLMs", items: ["Claude", "OpenAI GPT", "Google Gemini", "Prompt engineering", "Context engineering", "Fine-tuning", "Structured outputs", "Function calling", "Hallucination mitigation", "Grounded generation"] },
  { label: "Agentic AI and MCP", items: ["AI agents", "Multi-agent orchestration", "Agentic workflows", "MCP servers", "Claude Code", "Streaming responses", "Voice agents", "Human-in-the-loop"] },
  { label: "RAG and search", items: ["Retrieval-augmented generation", "Embeddings", "Semantic search", "Document chunking", "Pinecone", "FAISS", "ChromaDB", "Supabase Vector"] },
  { label: "AI product engineering", items: ["Python", "LangChain", "Streamlit", "TypeScript", "Next.js", "React", "Node.js", "Django REST", "REST APIs", "Webhooks", "OAuth 2.0", "Paystack"] },
  { label: "Automation and integration", items: ["n8n", "Make.com", "Zapier", "Google Apps Script", "Power Automate", "Event-driven pipelines"] },
  { label: "Data, cloud and security", items: ["PostgreSQL", "Supabase", "MySQL", "SQL Server", "Power BI", "Vercel", "Render", "Docker", "GitHub", "Row-level security", "Encryption at rest"] },
];

const education = [
  { t: "Master of Information Technology (Artificial Intelligence)", d: "MIVA Open University · in progress" },
  { t: "MSc, Statistics", d: "University of Lagos" },
  { t: "BSc, Mathematics Education", d: "University of Nigeria, Nsukka" },
];

const certifications = [
  { t: "Claude Code", d: "Anthropic · 2026" },
  { t: "Certified Data Protection Officer", d: "2026" },
  { t: "Career Essentials in Generative AI", d: "Microsoft & LinkedIn · 2025" },
  { t: "Google Data Analytics Professional Certificate", d: "Google · 2023" },
];

const shots: Shot[] = [
  {
    src: "/images/gallery/training-staff.jpg",
    alt: "Israel Afolabi presenting the Inside AI Mastery Program to a training room",
    caption: "Delivering the AI Mastery Program",
    meta: "EasyTech Academy · Cohort 2026",
    portrait: true,
  },
  {
    src: "/images/gallery/africa-tech-expo.jpg",
    alt: "Israel Afolabi at the Africa Technology Expo 2026",
    caption: "Africa Technology Expo",
    meta: "Lagos, 2026",
    portrait: true,
  },
  {
    src: "/images/gallery/ai-summit.jpg",
    alt: "Israel Afolabi at a Data and AI leadership summit",
    caption: "Data & AI Leadership Summit",
    meta: "Attended, 2026",
    portrait: true,
  },
  {
    src: "/images/gallery/workspace-desk.jpg",
    alt: "Israel Afolabi at his desk, laptop and monitor showing his portfolio site",
    caption: "Behind the desk",
    meta: "The workspace, Lagos",
    portrait: true,
  },
  {
    src: "/images/gallery/workspace.jpg",
    alt: "Israel Afolabi at his desk with laptop and monitor, wearing an EasyTech shirt",
    caption: "Where the systems get built",
    meta: "The workspace",
    portrait: true,
  },
  {
    src: "/images/gallery/live-demo-session.jpg",
    alt: "Israel Afolabi demonstrating an n8n AI support agent live during a training session",
    caption: "Demoing a live AI support agent",
    meta: "Training session · n8n + Gemini",
    portrait: false,
  },
  {
    src: "/images/gallery/live-class.jpg",
    alt: "Israel Afolabi teaching a live online class for EasyTech Academy",
    caption: "Teaching a live cohort",
    meta: "EasyTech Academy · Online",
    portrait: false,
  },
  {
    src: "/images/gallery/tech-conference.jpg",
    alt: "Israel Afolabi at a technology conference venue",
    caption: "Tech conference",
    meta: "Lagos, 2026",
    portrait: true,
  },
  {
    src: "/images/gallery/tech-meetup.jpg",
    alt: "Israel Afolabi at a technology meetup",
    caption: "Tech meetup",
    meta: "Lagos, 2026",
    portrait: true,
  },
];

const principles = [
  { t: "Problem first", d: "I start with the business problem, then pick the tool. Never the other way round." },
  { t: "Small, then bigger", d: "One workflow that works beats ten that almost do. We prove it, then extend it." },
  { t: "Plain language", d: "You should understand what is running in your business, and why, without a glossary." },
  { t: "Handed over, not hidden", d: "I train your team so the system is yours, not a black box you depend on me for." },
];

const NAV = [
  { id: "journey", label: "Journey" },
  { id: "built", label: "What I have built" },
  { id: "skills", label: "Skills" },
  { id: "field", label: "In the field" },
  { id: "credentials", label: "Credentials" },
  { id: "approach", label: "How I work" },
];

const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((t) => <li key={t} className="svc-tool">{t}</li>)}
  </ul>
);

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ paddingTop: "7rem", paddingBottom: "5rem", background: "linear-gradient(135deg, var(--bg) 0%, var(--primary-soft) 60%, var(--bg) 100%)" }}
      >
        <div className="ambient-drift absolute top-20 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: "var(--primary-soft)" }} />
        <div className="ambient-drift absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: "var(--accent-soft)" }} />

        <div className="container-wide px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Text */}
            <div>
              <span className="badge badge-blue mb-5">About Israel</span>

              <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-3" style={{ color: "var(--text-primary)" }}>
                Israel <em className="mark">Afolabi</em>
              </h1>

              <div className="flex flex-wrap gap-2 mb-6">
                {["AI Engineer", "AI Automation Specialist", "Agentic AI Builder"].map((r) => (
                  <span key={r} className="badge badge-blue">{r}</span>
                ))}
              </div>

              <div className="relative pl-5 mb-8" style={{ borderLeft: "3px solid var(--primary)" }}>
                <p className="italic" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)", fontSize: "1.65rem", lineHeight: 1.2, letterSpacing: "-0.015em" }}>
                  &ldquo;I didn&apos;t start my career in AI.&rdquo;
                </p>
                <p className="mt-2" style={{ color: "var(--text-muted)" }}>
                  I started in the classroom. My journey from teaching Mathematics to building AI-powered systems and advising businesses has been one of continuous learning, problem-solving, and transformation.
                </p>
              </div>

              <div className="card p-5 rounded-2xl mb-8">
                <Quote className="w-6 h-6 mb-2" style={{ color: "var(--primary-text)" }} />
                <p className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>
                  Don&apos;t start with the AI tool.
                </p>
                <p className="font-bold text-lg" style={{ color: "var(--primary-text)" }}>
                  Start with the business problem.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://calendar.app.google/8Pfj98atpuSk14RH9" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <Calendar className="w-4 h-4" /> Book Free Call <ArrowRight className="w-4 h-4" />
                </a>
                <a href="https://wa.me/2348139464398?text=Hi%20Israel%2C%20I%20will%20love%20to%20have%20conversations%20with%20you" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <MessageCircle className="w-4 h-4" /> WhatsApp Israel
                </a>
              </div>
            </div>

            {/* Photo */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full" style={{ maxWidth: "26rem" }}>
                <HeroPortrait alt="Israel Afolabi" priority />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Intro video ───────────────────────────────────────── */}
      <IntroVideoSection
        eyebrow="In my own words"
        heading="Hear the story from me"
        lead="From the classroom to building automation for businesses. A short introduction, from me."
      />

      <SectionNav items={NAV} />

      {/* ── Career Timeline ───────────────────────────────────── */}
      <section id="journey" data-anchor className="section-padding" style={{ backgroundColor: "var(--bg-surface, var(--bg))" }}>
        <div className="container-wide px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="max-w-2xl mb-10">
            <span className="eyebrow">Career journey</span>
            <h2 className="mb-4">From classroom to AI</h2>
            <p className="section-lead">Choose a stage to see what I did and the tools I used.</p>
          </div>
          <Explorer
            label="Career stages"
            start={timeline.length - 1}
            items={timeline.map((item) => ({
              label: item.role,
              note: item.isCurrent ? `${item.year} · now` : item.year,
              panel: (
                <>
                  <h3 className="mb-3" style={{ fontSize: "clamp(1.5rem,2.6vw,2rem)" }}>{item.role}</h3>
                  <p className="mb-5 leading-relaxed" style={{ color: "var(--text-muted)" }}>{item.desc}</p>
                  {item.impact && <p className="svc-fit mb-5">{item.impact}</p>}
                  {"toolGroups" in item && item.toolGroups ? (
                    <div className="space-y-4">
                      {item.toolGroups.map((g) => (
                        <div key={g.label}>
                          <p className="mono-label mb-2">{g.label}</p>
                          <Chips items={g.items} />
                        </div>
                      ))}
                    </div>
                  ) : item.tools.length > 0 ? <Chips items={item.tools} /> : null}
                  {"focus" in item && item.focus && (
                    <>
                      <p className="mono-label mb-2">Current focus</p>
                      <Chips items={item.focus} />
                      <p className="mono-label mt-5 mb-2">What it aims to do</p>
                      <Chips items={item.outcomes ?? []} />
                    </>
                  )}
                </>
              ),
            }))}
          />
        </div>
      </section>

      {/* ── What I have built ────────────────────────────────── */}
      <section id="built" data-anchor className="section-padding">
        <div className="container-wide px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="eyebrow">What I have built</span>
            <h2 className="mb-4">From AI agents to full platforms</h2>
            <p className="section-lead">
              I design, build and deploy AI products from the first requirement to the live system.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {builds.map((b, i) => (
              <Reveal key={b.t} delay={(i % 4) * 70}>
                <div className="card card-hover p-6 h-full" style={{ borderTop: "3px solid var(--primary-fill)" }}>
                  <h3 className="mb-2">{b.t}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{b.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/projects" className="btn-secondary">
              See the projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Skills ───────────────────────────────────────────── */}
      <section id="skills" data-anchor className="section-padding section-alt" style={{ borderBlock: "1px solid var(--border)" }}>
        <div className="container-wide px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="eyebrow">Technical skills</span>
            <h2>AI engineering, end to end</h2>
          </div>
          <Explorer
            layout="top"
            label="Skill areas"
            items={skillGroups.map((g) => ({
              label: g.label,
              panel: (
                <>
                  <h3 className="mb-5">{g.label}</h3>
                  <Chips items={g.items} />
                </>
              ),
            }))}
          />

          <div className="grid gap-5 lg:grid-cols-2 mt-5">
            {[{ label: "Education", items: education }, { label: "Certifications", items: certifications }].map((g) => (
              <div key={g.label} className="card p-6">
                <h3 className="mb-4">{g.label}</h3>
                <ul className="space-y-3">
                  {g.items.map((it) => (
                    <li key={it.t}>
                      <p className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{it.t}</p>
                      <p className="text-sm" style={{ color: "var(--text-muted)" }}>{it.d}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── In the field ──────────────────────────────────────── */}
      <section id="field" data-anchor className="section-padding">
        <div className="container-wide px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="eyebrow">In the field</span>
            <h2 className="mb-4">Training rooms, conferences and the desk it all runs from</h2>
            <p className="section-lead">
              Teaching, speaking, attending, and building. A look at the work behind
              the systems and the training programmes.
            </p>
          </div>

          <Gallery shots={shots} />
        </div>
      </section>

      {/* ── Credentials + Mission ─────────────────────────────── */}
      <section id="credentials" data-anchor className="section-padding">
        <div className="container-wide px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="badge badge-blue mb-5">Credentials</span>
              <h2 className="text-4xl font-bold mb-8" style={{ color: "var(--text-primary)" }}>What I Bring to the Table</h2>
              <ul className="space-y-3">
                {credentials.map((c) => (
                  <li key={c} className="flex items-start gap-3 card p-4 rounded-xl">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "var(--primary-text)" }} />
                    <span className="font-medium" style={{ color: "var(--text-primary)" }}>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="badge badge-blue mb-5">Mission</span>
              <h2 className="text-4xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>The Mission</h2>
              <div className="card p-8 rounded-2xl relative overflow-hidden mb-6">
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl" style={{ backgroundColor: "var(--primary-soft)" }} />
                <Quote className="w-10 h-10 mb-4" style={{ color: "var(--primary-line)" }} />
                <p className="text-xl font-bold leading-snug mb-6 pl-4" style={{ color: "var(--text-primary)", borderLeft: "3px solid var(--primary)" }}>
                  I design intelligent systems that replace manual work with automation — while training a generation of professionals to thrive in an AI-first world.
                </p>
                <p className="font-semibold" style={{ color: "var(--text-muted)" }}>
                  Goal: Train <span className="font-bold" style={{ color: "var(--primary-text)" }}>1 million people</span> in AI and automation.
                </p>
              </div>

              <div className="card p-6 rounded-2xl">
                <p className="font-bold text-lg mb-2" style={{ color: "var(--text-primary)" }}>My Philosophy</p>
                <p className="text-2xl font-bold mb-1" style={{ color: "var(--primary-text)" }}>Don&apos;t start with the AI tool.</p>
                <p className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Start with the business problem.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How I work ───────────────────────────────────────── */}
      <section id="approach" data-anchor className="section-padding section-alt" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="container-wide px-4 sm:px-6 lg:px-8 mx-auto">
          <Reveal>
            <h2 className="text-center mb-10" style={{ fontSize: "clamp(1.8rem,3.5vw,2.5rem)" }}>How I work</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((pr, i) => (
              <Reveal key={pr.t} delay={i * 70}>
                <div className="card p-6 h-full" style={{ borderTop: "3px solid var(--primary-fill)" }}>
                  <h3 className="mb-2">{pr.t}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{pr.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, var(--primary-soft) 0%, var(--accent-soft) 100%)" }} />
        <div className="container-wide px-4 sm:px-6 lg:px-8 mx-auto relative z-10 text-center">
          <h2 className="text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Ready to Work With Israel?</h2>
          <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>
            Let&apos;s talk about how AI can transform your business. First call is free — no pitch, just honest advice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://calendar.app.google/8Pfj98atpuSk14RH9" target="_blank" rel="noopener noreferrer" className="btn-primary py-3.5 px-8">
              <Calendar className="w-5 h-5" /> Book Free Call <ArrowRight className="w-4 h-4" />
            </a>
            <a href="https://wa.me/2348139464398?text=Hi%20Israel%2C%20I%20will%20love%20to%20have%20conversations%20with%20you" target="_blank" rel="noopener noreferrer" className="btn-whatsapp py-3.5 px-8">
              <MessageCircle className="w-5 h-5" /> WhatsApp Israel
            </a>
            <Link href="/resume" className="btn-secondary py-3.5 px-8">
              <ArrowUpRight className="w-5 h-5" /> View My Resume
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
