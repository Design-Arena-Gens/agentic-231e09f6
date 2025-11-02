"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import HeroScene from "./hero-scene";
import { gsap } from "gsap";

const sparkles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  delay: Math.random() * 3,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`
}));

export default function Hero() {
  const headlineRef = useRef(null);
  const subheadRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        headlineRef.current?.querySelectorAll("span"),
        { yPercent: 140, rotateX: 45, opacity: 0, skewY: 10 },
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          skewY: 0,
          duration: 1.1,
          stagger: 0.12
        }
      )
        .fromTo(
          subheadRef.current,
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          "-=0.4"
        )
        .fromTo(
          ctaRef.current?.children,
          { autoAlpha: 0, y: 40 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1
          },
          "-=0.5"
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative flex min-h-[90vh] w-full flex-col overflow-hidden pt-24">
      <HeroScene />
      <div className="grid-overlay" />
      <div className="noise" />
      <div className="container relative z-10 mx-auto flex flex-1 flex-col justify-center pb-24 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl space-y-10"
        >
          <div
            ref={headlineRef}
            className="overflow-hidden text-balance text-5xl font-medium leading-tight md:text-6xl lg:text-7xl"
          >
            {["Orchestrate AI", "Marketing That", "Learns In Real Time"].map(
              (line) => (
                <div key={line} className="flex overflow-hidden">
                  <span className="bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
                    {line}
                  </span>
                </div>
              )
            )}
          </div>
          <p
            ref={subheadRef}
            className="max-w-2xl text-lg text-foreground/70 md:text-xl"
          >
            Echelon synthesizes every signal across your funnel, predicts the
            next best action, and deploys performance creative in seconds.
            Built for revenue leaders who expect more than dashboards.
          </p>
          <div ref={ctaRef} className="flex flex-wrap items-center gap-5">
            <Button size="lg">Book an Intelligence Demo</Button>
            <Button variant="ghost" size="lg">
              Explore the Platform
            </Button>
            <div className="flex items-center space-x-3 text-sm text-foreground/50">
              <div className="flex">
                {[...Array(4)].map((_, i) => (
                  <span
                    key={i}
                    className="relative -ml-2 h-8 w-8 rounded-full border border-white/10 bg-white/10 first:ml-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, rgba(255,255,255,0.25), rgba(255,255,255,0.05))"
                    }}
                  />
                ))}
              </div>
              <span>Trusted by GTM teams at Series B+ ventures</span>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {sparkles.map((sparkle) => (
          <motion.span
            key={sparkle.id}
            className="absolute h-1 w-1 rounded-full bg-white/80"
            style={{ left: sparkle.left, top: sparkle.top }}
            animate={{
              scale: [0.4, 1.4, 0.4],
              opacity: [0.2, 0.9, 0.2]
            }}
            transition={{
              duration: 3 + sparkle.delay,
              repeat: Infinity,
              ease: "easeInOut",
              delay: sparkle.delay
            }}
          />
        ))}
      </div>
    </section>
  );
}
