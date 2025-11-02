"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const testimonials = [
  {
    quote:
      "Our revenue pod runs daily on Echelon. Campaigns adapt before we can even brief them, and we can finally answer the CFO in real time.",
    name: "Elena Navarro",
    role: "Chief Growth Officer, Stratus Labs",
    metric: "+41% enterprise pipeline velocity"
  },
  {
    quote:
      "The motion studio feels like magic. The AI understands our brand language and pushes creative into market faster than any agency ever could.",
    name: "Marcus Hill",
    role: "VP Brand & Creative, Modeverse",
    metric: "6 hours → 15 minutes creative turnaround"
  },
  {
    quote:
      "We replaced five disconnected dashboards with a single intelligence mesh. GTM, product and finance finally make decisions from the same source.",
    name: "Priya Chandra",
    role: "Head of Marketing Ops, ArrayScale",
    metric: "97% cross-functional adoption"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="reveal-section container mx-auto space-y-14 py-24">
      <div className="space-y-5">
        <p className="text-sm uppercase tracking-[0.3em] text-foreground/40">
          Signals From Partners
        </p>
        <h2 className="text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
          Momentum shared by the teams rewriting their markets.
        </h2>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
          >
            <Card className="relative flex h-full flex-col justify-between space-y-6 p-10">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <p className="text-lg leading-relaxed text-foreground/70">
                “{item.quote}”
              </p>
              <div className="space-y-1 text-sm text-foreground/60">
                <p className="font-medium text-foreground/80">{item.name}</p>
                <p>{item.role}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                  {item.metric}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
