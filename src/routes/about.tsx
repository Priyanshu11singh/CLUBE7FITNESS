import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Target, Eye, Award,
  Dumbbell, Flame, Heart,
  ShieldCheck, Star, TrendingUp, Users,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Trainers } from "@/components/sections/Trainers";
import { useCounter } from "@/hooks/useCounter";
import { fadeUp, stagger } from "@/utils/motion";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTA } from "@/components/sections/CTA";
import { FoundingStory } from "@/components/sections/FoundingStory";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Club 7 Fitness" },
      { name: "description", content: "Discover Club 7 Fitness — our mission, vision, and the team of expert coaches behind your transformation." },
      { property: "og:title", content: "About — Club 7 Fitness" },
      { property: "og:description", content: "Our mission, vision, and team behind your transformation." },
    ],
  }),
  component: AboutPage,
});

/* ── Data ── */

const ACHIEVEMENTS = [
  { end: 12000, suffix: "+", label: "Lives Transformed" },
  { end: 12,    suffix: "",  label: "Years in Business" },
  { end: 45,    suffix: "+", label: "Certified Coaches" },
  { end: 98,    suffix: "%", label: "Member Satisfaction" },
];

const PILLARS = [
  { Icon: Target, title: "Our Mission", text: "Empower every member to become the strongest, healthiest version of themselves through expert coaching, science-backed programming, and world-class facilities." },
  { Icon: Eye,    title: "Our Vision",  text: "Be the most trusted fitness destination in the region — where results, community, and quality converge to redefine what a gym can be." },
  { Icon: Award,  title: "Our Values",  text: "Discipline, integrity, and relentless progress. Every workout, every coach, every member upholds these standards without compromise." },
];

const DIFFERENTIATORS = [
  { Icon: Dumbbell,   title: "Premium Equipment",    desc: "Over 400 pieces of commercial-grade equipment updated every 3 years — zero compromises on quality." },
  { Icon: Flame,      title: "Signature Programs",   desc: "Science-backed programs built around your specific goal: fat loss, muscle gain, athletic performance, or longevity." },
  { Icon: Heart,      title: "Recovery First",       desc: "Dedicated recovery suites with infrared saunas, cryotherapy pods, and massage facilities — because rest is training too." },
  { Icon: ShieldCheck, title: "Certified Expertise", desc: "Every coach holds at least two nationally recognised certifications and undergoes quarterly continuing education." },
  { Icon: Users,      title: "Real Community",       desc: "From group challenges to member socials, Club 7 is a place where lifelong friendships and accountability are forged." },
  { Icon: TrendingUp, title: "Data-Driven Results",  desc: "Regular body composition checks, strength benchmarks, and personalised progress reports keep you on the fastest path forward." },
];

const TESTIMONIALS = [
  { quote: "I've been to a dozen gyms. Club 7 is the first one that actually cared about my goals, not just my membership fee.", name: "Rohan M.",   role: "Member since 2019", rating: 5 },
  { quote: "Lost 22 kg in six months with the guidance of Coach Priya. The coaches here don't just train you — they teach you.",  name: "Ananya S.", role: "Member since 2021", rating: 5 },
  { quote: "The recovery suites alone are worth the membership. Infrared sauna after leg day is life-changing.",                  name: "Karthik R.", role: "Member since 2022", rating: 5 },
];

/* ── Sub-components ── */

function Achievement({ end, suffix, label }: (typeof ACHIEVEMENTS)[number]) {
  const { ref, value } = useCounter(end);
  return (
    <div className="text-center">
      <div className="flex items-baseline justify-center text-4xl font-extrabold text-foreground sm:text-6xl">
        <span ref={ref}>{value.toLocaleString()}</span>
        <span className="text-primary">{suffix}</span>
      </div>
      <div className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
    </div>
  );
}

/* ── Page ── */

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <PageHero
        eyebrow="Who we are"
        title={<>Built for athletes,<br /><span className="text-primary">powered by passion</span></>}
        subtitle="A premium fitness club where every detail — from equipment to coaching — is engineered around your progress."
      />

      <FoundingStory />

      {/* MISSION / VISION / VALUES */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid gap-6 md:grid-cols-3">
            {PILLARS.map((c) => (
              <motion.div key={c.title} variants={fadeUp} className="group rounded-2xl border border-border bg-card p-8 shadow-soft transition-shadow hover:shadow-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <c.Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-foreground">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <AboutPreview />

      {/* WHY CLUB 7 */}
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Why us</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Everything you need. Nothing you don't.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">Club 7 isn't just a gym. It's a complete performance ecosystem built for real people with real goals.</p>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIATORS.map((d) => (
              <motion.div key={d.title} variants={fadeUp} className="group flex gap-4 rounded-xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-md">
                <div className="shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <d.Icon className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">{d.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{d.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">By the numbers</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">A track record of results</h2>
          </motion.div>
          <div className="mt-14 grid grid-cols-2 gap-10 md:grid-cols-4">
            {ACHIEVEMENTS.map((a) => <Achievement key={a.label} {...a} />)}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Member stories</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Real people. Real results.</h2>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <motion.div key={t.name} variants={fadeUp} className="flex flex-col justify-between rounded-2xl border border-border bg-card p-8 shadow-soft">
                <div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{t.name[0]}</div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTA />

      <Trainers />

      <FAQSection />

      {/* CTA BANNER */}
      <section className="bg-primary py-20">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl">Your transformation starts today.</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-primary-foreground/80">
            Join 12,000+ members who chose Club 7 Fitness as the place where goals become reality. First session is on us.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/contact" className="inline-flex items-center rounded-xl bg-primary-foreground px-8 py-3 text-sm font-bold text-primary transition-opacity hover:opacity-90">
              Claim Free Session
            </a>
            <a href="/programs" className="inline-flex items-center rounded-xl border border-primary-foreground/40 px-8 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10">
              Explore Programs
            </a>
          </div>
        </motion.div>
      </section>
    </>
  );
}