"use client";

import Link from "next/link";
import {
  Heart,
  MessageCircleHeart,
  Sparkles,
  Lock,
  ShieldCheck,
  Quote,
  Check,
  MessageSquare,
} from "lucide-react";
import { MotionConfig } from "motion/react";
import { Fraunces, Instrument_Serif, Inter } from "next/font/google";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { AuthCTA } from "@/components/landing/freeform/auth-cta";
import { CtaButton } from "@/components/landing/aceternity/cta-button";
import { FinalCta } from "@/components/landing/aura/final-cta";
import { TracingBeam } from "@/components/ui/tracing-beam";
import Features from "@/components/tailark/features-4";
import TestimonialsSection from "@/components/tailark/testimonials";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600"] });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const inter = Inter({ subsets: ["latin"] });

function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const ELECTRIC = "text-[oklch(0.85_0.22_135)]";
const ELECTRIC_BORDER = "border-[oklch(0.85_0.22_135)]";

export default function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className={cx(inter.className, "min-h-screen bg-background text-foreground antialiased selection:bg-rose-light selection:text-rose-dark")}>
        {/* Ambient background — warm rose gradient orbs (freeform-W) */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-40 -left-32 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,oklch(0.92_0.05_12/0.7),transparent)] dark:bg-[radial-gradient(closest-side,oklch(0.5_0.2_12/0.18),transparent)]" />
          <div className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,oklch(0.92_0.04_30/0.6),transparent)] dark:bg-[radial-gradient(closest-side,oklch(0.55_0.18_30/0.15),transparent)]" />
          <div className="absolute bottom-0 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.95_0.03_320/0.7),transparent)] dark:bg-[radial-gradient(closest-side,oklch(0.4_0.1_320/0.12),transparent)]" />
        </div>

        <Header />

        <main>
          <Hero />
          <Mirror />
          <Turn />
          <HowItWorks />
          <Features />
          <TestimonialsSection />
          <Privacy />
          <SocialProof />
          <Pricing />
          <FAQ />
          <FinalCta />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

/* ---------------- Header (freeform-W) ---------------- */

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/70 border-b border-border/40">
      <div className="mx-auto max-w-6xl flex h-16 items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-rose-light dark:bg-rose/20">
            <Heart className="h-4 w-4 text-rose fill-rose" />
          </span>
          <span className="font-serif text-lg tracking-tight">SYR</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <Link href="#how" className="hover:text-foreground transition-colors">
            How it works
          </Link>
          <Link href="#pricing" className="hover:text-foreground transition-colors">
            Pricing
          </Link>
          <Link href="#faq" className="hover:text-foreground transition-colors">
            FAQ
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/sign-in"
            className="hidden sm:inline-flex h-9 items-center px-4 text-sm text-muted-foreground hover:text-foreground"
          >
            Sign in
          </Link>
          <AuthCTA label="Start free" variant="primary" withArrow={false} className="h-9 px-5 text-sm" />
        </div>
      </div>
    </header>
  );
}

/* ---------------- Section 1 — Hero (freeform-W) ---------------- */

