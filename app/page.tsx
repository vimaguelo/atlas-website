"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Calendar,
  CheckSquare,
  Bell,
  MessageSquare,
  Brain,
  Eye,
  ChevronDown,
  Star,
  Zap,
  Shield,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

// ─── Nav ────────────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a0f1e]/90 backdrop-blur-md border-b border-blue-900/30" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-white font-black text-sm">A</span>
          </div>
          <span className="text-white font-bold text-lg">Atlas AI</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {["Features", "How It Works", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
              className="text-slate-400 hover:text-white text-sm transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="#pricing" className="text-slate-400 hover:text-white text-sm transition-colors">
            Sign In
          </a>
          <a
            href="#cta"
            className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>

        <button className="md:hidden text-slate-400" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#0d1425] border-t border-blue-900/30 px-6 py-4 flex flex-col gap-4"
        >
          {["Features", "How It Works", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
              className="text-slate-300 text-sm"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
          <a href="#cta" className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg text-center">
            Get Started Free
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 120]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <motion.div style={{ y }} className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-8"
        >
          <Zap size={12} className="text-blue-400" />
          <span className="text-blue-400 text-sm font-medium">AI-Powered Personal Assistant</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6"
        >
          Your Personal{" "}
          <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-purple-400 bg-clip-text text-transparent">
            AI Chief of Staff
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          Atlas handles the operational load so you can focus on what only you can do.
          Calendar, tasks, communications — all on autopilot.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#cta"
            className="group bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-900/30"
          >
            Get Started Free
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#how-it-works"
            className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
          >
            See How It Works
            <ChevronDown size={18} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 grid grid-cols-3 gap-8 max-w-xl mx-auto"
        >
          {[
            { value: "10x", label: "More productive" },
            { value: "24/7", label: "Always available" },
            { value: "100%", label: "Context-aware" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-black text-white">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── Features ────────────────────────────────────────────────────────────────

const features = [
  {
    icon: Calendar,
    title: "Calendar & Scheduling",
    desc: "Atlas manages your calendar, finds optimal slots, schedules meetings, and sends reminders — all proactively.",
    color: "from-blue-500/20 to-blue-600/10 border-blue-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: CheckSquare,
    title: "GTD Task Management",
    desc: "Capture, organize, and track every task across all your projects. Atlas surfaces what needs attention next.",
    color: "from-purple-500/20 to-purple-600/10 border-purple-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: Eye,
    title: "Proactive Monitoring",
    desc: "Atlas watches your email, calendar, and projects around the clock — alerting you only when it matters.",
    color: "from-cyan-500/20 to-cyan-600/10 border-cyan-500/20",
    iconColor: "text-cyan-400",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    desc: "Context-aware nudges at exactly the right time. Not just alarms — intelligent follow-ups that understand your life.",
    color: "from-yellow-500/20 to-yellow-600/10 border-yellow-500/20",
    iconColor: "text-yellow-400",
  },
  {
    icon: MessageSquare,
    title: "Multi-Channel",
    desc: "Works where you work. WhatsApp, Telegram, email — Atlas meets you on your preferred surface.",
    color: "from-green-500/20 to-green-600/10 border-green-500/20",
    iconColor: "text-green-400",
  },
  {
    icon: Brain,
    title: "Persistent Memory",
    desc: "Atlas remembers everything — your preferences, relationships, ongoing projects, and past decisions.",
    color: "from-pink-500/20 to-pink-600/10 border-pink-500/20",
    iconColor: "text-pink-400",
  },
];

function FadeInCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

function Features() {
  return (
    <section id="features" className="py-32 px-6 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px]" />
      </div>
      <div className="max-w-7xl mx-auto">
        <FadeInCard>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 mb-6">
              <span className="text-purple-400 text-sm font-medium">Everything you need</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              One assistant. Every front.
            </h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              Atlas operates across all dimensions of your professional and personal life — simultaneously.
            </p>
          </div>
        </FadeInCard>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FadeInCard key={f.title} delay={i * 0.08}>
              <div className={`group bg-gradient-to-br ${f.color} border rounded-2xl p-6 hover:scale-[1.02] transition-transform duration-200`}>
                <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4`}>
                  <f.icon className={f.iconColor} size={20} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </FadeInCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ────────────────────────────────────────────────────────────

const steps = [
  {
    num: "01",
    title: "Connect your life",
    desc: "Link your calendar, email, task manager, and messaging apps. Atlas integrates with the tools you already use.",
    color: "text-blue-400",
  },
  {
    num: "02",
    title: "Atlas learns your context",
    desc: "Atlas builds a persistent memory of your projects, relationships, preferences, and goals. It understands your world.",
    color: "text-purple-400",
  },
  {
    num: "03",
    title: "You focus, Atlas executes",
    desc: "Get daily briefings, proactive nudges, and seamless task execution. Atlas handles the noise so you don't have to.",
    color: "text-cyan-400",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <FadeInCard>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-6">
              <span className="text-cyan-400 text-sm font-medium">Simple setup</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Up and running in minutes</h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              No complex configuration. Atlas gets smarter the more you use it.
            </p>
          </div>
        </FadeInCard>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-px bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-cyan-500/30" />
          {steps.map((s, i) => (
            <FadeInCard key={s.num} delay={i * 0.15}>
              <div className="relative text-center p-8">
                <div className={`text-6xl font-black mb-6 ${s.color} opacity-20`}>{s.num}</div>
                <h3 className="text-white font-bold text-xl mb-3">{s.title}</h3>
                <p className="text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            </FadeInCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Use Cases ───────────────────────────────────────────────────────────────

const personas = [
  {
    emoji: "🚀",
    title: "The Founder",
    role: "Running multiple ventures simultaneously",
    quote: "Atlas manages my 7 active projects, keeps my co-founders in sync, and makes sure nothing falls through the cracks. It's like having a full-time EA for a fraction of the cost.",
    tags: ["Multi-project tracking", "Investor updates", "Team sync"],
  },
  {
    emoji: "💼",
    title: "The Executive",
    role: "Senior engineering lead at a Fortune 500",
    quote: "I get a morning briefing every day with my priorities, deadlines, and anything that needs my attention. Atlas surfaces what matters and filters out the rest.",
    tags: ["Daily briefings", "Meeting prep", "Deadline tracking"],
  },
  {
    emoji: "✍️",
    title: "The Creator",
    role: "Content creator & entrepreneur",
    quote: "I used to drop things constantly. Now Atlas reminds me, schedules things for me, and even drafts emails while I focus on creating. It's indispensable.",
    tags: ["Content calendar", "Brand deals", "Audience management"],
  },
];

function UseCases() {
  return (
    <section id="use-cases" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeInCard>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Built for high-performers</h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              Whatever you're running, Atlas adapts to your workflow.
            </p>
          </div>
        </FadeInCard>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {personas.map((p, i) => (
            <FadeInCard key={p.title} delay={i * 0.1}>
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:border-blue-500/30 transition-colors duration-300 h-full flex flex-col">
                <div className="text-4xl mb-4">{p.emoji}</div>
                <h3 className="text-white font-bold text-xl mb-1">{p.title}</h3>
                <p className="text-slate-500 text-sm mb-6">{p.role}</p>
                <blockquote className="text-slate-300 text-sm leading-relaxed italic flex-1 mb-6">
                  "{p.quote}"
                </blockquote>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span key={tag} className="bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ────────────────────────────────────────────────────────────

const testimonials = [
  {
    name: "Sarah K.",
    role: "CTO, Series A Startup",
    text: "Atlas replaced three different productivity apps for me. It just works — proactively, intelligently, and exactly when I need it.",
    stars: 5,
  },
  {
    name: "Marcus T.",
    role: "Partner, Investment Firm",
    text: "The memory is what gets me. Atlas remembers context from months ago and surfaces it at exactly the right moment. No other tool does that.",
    stars: 5,
  },
  {
    name: "Priya M.",
    role: "Founder & CEO",
    text: "I was skeptical of AI assistants. Atlas changed my mind completely. It actually thinks ahead instead of just reacting.",
    stars: 5,
  },
];

function Testimonials() {
  return (
    <section className="py-32 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <FadeInCard>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Trusted by high-performers</h2>
          </div>
        </FadeInCard>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeInCard key={t.name} delay={i * 0.1}>
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
              </div>
            </FadeInCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ─────────────────────────────────────────────────────────────────

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    desc: "Perfect for individuals getting started with AI assistance.",
    features: ["Calendar sync", "Task management", "Daily briefings", "Email integration", "1 messaging channel"],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    name: "Professional",
    price: "$49",
    period: "/month",
    desc: "For high-performers who need a real AI chief of staff.",
    features: [
      "Everything in Starter",
      "Proactive monitoring 24/7",
      "All messaging channels",
      "Persistent memory",
      "Multi-project tracking",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For teams and organizations that need Atlas at scale.",
    features: [
      "Everything in Professional",
      "Dedicated instance",
      "Custom integrations",
      "Team collaboration",
      "SLA guarantee",
      "White-glove onboarding",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeInCard>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 mb-6">
              <Shield size={12} className="text-green-400" />
              <span className="text-green-400 text-sm font-medium">Simple, transparent pricing</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Start free, scale when ready</h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              No hidden fees. Cancel anytime. 14-day free trial on Professional.
            </p>
          </div>
        </FadeInCard>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {plans.map((plan, i) => (
            <FadeInCard key={plan.name} delay={i * 0.1}>
              <div
                className={`rounded-2xl p-8 h-full flex flex-col relative ${
                  plan.highlight
                    ? "bg-gradient-to-b from-blue-600/20 to-purple-600/10 border-2 border-blue-500/50 scale-[1.03]"
                    : "bg-white/[0.03] border border-white/10"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-white font-bold text-xl mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-4xl font-black text-white">{plan.price}</span>
                    <span className="text-slate-400 text-sm">{plan.period}</span>
                  </div>
                  <p className="text-slate-400 text-sm">{plan.desc}</p>
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                      <CheckSquare size={14} className="text-blue-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#cta"
                  className={`w-full py-3 rounded-xl font-semibold text-sm text-center transition-all duration-200 ${
                    plan.highlight
                      ? "bg-blue-600 hover:bg-blue-500 text-white"
                      : "bg-white/10 hover:bg-white/20 text-white"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </FadeInCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ─────────────────────────────────────────────────────────────────────

function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="cta" className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <FadeInCard>
          <div className="relative bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-blue-600/5 border border-blue-500/20 rounded-3xl p-16 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[80px]" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                Ready to delegate everything?
              </h2>
              <p className="text-slate-400 text-xl mb-10 max-w-2xl mx-auto">
                Join thousands of high-performers who've offloaded their operational load to Atlas.
                Start free. No credit card required.
              </p>

              {submitted ? (
                <div className="bg-green-500/10 border border-green-500/20 rounded-xl px-6 py-4 text-green-400 font-medium">
                  ✓ You're on the list! We'll be in touch shortly.
                </div>
              ) : (
                <form
                  className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 bg-white/5 border border-white/20 text-white placeholder:text-slate-500 rounded-xl px-5 py-3.5 text-sm outline-none focus:border-blue-500/50 transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors whitespace-nowrap"
                  >
                    Get Early Access
                  </button>
                </form>
              )}
            </div>
          </div>
        </FadeInCard>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-white font-black text-xs">A</span>
          </div>
          <span className="text-white font-bold">Atlas AI</span>
        </div>

        <div className="flex gap-8">
          {["Privacy", "Terms", "Contact", "Blog"].map((link) => (
            <a key={link} href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="text-slate-600 text-sm">Atlas AI © 2026. All rights reserved.</div>
      </div>
    </footer>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="bg-[#0a0f1e] min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <UseCases />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
