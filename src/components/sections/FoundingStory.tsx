import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/utils/motion";
import { Dumbbell, Flame, Shield } from "lucide-react";

const PILLARS = [
  {
    Icon: Dumbbell,
    title: "Elite Access for Everyone",
    desc: "We stripped away the excuses. World-class equipment, expert coaches, and serious programming — available to anyone willing to put in the work.",
  },
  {
    Icon: Flame,
    title: "Passion Over Profit",
    desc: "Club 7 was never about memberships. It was about transformations. Every decision we make starts with one question: does this make our members better?",
  },
  {
    Icon: Shield,
    title: "Built to Last",
    desc: "No gimmicks, no shortcuts, no trends. Just proven methods, honest coaching, and a space where real progress happens every single day.",
  },
];

export function FoundingStory() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* ── Left: Story text ── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {/* Eyebrow */}
            <motion.span
              variants={fadeUp}
              className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-primary"
            >
              Our story
            </motion.span>

            {/* Headline */}
            <motion.h2
              variants={fadeUp}
              className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl"
            >
              We started Club 7
              <br />
              <span className="text-primary">because we lived it.</span>
            </motion.h2>

            {/* Divider */}
            <motion.div
              variants={fadeUp}
              className="mt-6 h-1 w-16 rounded-full bg-primary"
            />

            {/* Body copy */}
            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-muted-foreground"
            >
              It started in a small garage in 2012. Our founder, Rohan Sharma, had spent years
              driving across the city to find a gym that actually took training seriously — one
              with real equipment, real coaches, and a real community. He never found it.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-relaxed text-muted-foreground"
            >
              So he built it himself. Club 7 Fitness opened with a single floor, six coaches,
              and one belief: that elite-level training shouldn't be reserved for elite-level
              athletes. It should be accessible to{" "}
              <span className="font-semibold text-foreground">anyone with the drive to show up.</span>
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-relaxed text-muted-foreground"
            >
              Twelve years later, we've transformed over 12,000 lives. The garage is gone. The
              belief is the same.
            </motion.p>

            {/* Founder signature */}
            <motion.div
              variants={fadeUp}
              className="mt-10 flex items-center gap-4"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-xl font-extrabold text-primary ring-2 ring-primary/20">
                RS
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">Rohan Sharma</p>
                <p className="text-xs text-muted-foreground">Founder & Head Coach, Club 7 Fitness</p>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: Visual card stack ── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col gap-5"
          >
            {/* Year badge */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary text-lg font-extrabold text-primary-foreground">
                '12
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">Est. 2012</p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">
                  Founded in Roorkee with a single training floor and a big idea.
                </p>
              </div>
            </motion.div>

            {/* Pillar cards */}
            {PILLARS.map((p) => (
              <motion.div
                key={p.title}
                variants={fadeUp}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <p.Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{p.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              </motion.div>
            ))}

            {/* Pull quote */}
            <motion.blockquote
              variants={fadeUp}
              className="rounded-2xl border border-primary/30 bg-primary/5 p-6"
            >
              <p className="text-sm font-medium italic leading-relaxed text-foreground">
                "Elite training shouldn't be a privilege. If you have the drive to show up,
                we have everything you need to go further than you thought possible."
              </p>
              <footer className="mt-3 text-xs font-semibold text-primary">
                — Rohan Sharma, Founder
              </footer>
            </motion.blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}