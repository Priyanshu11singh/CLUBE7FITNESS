import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Flame,
  Dumbbell,
  Heart,
  Zap,
  Star,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Equipment } from "@/components/sections/Equipment";
import { Programs } from "@/components/sections/Programs";
import { CTA } from "@/components/sections/CTA";
import { fadeUp, stagger } from "@/utils/motion";
import { GallerySection } from "@/components/sections/GallerySection";
import { CoachingSupport } from "@/components/sections/CoachingSupport";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Equipment — Club 7 Fitness" },
      {
        name: "description",
        content:
          "Explore Club 7 Fitness equipment and training programs — weight training, cardio, personal training, fat loss, and muscle gain.",
      },
      { property: "og:title", content: "Services & Equipment — Club 7 Fitness" },
      {
        property: "og:description",
        content: "Premium equipment and expert programs designed around your goals.",
      },
    ],
  }),
  component: ServicesPage,
});

/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */

const MEMBERSHIPS = [
  {
    tier: "Classic",
    price: "₹1,499",
    period: "/mo",
    highlight: false,
    desc: "Everything you need to get started.",
    perks: [
      "Full gym floor access",
      "2 group classes/week",
      "Locker & shower facilities",
      "Members app access",
    ],
  },
  {
    tier: "Performance",
    price: "₹2,799",
    period: "/mo",
    highlight: true,
    desc: "The most popular plan for serious members.",
    perks: [
      "Everything in Classic",
      "Unlimited group classes",
      "1 PT session/month",
      "Recovery suite access",
      "Quarterly progress review",
    ],
  },
  {
    tier: "Elite",
    price: "₹4,999",
    period: "/mo",
    highlight: false,
    desc: "Maximum coaching, maximum results.",
    perks: [
      "Everything in Performance",
      "4 PT sessions/month",
      "Nutrition coaching",
      "AI-assisted programming",
      "VIP locker & towel service",
      "2 guest passes/month",
    ],
  },
];

const SCHEDULE = [
  {
    day: "Monday",
    classes: [
      { time: "6:00 AM", name: "Power HIIT", trainer: "Coach Arjun", duration: "45 min", Icon: Flame, color: "text-orange-500 bg-orange-500/10" },
      { time: "9:00 AM", name: "Yoga Flow", trainer: "Coach Meera", duration: "60 min", Icon: Heart, color: "text-teal-500 bg-teal-500/10" },
      { time: "6:00 PM", name: "Strength Circuit", trainer: "Coach Rahul", duration: "50 min", Icon: Dumbbell, color: "text-blue-500 bg-blue-500/10" },
    ],
  },
  {
    day: "Tuesday",
    classes: [
      { time: "7:00 AM", name: "Spin Class", trainer: "Coach Priya", duration: "45 min", Icon: Zap, color: "text-purple-500 bg-purple-500/10" },
      { time: "12:00 PM", name: "Core & Abs", trainer: "Coach Arjun", duration: "30 min", Icon: Flame, color: "text-orange-500 bg-orange-500/10" },
      { time: "7:00 PM", name: "Boxing Bootcamp", trainer: "Coach Vikram", duration: "60 min", Icon: Zap, color: "text-rose-500 bg-rose-500/10" },
    ],
  },
  {
    day: "Wednesday",
    classes: [
      { time: "6:00 AM", name: "Power HIIT", trainer: "Coach Arjun", duration: "45 min", Icon: Flame, color: "text-orange-500 bg-orange-500/10" },
      { time: "10:00 AM", name: "Pilates", trainer: "Coach Meera", duration: "55 min", Icon: Heart, color: "text-teal-500 bg-teal-500/10" },
      { time: "5:30 PM", name: "Olympic Lifting", trainer: "Coach Rahul", duration: "60 min", Icon: Dumbbell, color: "text-blue-500 bg-blue-500/10" },
    ],
  },
  {
    day: "Thursday",
    classes: [
      { time: "7:00 AM", name: "Spin Class", trainer: "Coach Priya", duration: "45 min", Icon: Zap, color: "text-purple-500 bg-purple-500/10" },
      { time: "1:00 PM", name: "Yoga Flow", trainer: "Coach Meera", duration: "60 min", Icon: Heart, color: "text-teal-500 bg-teal-500/10" },
      { time: "7:00 PM", name: "Strength Circuit", trainer: "Coach Rahul", duration: "50 min", Icon: Dumbbell, color: "text-blue-500 bg-blue-500/10" },
    ],
  },
  {
    day: "Friday",
    classes: [
      { time: "6:00 AM", name: "Power HIIT", trainer: "Coach Arjun", duration: "45 min", Icon: Flame, color: "text-orange-500 bg-orange-500/10" },
      { time: "9:00 AM", name: "Core & Abs", trainer: "Coach Priya", duration: "30 min", Icon: Flame, color: "text-orange-500 bg-orange-500/10" },
      { time: "6:30 PM", name: "Boxing Bootcamp", trainer: "Coach Vikram", duration: "60 min", Icon: Zap, color: "text-rose-500 bg-rose-500/10" },
    ],
  },
  {
    day: "Saturday",
    classes: [
      { time: "7:00 AM", name: "Weekend Warrior HIIT", trainer: "Coach Arjun", duration: "60 min", Icon: Flame, color: "text-orange-500 bg-orange-500/10" },
      { time: "9:30 AM", name: "Spin Endurance", trainer: "Coach Priya", duration: "60 min", Icon: Zap, color: "text-purple-500 bg-purple-500/10" },
      { time: "11:00 AM", name: "Yoga & Stretch", trainer: "Coach Meera", duration: "75 min", Icon: Heart, color: "text-teal-500 bg-teal-500/10" },
    ],
  },
  {
    day: "Sunday",
    classes: [
      { time: "8:00 AM", name: "Recovery Yoga", trainer: "Coach Meera", duration: "60 min", Icon: Heart, color: "text-teal-500 bg-teal-500/10" },
      { time: "10:00 AM", name: "Open Strength", trainer: "Coach Rahul", duration: "60 min", Icon: Dumbbell, color: "text-blue-500 bg-blue-500/10" },
    ],
  },
];

