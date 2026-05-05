import { AuthCta } from "./auth-cta";
import { Section } from "./section";

export function FinalCta() {
  return (
    <Section id="start">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-rose-light/50 via-background to-accent/40 px-8 py-20 text-center md:px-16 md:py-28 dark:from-rose-dark/20 dark:to-accent/30">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-rose/15 blur-3xl"
        />
        <h2 className="font-serif text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
          Us against the problem.
          <span className="block text-rose-dark dark:text-rose">
            Not us against each other.
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Five minutes. No partner required. No card required.
        </p>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          Open the private space. Type the thing you&apos;ve been holding in.
          See what comes back.
        </p>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          If it&apos;s not the thing you needed, close the tab. We won&apos;t
          email you. We won&apos;t follow you around the internet. You&apos;ll
          have lost five minutes.
        </p>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-foreground">
          If it is — you&apos;ll know.
        </p>

        <div className="mt-10 flex justify-center">
          <AuthCta size="lg" className="rounded-full px-10" signedOutLabel="Start free" />
        </div>

        <p className="mx-auto mt-10 max-w-md text-sm italic text-muted-foreground">
          A small project, built carefully, for people who still believe their
          relationship is worth one more honest conversation.
        </p>
      </div>
    </Section>
  );
}
