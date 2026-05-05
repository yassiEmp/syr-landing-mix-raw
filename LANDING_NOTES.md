# Landing — mix-raw (Frankenstein assembly)

This `app/page.tsx` pastes the BEST per-section JSX from 7 sibling worktrees
verbatim, in copy order. No harmonization between sources.

## Section → source map

| #  | Section            | Source worktree         | Form in this file                          |
|----|--------------------|-------------------------|--------------------------------------------|
| 1  | HERO               | `landing-freeform-W`    | `<Hero />` (inline)                        |
| 2  | MIRROR             | `landing-dribbble-B`    | `<Mirror />` (inline)                      |
| 3  | TURN               | `landing-awwwards-B`    | `<Turn />` + `<SectionLabel />` (inline)   |
| 4  | HOW IT WORKS       | `landing-aceternity-W`  | `<HowItWorks />` (inline, uses TracingBeam)|
| 5  | WHAT SYR IS FOR    | `landing-tailark-W`     | `<Features />` from `components/tailark/features-4.tsx` |
| 6  | WHAT SYR IS NOT    | `landing-tailark-W`     | `<TestimonialsSection />` from `components/tailark/testimonials.tsx` |
| 7  | PRIVACY            | `landing-freeform-W`    | `<Privacy />` (inline)                     |
| 8  | SOCIAL PROOF       | `landing-freeform-W`    | `<SocialProof />` (inline)                 |
| 9  | PRICING            | `landing-freeform-W`    | `<Pricing />` (inline)                     |
| 10 | FAQ                | `landing-dribbble-B`    | `<FAQ />` (inline)                         |
| 11 | FINAL CTA          | `landing-aura-W`        | `<FinalCta />` from `components/landing/aura/final-cta.tsx` |

## Cross-worktree component reconciliations

Three different worktrees each defined a CTA component at the same import path
`@/components/landing/auth-cta`. To let all three coexist verbatim, they were
namespaced under sub-folders:

- `components/landing/freeform/auth-cta.tsx` — exports `AuthCTA` (variants `hero` / `primary` / `ghost` / `soft`)
- `components/landing/aceternity/cta-button.tsx` — exports `CtaButton`
- `components/landing/aura/auth-cta.tsx` + `components/landing/aura/section.tsx` + `components/landing/aura/final-cta.tsx`

All three CTAs route through `useAuthState()` from `features/auth/hooks/use-auth-state.ts`:
- not signed in → `/sign-up`
- signed in, no org → `/onboarding`
- signed in, with org → `/dashboard` (or `/private` for the aura final CTA, per its source)

Tailark's section-5/6 references their external components (`features-4.tsx`,
`testimonials.tsx`); copied verbatim into `components/tailark/`.

Aceternity UI primitives (`Spotlight`, `TextGenerateEffect`, `BackgroundGradient`,
`HoverEffect`, `TracingBeam`) live in `components/ui/` (already present from
prior setup).

## Dependencies added

- `motion` (^12) — required by aceternity-W primitives (`motion/react`).

## Build status

- `pnpm typecheck` — exit 0
- `pnpm build` — exit 0 (Next 16.1.6 Turbopack, 14 static pages generated)
