// Installed via Tailark registry: https://tailark.com/r/features-4.json
import { Coffee, MessageSquareWarning, MoonStar, Repeat } from 'lucide-react'

export default function Features() {
    return (
        <section
            id="what-syr-is-for"
            className="relative py-20 md:py-32">
            <div className="mx-auto max-w-5xl space-y-12 px-6 md:space-y-16">
                <div className="relative z-10 mx-auto max-w-2xl space-y-5 text-center">
                    <h2 className="text-balance font-serif text-4xl font-medium leading-tight md:text-5xl">
                        SYR is built for the conversation you&apos;ve been avoiding.
                    </h2>
                </div>

                <div className="relative mx-auto grid max-w-5xl divide-x divide-y divide-[color:var(--rose-light)] border border-[color:var(--rose-light)] *:p-10 sm:grid-cols-2">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[color:var(--rose-dark)]">
                            <MoonStar className="size-4" />
                            <h3 className="font-serif text-lg font-medium">The text fight at midnight</h3>
                        </div>
                        <p className="text-sm font-medium text-foreground">For: when the whole relationship is happening on a screen.</p>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            You sent a message four hours ago. You can see they read it. They liked an Instagram post twelve minutes after that. Still no reply.
                        </p>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            SYR sits inside the chat. When a message lands wrong, the translation underneath shows you what was actually meant — before you spiral, type something cruel, and hit send.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[color:var(--rose-dark)]">
                            <Repeat className="size-4" />
                            <h3 className="font-serif text-lg font-medium">The same fight, again</h3>
                        </div>
                        <p className="text-sm font-medium text-foreground">For: the conflict you&apos;ve already had a hundred times.</p>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            You both know how it goes. The trigger. The defensiveness. The silent treatment. The eventual reset where nothing got resolved.
                        </p>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            SYR&apos;s guided sessions break the loop. Six structured stages. One person speaks, the other reflects back what they heard. The AI keeps both of you on track. Most couples finish their first session having said something they&apos;ve been holding in for months.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[color:var(--rose-dark)]">
                            <MessageSquareWarning className="size-4" />
                            <h3 className="font-serif text-lg font-medium">When you can&apos;t even start</h3>
                        </div>
                        <p className="text-sm font-medium text-foreground">For: the moment you don&apos;t know how to bring it up.</p>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            Some conversations are so loaded you can&apos;t find the first sentence. SYR&apos;s private space is a place to think out loud — to figure out what you actually feel, what you actually need, and how to say it without it landing as an attack.
                        </p>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            When you&apos;re ready, you bring the clarity into the couple chat. Not the panic.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[color:var(--rose-dark)]">
                            <Coffee className="size-4" />
                            <h3 className="font-serif text-lg font-medium">The slow drift</h3>
                        </div>
                        <p className="text-sm font-medium text-foreground">For: the relationship that doesn&apos;t fight — and doesn&apos;t talk either.</p>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            You don&apos;t have problems. You have distance. You eat dinner. You&apos;re polite. You go to bed. Tuesday, Wednesday, Thursday.
                        </p>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            SYR&apos;s weekly appreciation prompts and bid-detection are designed for exactly this. Not for couples in crisis. For couples in quiet.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
