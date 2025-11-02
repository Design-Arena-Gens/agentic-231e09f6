"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const links = [
  {
    title: "Product",
    items: ["Platform", "Automations", "Creative Studio", "Security"]
  },
  {
    title: "Company",
    items: ["About", "Careers", "Press", "Legal"]
  },
  {
    title: "Resources",
    items: ["Documentation", "API", "Case Studies", "Support"]
  }
];

export default function Footer() {
  return (
    <footer className="reveal-section relative border-t border-white/10 bg-black py-16">
      <div className="container mx-auto grid gap-12 md:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h3 className="text-2xl font-semibold text-white">
            Echelon AI Marketing Platform
          </h3>
          <p className="max-w-lg text-sm text-foreground/60">
            Precision-engineered for revenue leaders who orchestrate growth with
            intelligence. Built in San Francisco, deployed globally.
          </p>
          <div className="flex flex-col gap-3 text-sm text-foreground/50 md:flex-row md:items-center md:gap-6">
            <span>Join the weekly field report for GTM operators.</span>
            <Button variant="gradient" size="lg">
              Subscribe
            </Button>
          </div>
        </motion.div>
        <div className="grid gap-8 md:grid-cols-3">
          {links.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="space-y-4 text-sm text-foreground/60"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
                {group.title}
              </p>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="hover:text-foreground/40">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="container mx-auto mt-12 flex flex-col gap-2 border-t border-white/5 pt-6 text-xs text-foreground/40 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} Echelon Industries. All rights reserved.</span>
        <div className="flex gap-4">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Responsible AI</span>
        </div>
      </div>
    </footer>
  );
}
