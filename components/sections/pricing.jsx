"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Check, Sparkle, Zap } from "lucide-react";

const tiers = [
  {
    name: "Ascend",
    price: "Request Access",
    badge: "Series A - B Teams",
    description:
      "For marketing teams building their first AI co-pilot. Integrates with core ad platforms and CRM.",
    highlights: [
      "Campaign orchestration assistant",
      "2 AI creative motion pipelines",
      "Adaptive budget automation",
      "Core integrations (HubSpot, Salesforce, Meta, Google)"
    ],
    icon: Sparkle,
    cta: "Configure Your Pilot"
  },
  {
    name: "Apex",
    price: "Talk to Sales",
    badge: "Growth Stage Recommended",
    description:
      "Full-stack AI GTM operating system with custom agent automations and creative studio.",
    highlights: [
      "Unlimited AI motion renders",
      "Dynamic funnel reallocation",
      "Revenue intelligence mesh",
      "Custom playbook automations"
    ],
    icon: Zap,
    featured: true,
    cta: "Design Your AI Mesh"
  }
];

export default function PricingSection() {
  return (
    <section className="reveal-section container mx-auto space-y-14 py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-[0.3em] text-foreground/40">
            Pricing Architecture
          </p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
            Scale sophistication without adding headcount.
          </h2>
          <p className="max-w-2xl text-base text-foreground/60">
            Every tier includes our cinematic motion pipeline, GTM telemetry
            ingestion, and human-in-the-loop guardrails. Choose the model that
            aligns with your revenue stage and AI maturity.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-xs uppercase tracking-[0.3em] text-foreground/40">
          AI-first procurement partner program available
        </div>
      </div>
      <div className="grid gap-10 md:grid-cols-2">
        {tiers.map((tier, index) => {
          const Icon = tier.icon;
          return (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card
                className={`relative flex h-full flex-col justify-between overflow-hidden ${
                  tier.featured
                    ? "border-white/20 bg-white/[0.07] shadow-[0_45px_90px_-50px_rgba(255,255,255,0.7)]"
                    : ""
                }`}
              >
                {tier.featured && (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),rgba(255,255,255,0)_70%)]" />
                )}
                <CardHeader className="relative z-10 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-foreground/40">
                      {tier.badge}
                    </span>
                  </div>
                  <CardTitle className="text-4xl font-semibold text-white">
                    {tier.name}
                  </CardTitle>
                  <CardDescription className="text-base text-foreground/60">
                    {tier.description}
                  </CardDescription>
                  <div className="pt-4 text-sm uppercase tracking-[0.3em] text-foreground/40">
                    {tier.price}
                  </div>
                </CardHeader>
                <CardContent className="relative z-10 space-y-6 pb-8">
                  <ul className="space-y-3 text-sm text-foreground/70">
                    {tier.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <Check className="mt-1 h-4 w-4 text-white/70" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={tier.featured ? "default" : "ghost"}
                    size="lg"
                    className="w-full"
                  >
                    {tier.cta}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
