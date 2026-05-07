import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fadeUp, stagger } from "@/utils/motion";

/* ─────────────────────────────────────────────
   Data (like your PROGRAMS array)
───────────────────────────────────────────── */

const FAQS = [
  {
    q: "Do I need experience to join Club 7?",
    a: "No, we welcome beginners and professionals. Our trainers guide you from day one.",
  },
  {
    q: "Can I cancel my membership anytime?",
    a: "Yes, you can cancel with no hidden charges. Just give prior notice.",
  },
  {
    q: "Do you provide personal trainers?",
    a: "Yes, certified trainers are available for personalized programs.",
  },
  {
    q: "What are your gym timings?",
    a: "We are open 5 AM to 11 PM on weekdays and reduced hours on weekends.",
  },
  {
    q: "Do you provide diet plans?",
    a: "Yes, we offer nutrition guidance and customized diet plans.",
  },
];

/* ─────────────────────────────────────────────
   Reusable Item Component
───────────────────────────────────────────── */

type FAQItemProps = {
  q: string;
  a: string;
};

function FAQItem({ q, a }: FAQItemProps) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      variants={fadeUp}
      className="rounded-xl border border-border bg-card px-5 shadow-soft"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 text-left"
      >
        <span className="text-sm font-semibold text-foreground">{q}</span>

        <ChevronDown
          className={`h-5 w-5 text-primary transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm text-muted-foreground">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Main Section (LIKE YOUR PROGRAMS)
───────────────────────────────────────────── */

export function FAQSection() {
  return (
    <section className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            FAQ
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
        </div>

        {/* FAQ List */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 space-y-4"
        >
          {FAQS.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}