"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Workflow, Radar, Sparkles } from "lucide-react";

const features = [
  {
    title: "Generative Campaign Orchestration",
    description:
      "Spin up entire campaign architectures in minutes—audiences, placements, copy, and creative generated with contextual intelligence.",
    icon: BrainCircuit,
    points: [
      "AI briefs distilled from your CRM, product, and pipeline signals",
      "Automated variant testing with self-optimizing targets",
      "Creative rendered in our neural motion system"
    ]
  },
  {
    title: "Revenue Intelligence Mesh",
    description:
      "Fuse product, marketing, and sales telemetry to score pipeline velocity and surface moments of high conversion probability.",
    icon: Radar,
    points: [
      "Predictive scoring on accounts, journeys, and creators",
      "Scenario modeling with hourly forecasts",
      "Anomaly detection that triggers workflows when momentum drops"
    ]
  },
  {
    title: "Autonomous GTM Workflows",
    description:
      "Deploy automations that shift spend, refresh assets, and activate plays the second reality changes.",
    icon: Workflow,
    points: [
      "Guardrails ensure spend policy compliance automatically",
      "Adaptive messaging banners across channels with one command",
      "Collaborative review layer with AI summarization"
    ]
  },
  {
    title: "Creative Motion Studio",
    description:
      "Generate cinematic motion content trained on your brand system in under 90 seconds.",
    icon: Sparkles,
    points: [
      "Blend 3D, live action, and graphic assets with neural compositing",
      "Render-ready exports for web, paid, and live campaigns",
      "Human-in-the-loop approvals with version history"
    ]
  }
];

export default function FeaturesSection() {
  return (
    <section className="reveal-section container mx-auto space-y-14 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl space-y-4"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-foreground/40">
          Platform Operating System
        </p>
        <h2 className="text-3xl font-semibold text-foreground md:text-4xl lg:text-5xl">
          Intelligence that choreographs your entire go-to-market rhythm.
        </h2>
      </motion.div>
      <div className="grid gap-8 md:grid-cols-2">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.12 }}
            >
              <Card className="relative overflow-hidden">
                <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/[0.05] blur-3xl" />
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                    <Icon className="h-6 w-6 text-white/80" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-foreground/60">
                    {feature.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1 h-2 w-2 rounded-full bg-white/60" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