const FAQS = [
  {
    q: "Do I need any experience to join Club 7?",
    a: "Absolutely not. We welcome members of all fitness levels — from complete beginners to competitive athletes. Our coaches will assess your current level during your onboarding session and design a plan that fits you perfectly.",
  },
  {
    q: "Can I freeze or cancel my membership?",
    a: "Yes. All memberships can be frozen for up to 2 months per year (medical or personal reasons). Cancellations require 30 days' notice. There are no hidden penalties or lock-in contracts.",
  },
  {
    q: "What's included in a Personal Training session?",
    a: "Every PT session is 60 minutes and includes a warm-up, goal-specific programming, form coaching, and a cool-down. Your trainer will also update your progress tracking after every session.",
  },
  {
    q: "Are group classes included in all memberships?",
    a: "Classic members get 2 group classes per week. Performance and Elite members get unlimited group class access across all formats — HIIT, yoga, spin, boxing, and more.",
  },
  {
    q: "Is parking available?",
    a: "Yes — we have free covered parking for over 200 vehicles directly adjacent to the facility. Bike racks and a secure locker room are also available.",
  },
  {
    q: "Do you offer nutrition coaching?",
    a: "Nutrition coaching is included in the Elite plan and can be added as an à la carte service on any other plan. Our certified nutritionists build personalised meal plans aligned with your training goals.",
  },
  {
    q: "What are your opening hours?",
    a: "We're open Monday to Friday 5:00 AM – 11:00 PM, Saturday 6:00 AM – 10:00 PM, and Sunday 7:00 AM – 9:00 PM. The facility remains staffed and fully operational throughout all hours.",
  },
];

/* ─────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────── */

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-sm font-semibold text-foreground">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="faq-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */

function ServicesPage() {
  const [activeDay, setActiveDay] = useState("Monday");
  const activeSchedule = SCHEDULE.find((s) => s.day === activeDay)!;

  return (
    <>
      {/* ================= HERO ================= */}
      <PageHero
        eyebrow="Services"
        title={
          <>
            Premium equipment.
            <br />
            <span className="text-primary">Programs that work.</span>
          </>
        }
        subtitle="From cardio to strength, every machine and every program is curated for performance."
      />

      {/* ================= EQUIPMENT ================= */}
      <Equipment />

      {/* ================= PROGRAMS ================= */}
      <Programs />
      <CoachingSupport />

      <GallerySection />


      {/* ═══════════════ FAQ ═══════════════ */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              FAQ
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Questions answered
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Everything you need to know before you walk through our doors.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="rounded-2xl border border-border bg-card px-8 shadow-soft"
          >
            {FAQS.map((faq) => (
              <FAQItem key={faq.q} {...faq} />
            ))}
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-8 text-center text-sm text-muted-foreground"
          >
            Still have questions?{" "}
            <a href="/contact" className="font-semibold text-primary hover:underline">
              Contact us directly →
            </a>
          </motion.p>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <CTA />
    </>
  );
}