import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/utils/motion";
import {
  Dumbbell,
  Users,
  Apple,
  CheckCircle2,
  Flame,
  Heart,
  Bike,
  Swords,
  Leaf,
  Clock,
  UserCheck,
  BarChart3,
  Salad,
  CalendarCheck,
  ChevronRight,
} from "lucide-react";

/* ─────────────────────────────────────────────
   Personal Training Data
───────────────────────────────────────────── */

const PT_INCLUDES = [
  "60-minute goal-specific session",
  "Structured warm-up & cool-down",
  "Real-time form coaching",
  "Progress logged after every session",
  "Custom program updated weekly",
  "Direct coach chat via members app",
];

const PT_STEPS = [
  {
    Icon: UserCheck,
    step: "01",
    title: "Get Matched",
    desc: "We pair you with a coach based on your goals, schedule, and training style during your free onboarding call.",
  },
  {
    Icon: BarChart3,
    step: "02",
    title: "Get Assessed",
    desc: "Your coach runs a full fitness assessment — strength, mobility, body composition — to build your baseline.",
  },
  {
    Icon: Dumbbell,
    step: "03",
    title: "Get Training",
    desc: "Your personalised program begins. Every session is tracked, every rep is coached, every week is optimised.",
  },
];

/* ─────────────────────────────────────────────
   Group Classes Data
───────────────────────────────────────────── */

const GROUP_CLASSES = [
  {
    Icon: Flame,
    name: "HIIT",
    tag: "High Intensity",
    duration: "45 min",
    level: "All Levels",
    color: "text-orange-500 bg-orange-500/10",
    border: "hover:border-orange-500/40",
    desc: "Short, explosive intervals designed to torch calories, build conditioning, and leave you feeling unstoppable.",
  },
  {
    Icon: Heart,
    name: "Yoga Flow",
    tag: "Mind & Body",
    duration: "60 min",
    level: "Beginner–Intermediate",
    color: "text-teal-500 bg-teal-500/10",
    border: "hover:border-teal-500/40",
    desc: "Dynamic sequences that build flexibility, core strength, and mental clarity — the perfect complement to heavy training.",
  },
  {
    Icon: Bike,
    name: "Spin",
    tag: "Cardio",
    duration: "45 min",
    level: "All Levels",
    color: "text-blue-500 bg-blue-500/10",
    border: "hover:border-blue-500/40",
    desc: "High-energy indoor cycling to driving beats. Build cardiovascular endurance and lower body power.",
  },
  {
    Icon: Dumbbell,
    name: "Boxing",
    tag: "Combat Fitness",
    duration: "60 min",
    level: "All Levels",
    color: "text-rose-500 bg-rose-500/10",
    border: "hover:border-rose-500/40",
    desc: "Bag work, pad drills, and footwork — full-body conditioning wrapped in the most fun workout you'll ever have.",
  },
  {
    Icon: Leaf,
    name: "Pilates",
    tag: "Core & Stability",
    duration: "55 min",
    level: "All Levels",
    color: "text-green-500 bg-green-500/10",
    border: "hover:border-green-500/40",
    desc: "Precision movements targeting deep core muscles. Improve posture, prevent injury, and build functional strength.",
  },
  {
    Icon: Users,
    name: "Strength Circuit",
    tag: "Strength",
    duration: "50 min",
    level: "Intermediate",
    color: "text-purple-500 bg-purple-500/10",
    border: "hover:border-purple-500/40",
    desc: "Station-based strength training in a group setting — competitive energy with personal coaching attention.",
  },
];

/* ─────────────────────────────────────────────
   Nutrition Data
───────────────────────────────────────────── */

const NUTRITION_FEATURES = [
  {
    Icon: Salad,
    title: "Personalised Meal Plans",
    desc: "Built around your training schedule, calorie targets, food preferences, and dietary restrictions — not a generic template.",
  },
  {
    Icon: CalendarCheck,
    title: "Weekly Check-ins",
    desc: "Your nutritionist reviews your progress, adjusts macros, and keeps you accountable every step of the way.",
  },
  {
    Icon: Apple,
    title: "Dietary Support",
    desc: "Vegetarian, vegan, gluten-free, high-protein — we build around your lifestyle, not the other way around.",
  },
  {
    Icon: BarChart3,
    title: "Macro & Calorie Tracking",
    desc: "Learn to understand your body's fuel needs with guided tracking inside the Club 7 Members App.",
  },
];

/* ─────────────────────────────────────────────
   Section Header component
───────────────────────────────────────────── */

function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
}) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="mb-14 text-center"
    >
      <motion.span
        variants={fadeUp}
        className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-primary"
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        variants={fadeUp}
        className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
      >
        {title}{" "}
        <span className="text-primary">{highlight}</span>
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground"
      >
        {subtitle}
      </motion.p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Personal Training Section