function Hero() {
  return (
    <section className="relative px-6 pt-20 pb-28 md:pt-28 md:pb-36">
      <div className="mx-auto max-w-4xl text-center">
        <Badge
          variant="outline"
          className="rounded-full border-rose/30 bg-rose-light/40 dark:bg-rose/10 text-rose-dark dark:text-rose-light px-4 py-1.5 text-xs font-medium tracking-wide uppercase"
        >
          <Sparkles className="h-3 w-3 mr-1.5" />
          Built with couples therapists
        </Badge>

        <h1 className="mt-8 font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight text-balance">
          The opposite of fighting faster.
          <br />
          <span className="text-rose-dark dark:text-rose">
            Us against the problem.
          </span>{" "}
          <span className="text-muted-foreground">Not us against each other.</span>
        </h1>

        <p className="mt-8 mx-auto max-w-2xl text-lg md:text-xl leading-relaxed text-foreground/75 text-pretty">
          SYR is an AI mediator that lives inside your couple&apos;s chat. It
          catches the moment a conversation starts to spiral — and helps both of
          you say what you actually mean, before someone says something they
          can&apos;t take back.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4">
          <AuthCTA label="Start free — no partner required" variant="hero" />
          <p className="text-sm text-muted-foreground italic">
            Your partner doesn&apos;t have to download anything. You can start
            alone.
          </p>
          <Link
            href="#how"
            className="mt-2 text-sm font-medium text-rose-dark dark:text-rose hover:underline underline-offset-4"
          >
            See how it works →
          </Link>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground uppercase tracking-wider">
          <span className="flex items-center gap-1.5">
            <Heart className="h-3 w-3 text-rose" /> Built with couples therapists
          </span>
          <span className="hidden sm:inline">·</span>
          <span className="flex items-center gap-1.5">
            <Lock className="h-3 w-3 text-rose" /> Private by design
          </span>
          <span className="hidden sm:inline">·</span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-rose" /> Free to start
          </span>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Section 2 — The Mirror (dribbble-B) ---------------- */

function Mirror() {
  return (
    <section className="border-b border-foreground/10 bg-foreground/[0.02]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <div className="text-xs font-black uppercase tracking-widest text-foreground/50">
              The quiet part out loud
            </div>
          </div>
          <div className="lg:col-span-9">
            <h2 className="text-balance text-4xl font-black uppercase leading-tight tracking-tight md:text-6xl">
              You can already script how this ends.
            </h2>

            <div className="mt-12 grid gap-8 text-lg leading-relaxed text-foreground/80 md:grid-cols-2">
              <p>You bring it up — carefully, this time.</p>
              <p>They go quiet. Or defensive. Or both.</p>
              <p>
                You explain it again, in different words. They say{" "}
                <em className="not-italic font-bold text-foreground">
                  &ldquo;of course you&apos;d make this about yourself.&rdquo;
                </em>{" "}
                You feel that familiar sentence land in your chest.
              </p>
              <p>
                By midnight you&apos;re texting things you&apos;ll regret tomorrow. By Tuesday,
                you&apos;re walking on eggshells. By next week, you&apos;re back here — same fight,
                different costume.
              </p>
            </div>

            <div className="mt-12 grid gap-2 text-2xl font-bold uppercase tracking-tight md:text-3xl">
              <p>You&apos;re not crazy.</p>
              <p>You&apos;re not too sensitive.</p>
              <p>You&apos;re not &ldquo;starting things.&rdquo;</p>
            </div>

            <p className="mt-10 max-w-3xl text-2xl font-bold leading-snug md:text-3xl">
              You&apos;re just two people who love each other and{" "}
              <span className={cn("border-b-4 pb-1", ELECTRIC_BORDER)}>forgot how to land a sentence.</span>
            </p>

            <figure className={cn("mt-16 border-l-4 pl-6", ELECTRIC_BORDER)}>
              <Quote className="h-6 w-6 opacity-30" />
              <blockquote className="mt-3 text-2xl font-bold italic md:text-3xl">
                &ldquo;I&apos;d better off just talk to my cat or a tree hole.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-xs font-bold uppercase tracking-widest text-foreground/50">
                — a woman on r/Marriage, talking about her husband
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Section 3 — The Turn (awwwards-B) ---------------- */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      <span className="h-px w-8 bg-foreground" />
      {children}
    </div>
  );
}

function Turn() {
  return (
    <section className="border-b-2 border-foreground">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
        <SectionLabel>03 / The turn</SectionLabel>
        <h2 className="mt-8 font-sans text-[clamp(2.25rem,7vw,6rem)] font-black leading-[0.95] tracking-[-0.03em]">
          Therapy is one hour
          <br />
          a week. <span className="text-primary">You have</span>
          <br />
          <span className="text-primary">the other 167.</span>
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-2 max-w-5xl text-lg md:text-xl leading-relaxed">
          <p>The fights don&apos;t happen in the therapist&apos;s office. They happen at 11pm. In the car. Over text, while you&apos;re at work and they&apos;re three time zones away. The moment you actually need help is the moment no help is there.</p>
          <div className="space-y-5">
            <p className="font-bold text-2xl">That&apos;s the gap SYR fills.</p>
            <p>It&apos;s not a course. It&apos;s not a quiz. It&apos;s not a &quot;daily question&quot; you&apos;ll forget about by Thursday.</p>
            <p>It&apos;s a third voice in the room — quiet, neutral, never on either side — that catches the moment a conversation starts to break, and helps both of you find your way back.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Section 4 — How it Works (aceternity-W, TracingBeam) ---------------- */

function HowItWorks() {
  return (
    <section id="how" className="py-24 md:py-32 bg-[var(--rose-light)]/15">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-xs uppercase tracking-[0.25em] text-[var(--rose-dark)] mb-6">How it works</p>
        <h2 className={cx(fraunces.className, "text-3xl md:text-5xl font-medium tracking-tight leading-tight mb-16")}>
          Three things change. The rest stays the same.
        </h2>
        <TracingBeam className="px-4">
          <div className="space-y-16 max-w-2xl">
            <div>
              <h3 className={cx(fraunces.className, "text-2xl md:text-3xl font-medium mb-4")}>
                You don&apos;t have to convince your partner first.
              </h3>
              <p className="text-lg leading-relaxed text-[var(--foreground)]/85">
                Start alone. Use SYR&apos;s private space to untangle what you actually feel — and figure out what
                to say — <em className={instrument.className}>before</em> you bring it to them. When you&apos;re
                ready, invite them in. Most partners join after they see the difference in how you&apos;re showing up.
              </p>
            </div>
            <div>
              <h3 className={cx(fraunces.className, "text-2xl md:text-3xl font-medium mb-4")}>Your words stay your words.</h3>
              <p className="text-lg leading-relaxed text-[var(--foreground)]/85">
                SYR never edits or sends messages for you. Your message goes through exactly as you typed it. The
                AI just adds a translation underneath — what the underlying feeling probably was. Your partner
                reads both: what you said, and what you meant.
              </p>
            </div>
            <div>
              <h3 className={cx(fraunces.className, "text-2xl md:text-3xl font-medium mb-4")}>
                When the conversation heats up, SYR slows it down.
              </h3>
              <p className="text-lg leading-relaxed text-[var(--foreground)]/85">
                Rapid-fire messages. Short, sharp replies. The kind of pattern that ends in someone storming out
                of the room. SYR sees it before either of you do — and gives both of you space to breathe before
                the next message lands.
              </p>
            </div>
          </div>
        </TracingBeam>
        <div className="mt-16 flex flex-col items-start gap-3">
          <CtaButton>Try the private space — free</CtaButton>
          <p className={cx(instrument.className, "text-sm italic text-[var(--muted-foreground)]")}>
            Five minutes alone with SYR before your next hard conversation. No partner needed. No card required.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Section 7 — Privacy (freeform-W) ---------------- */

function Privacy() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <Card className="overflow-hidden border-rose/15 bg-gradient-to-br from-rose-light/40 via-card to-accent/30 dark:from-rose/10 dark:via-card dark:to-accent/20">
          <CardContent className="p-10 md:p-14">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-rose text-white shadow-lg">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <h2 className="mt-6 font-serif text-4xl md:text-5xl leading-[1.1] tracking-tight">
              What you say in private{" "}
              <span className="text-rose-dark dark:text-rose">
                stays private.
              </span>{" "}
              <span className="text-muted-foreground">Full stop.</span>
            </h2>

            <div className="mt-8 space-y-5 text-base md:text-lg leading-relaxed text-foreground/80">
              <p>
                SYR has a private space — just you and the AI. Your partner can
                never see it. Not in the app. Not by accident. Not if they ask.
                Not if a feature changes. The architecture itself prevents it.
              </p>
              <p>
                Your couple chat is encrypted in transit. We don&apos;t sell
                your data. We don&apos;t train models on your conversations.
                You can delete everything, anytime, in one tap.
              </p>
            </div>

            <Link
              href="#"
              className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-rose-dark dark:text-rose hover:underline underline-offset-4"
            >
              Read the privacy notes →
            </Link>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

/* ---------------- Section 8 — Social Proof (freeform-W) ---------------- */

function SocialProof() {
  const quotes = [
    "I'm utterly alone in a house full of people.",
    "I just can't keep my feelings bottled for very long, so every time it comes to the top we have this fight. The same fight. Every time.",
    "I'd like to have a civil conversation with him about it, but I'm afraid it will turn into an argument and get pinned on me.",
    "I can't afford therapy.",
    "I just want it to end differently.",
  ];

  return (
    <section className="px-6 py-24 md:py-32 bg-gradient-to-b from-transparent via-accent/20 to-transparent dark:via-accent/10">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-3xl">
          <h2 className="font-serif text-4xl md:text-5xl leading-[1.1] tracking-tight">
            We didn&apos;t make this up.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-foreground/80">
            Before we wrote a single line of code, we read{" "}
            <span className="font-semibold text-foreground">
              225+ real conversations
            </span>{" "}
            between couples in pain. Reddit. Forums. Old TalkAboutMarriage
            threads from 2011 that still get replies today. Every feature in
            SYR exists because someone, somewhere, posted at 2am about exactly
            this moment.
          </p>
          <p className="mt-6 text-base text-muted-foreground italic">
            A few of the things we read:
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {quotes.map((q, i) => (
            <figure
              key={i}
              className="relative rounded-2xl bg-card/70 backdrop-blur-sm border border-rose/15 p-7 hover:border-rose/40 transition-colors"
              style={{
                transform: i % 2 === 0 ? "rotate(-0.5deg)" : "rotate(0.5deg)",
              }}
            >
              <Quote className="h-5 w-5 text-rose mb-4" />
              <blockquote className="font-serif text-lg md:text-xl leading-snug text-foreground/90">
                &ldquo;{q}&rdquo;
              </blockquote>
            </figure>
          ))}
        </div>

        <p className="mt-12 max-w-3xl text-lg leading-relaxed text-foreground/80">
          If any of these were yours, they could have been.{" "}
          <span className="text-rose-dark dark:text-rose font-medium">
            SYR is for you.
          </span>
        </p>
        <p className="mt-6 max-w-3xl text-sm text-muted-foreground">
          Built with input from licensed couples therapists. Reviewed for
          safety. Designed to know when to step back and refer you to a real
          human.
        </p>
      </div>
    </section>
  );
}

/* ---------------- Section 9 — Pricing (freeform-W) ---------------- */

function Pricing() {
  const tiers = [
    {
      name: "Free",
      price: "$0",
      cadence: "forever",
      tagline: "For couples who just want to start talking again.",
      features: [
        "Couple chat (real-time, both partners)",
        "Private space — just you and the AI",
        "Unlimited text messages, attachments",
      ],
      cta: "Start free →",
      highlight: false,
    },
    {
      name: "Relation Pro",
      price: "$9.99",
      cadence: "/month · billed yearly · 7-day free trial",
      tagline: "For couples who want the AI in the room.",
      features: [
        "Everything in Free",
        "AI mediator inside the couple chat — translates messages so your partner reads what you meant",
        "Emotion translation — softer rewordings, suggested before you hit send",
        "Guided conflict-resolution sessions — six stages, ends with a real agreement",
        "Private AI conversations — process before you speak",
      ],
      cta: "Start 7-day free trial →",
      highlight: true,
    },
    {
      name: "Relation Max",
      price: "$20",
      cadence: "/month · billed yearly · 7-day free trial",
      tagline: "For couples doing the deeper work.",
      features: [
        "Everything in Pro",
        "Voice messaging — so tone comes back into the conversation",
        "AI-mediated voice calls — turn-taking enforced, escalation caught live",
        "Weekly appreciation sessions — the small habit that compound-interests into a relationship",
      ],
      cta: "Start 7-day free trial →",
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-dark dark:text-rose">
            Pricing
          </p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.1] tracking-tight">
            Less than one therapy session a month.{" "}
            <span className="text-muted-foreground">
              Available the other 167 hours of the week.
            </span>
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <Card
              key={t.name}
              className={
                t.highlight
                  ? "relative border-rose bg-gradient-to-b from-rose-light/40 to-card dark:from-rose/15 shadow-[0_30px_80px_-30px_oklch(0.645_0.2_12/0.4)] md:-translate-y-2"
                  : "border-rose/10 bg-card/70"
              }
            >
              {t.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-rose text-white border-0 px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                    Most loved
                  </Badge>
                </div>
              )}
              <CardContent className="p-8 md:p-10 flex flex-col h-full">
                <h3 className="font-serif text-2xl tracking-tight">{t.name}</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-5xl tracking-tight">
                    {t.price}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{t.cadence}</p>
                <p className="mt-4 text-sm italic text-foreground/70">
                  {t.tagline}
                </p>

                <Separator className="my-6 bg-rose/15" />

                <ul className="space-y-3 flex-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-3 items-start text-sm leading-relaxed text-foreground/80">
                      <Check className="h-4 w-4 mt-0.5 shrink-0 text-rose" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <AuthCTA
                    label={t.cta}
                    variant={t.highlight ? "hero" : "soft"}
                    withArrow={false}
                    className="w-full justify-center"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-muted-foreground italic">
          Cancel anytime. We don&apos;t dark-pattern.
        </p>
        <p className="mt-4 mx-auto max-w-2xl text-center text-base text-foreground/75">
          You can pause your subscription anytime. We don&apos;t bury the
          cancel button. If SYR isn&apos;t the thing that helps — we&apos;d
          rather you leave easily than stay angrily.
        </p>
      </div>
    </section>
  );
}

/* ---------------- Section 10 — FAQ (dribbble-B) ---------------- */

function FAQ() {
  const faqs = [
    {
      q: "What if my partner won't use it?",
      a: "You can use SYR alone. The private space is yours — your partner doesn't see it and doesn't need an account for you to start. Many users tell us their partner joined a few weeks later, after noticing they were communicating differently. You can't force someone to change. But you can change yourself, and let curiosity do the rest.",
    },
    {
      q: "Is this therapy?",
      a: "No. SYR is a communication tool. We help you talk. We don't diagnose, treat, or replace a licensed professional. If something serious surfaces — abuse, crisis, a mental-health emergency — SYR will tell you so directly and point you to real help.",
    },
    {
      q: "Will the AI take sides?",
      a: "No. The mediator is built on a hard rule of neutrality. It will never assign blame, declare a winner, or recommend separation. If you want a tool that confirms you were right — this is the wrong product.",
    },
    {
      q: "Does my partner see what I say in the private space?",
      a: "Never. The private channel is scoped to your account at the database level. There is no UI, no setting, no edge case where your partner can read it. Even if they ask SYR's AI directly in the couple chat, the AI cannot access it.",
    },
    {
      q: "What if we've already tried therapy and it didn't work?",
      a: "A lot of our users say exactly that. SYR isn't trying to replace what therapy does. It's trying to fill the time when therapy isn't there — the random Tuesday at 11pm when the fight actually happens. Some couples use SYR alongside their therapist. Some come to SYR after giving up on therapy entirely. Both work.",
    },
    {
      q: "Is it safe to use AI for something this personal?",
      a: "Honest answer: that's the right question to ask. Your conversations are encrypted in transit and at rest. We don't sell your data. We don't train on your messages. The AI is configured to never fabricate quotes from your partner, never push you toward a verdict, and to step back the moment something serious surfaces. If you ever want to leave, you can delete everything in one tap.",
    },
    {
      q: "How is this different from ChatGPT?",
      a: "ChatGPT gives you generic advice when you describe a fight to it. SYR sits inside the actual conversation between you and your partner — translating in real time, catching escalation, structuring guided sessions. ChatGPT is a search engine for feelings. SYR is a mediator in the room.",
    },
    {
      q: "What does SYR stand for?",
      a: "Save Your Relationship. We named it that on purpose. We didn't want a clever, abstract name. We wanted the name to do the same job the product does: name the thing out loud.",
    },
  ];
  return (
    <section id="faq" className="border-b border-foreground/10 bg-foreground/[0.02]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <div className="text-xs font-black uppercase tracking-widest text-foreground/50">
                FAQ
              </div>
              <h2 className="mt-4 text-balance text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
                Honest answers.
              </h2>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
              {faqs.map((f) => (
                <li key={f.q} className="py-8">
                  <h3 className="flex items-start gap-4 text-2xl font-black uppercase leading-tight tracking-tight md:text-3xl">
                    <MessageSquare className={cn("mt-1 h-5 w-5 shrink-0", ELECTRIC)} />
                    {f.q}
                  </h3>
                  <p className="mt-4 pl-9 text-base leading-relaxed text-foreground/80">{f.a}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer (freeform-W) ---------------- */

function Footer() {
  return (
    <footer className="border-t border-border/40 mt-0">
      <div className="mx-auto max-w-6xl px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-light dark:bg-rose/20">
            <Heart className="h-3.5 w-3.5 text-rose fill-rose" />
          </span>
          <span className="font-serif text-base">SYR</span>
          <span className="text-sm text-muted-foreground ml-2">
            Save Your Relationship
          </span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link href="#how" className="hover:text-foreground">How it works</Link>
          <Link href="#pricing" className="hover:text-foreground">Pricing</Link>
          <Link href="#faq" className="hover:text-foreground">FAQ</Link>
          <Link href="#" className="hover:text-foreground inline-flex items-center gap-1">
            <MessageCircleHeart className="h-3.5 w-3.5" />
            Contact
          </Link>
        </nav>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} SYR
        </p>
      </div>
    </footer>
  );
}

