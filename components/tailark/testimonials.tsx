// Installed via Tailark registry: https://tailark.com/r/testimonials-3.json
const items = [
    {
        bold: 'SYR is not therapy.',
        rest: 'No diagnosis, no treatment, no replacement for a trained professional. If you’re in crisis or in danger, SYR will say so and point you to someone who can actually help.',
    },
    {
        bold: 'SYR is not a couples app you have to remember to open.',
        rest: 'It lives inside the chat you already use every day.',
    },
    {
        bold: 'SYR is not a daily question you’ll get bored of in two weeks.',
        rest: 'No content backlog. No quiz to argue about.',
    },
    {
        bold: 'SYR will not pick a winner.',
        rest: 'Ever. The AI is built to be neutral. If you want a tool that takes your side, this isn’t it.',
    },
    {
        bold: 'SYR will not edit your words.',
        rest: 'What you type is what your partner reads. The AI adds context — never censorship.',
    },
    {
        bold: 'SYR is not "AI girlfriend" software.',
        rest: 'It is the opposite of that. It exists to bring you closer to the human you already love.',
    },
]

export default function TestimonialsSection() {
    return (
        <section className="relative py-20 md:py-32">
            <div className="mx-auto max-w-4xl px-6">
                <div className="text-center">
                    <h2 className="font-serif text-4xl font-medium leading-tight md:text-5xl">
                        A short list of things SYR is not.
                    </h2>
                </div>
                <ul className="mx-auto mt-14 space-y-6">
                    {items.map((it, i) => (
                        <li
                            key={i}
                            className="flex gap-4 border-l-2 border-[color:var(--rose-light)] pl-5 transition-colors hover:border-[color:var(--rose)]">
                            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                                <span className="font-semibold text-foreground">{it.bold}</span> {it.rest}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