───────────────────────────────────────────── */

function PersonalTraining() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="1-on-1 Coaching"
          title="Personal training"
          highlight="that actually works."
          subtitle="Every session is built around you — your goals, your schedule, your pace. No templates, no guesswork."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          {/* Left: What's included */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.h3
              variants={fadeUp}
              className="mb-6 text-lg font-bold text-foreground"
            >
              What's included in every session
            </motion.h3>
            <ul className="space-y-3">
              {PT_INCLUDES.map((item) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-3.5 shadow-soft"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-sm text-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>

            {/* CTA */}
            <motion.a
              variants={fadeUp}
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Book a Free Intro Session
              <ChevronRight className="h-4 w-4" />
            </motion.a>
          </motion.div>

          {/* Right: How it works */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-5"
          >
            <motion.h3
              variants={fadeUp}
              className="mb-6 text-lg font-bold text-foreground"
            >
              How coach matching works
            </motion.h3>
            {PT_STEPS.map((s) => (
              <motion.div
                key={s.step}
                variants={fadeUp}
                className="group flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <s.Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                      Step {s.step}
                    </span>
                  </div>
                  <h4 className="mt-1 text-base font-bold text-foreground">{s.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Group Classes Section
───────────────────────────────────────────── */

function GroupClasses() {
  return (
    <section className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Group Training"
          title="Classes for every"
          highlight="goal & level."
          subtitle="20+ sessions every week across 6 formats. Find your favourite or try them all — included in Performance & Elite plans."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {GROUP_CLASSES.map((cls) => (
            <motion.div
              key={cls.name}
              variants={fadeUp}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:shadow-md ${cls.border}`}
            >
              {/* Top */}
              <div className="flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${cls.color}`}>
                  <cls.Icon className="h-5 w-5" />
                </div>
                <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${cls.color}`}>
                  {cls.tag}
                </span>
              </div>

              {/* Name */}
              <h3 className="mt-4 text-lg font-bold text-foreground">{cls.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cls.desc}</p>

              {/* Meta */}
              <div className="mt-5 flex items-center gap-4 border-t border-border pt-4">
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  {cls.duration}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Users className="h-3.5 w-3.5 text-primary" />
                  {cls.level}
                </span>
              </div>

              {/* Subtle bg watermark */}
              <div className={`pointer-events-none absolute -bottom-6 -right-6 h-24 w-24 rounded-full opacity-[0.07] ${cls.color.split(" ")[1]}`} />
            </motion.div>
          ))}
        </motion.div>

        {/* Schedule note */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-10 text-center text-sm text-muted-foreground"
        >
          Book your spot via the{" "}
          <span className="font-semibold text-primary">Club 7 Members App</span>
          {" "}— classes fill fast.{" "}
          <a href="/services" className="font-semibold text-primary underline underline-offset-2">
            View full schedule →
          </a>
        </motion.p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Nutrition Coaching Section
───────────────────────────────────────────── */

function NutritionCoaching() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left: Content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.span
              variants={fadeUp}
              className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-primary"
            >
              Nutrition coaching
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
            >
              Food is{" "}
              <span className="text-primary">half the work.</span>
            </motion.h2>
            <motion.div
              variants={fadeUp}
              className="mt-5 h-1 w-14 rounded-full bg-primary"
            />
            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-relaxed text-muted-foreground"
            >
              Training without nutrition is like driving with the handbrake on. Our certified
              nutritionists build a plan that fits your life — not the other way around.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-relaxed text-muted-foreground"
            >
              Included in the{" "}
              <span className="font-semibold text-foreground">Elite plan</span>, or available
              as an add-on for ₹1,199/month on any other membership.
            </motion.p>

            <motion.a
              variants={fadeUp}
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Talk to a Nutritionist
              <ChevronRight className="h-4 w-4" />
            </motion.a>
          </motion.div>

          {/* Right: Feature cards */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {NUTRITION_FEATURES.map((f) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/10 text-green-500 transition-colors group-hover:bg-green-500 group-hover:text-white">
                  <f.Icon className="h-5 w-5" />
                </div>
                <h4 className="mt-4 text-sm font-bold text-foreground">{f.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}

            {/* In-house bar callout */}
            <motion.div
              variants={fadeUp}
              className="col-span-full rounded-2xl border border-green-500/20 bg-green-500/5 p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-500/10 text-green-500">
                  <Apple className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">
                    In-house Nutrition Bar
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Fresh smoothies, protein shakes, and post-workout meals — available daily,
                    designed by our nutrition team to complement your training.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Main export — use <CoachingSupport /> 
   to render all three sections together
───────────────────────────────────────────── */

export function CoachingSupport() {
  return (
    <>
      <PersonalTraining />
      <GroupClasses />
      <NutritionCoaching />
    </>
  );
}