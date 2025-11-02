"use client";

import { useEffect, useRef } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
} from "chart.js";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
);

const lineOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      display: false
    },
    y: {
      display: false
    }
  },
  elements: {
    point: {
      radius: 0,
      hitRadius: 0
    }
  },
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      backgroundColor: "rgba(10, 10, 10, 0.8)",
      borderColor: "rgba(255,255,255,0.15)",
      borderWidth: 1,
      titleColor: "#fff",
      bodyColor: "#dcdcdc",
      padding: 12,
      displayColors: false
    }
  }
};

const metrics = [
  {
    title: "Pipeline Velocity",
    value: "+38%",
    delta: "QoQ",
    border: "from-white/10 to-white/0",
    dataset: Array.from({ length: 24 }, (_, i) =>
      Math.sin(i / 2.8) * 7 + 30 + Math.random() * 4
    )
  },
  {
    title: "Creative Iterations Reduced",
    value: "4.5x",
    delta: "per campaign",
    border: "from-white/5 to-white/0",
    dataset: Array.from({ length: 24 }, (_, i) =>
      Math.cos(i / 3) * 6 + 20 + Math.random() * 3
    )
  },
  {
    title: "AI Spend Optimization",
    value: "22%",
    delta: "Media ROI Gain",
    border: "from-white/15 to-transparent",
    dataset: Array.from({ length: 24 }, (_, i) =>
      Math.sin(i / 4) * 5 + 25 + Math.random() * 5
    )
  }
];

function MetricCard({ title, value, delta, dataset, border }) {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = chartRef.current;
    if (chart) {
      chart.update();
    }
  }, []);

  const data = {
    labels: dataset.map((_, index) => index + 1),
    datasets: [
      {
        data: dataset,
        borderColor: "rgba(255,255,255,0.75)",
        backgroundColor: "rgba(255,255,255,0.08)",
        tension: 0.4,
        fill: true
      }
    ]
  };

  return (
    <Card className="relative flex flex-col overflow-hidden">
      <div
        className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${border}`}
      />
      <div className="flex items-baseline justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-foreground/40">
            {title}
          </p>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-4xl font-semibold text-white">{value}</span>
            <span className="text-xs uppercase tracking-[0.2em] text-foreground/40">
              {delta}
            </span>
          </div>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-widest text-foreground/40">
          Real Time
        </span>
      </div>
      <div className="mt-6 h-44 w-full overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-3">
        <Line ref={chartRef} options={lineOptions} data={data} />
      </div>
    </Card>
  );
}

export default function MetricsSection() {
  return (
    <section className="reveal-section container mx-auto space-y-14 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="grid gap-6 md:grid-cols-[1.2fr_1fr]"
      >
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-foreground/40">
            Live Intelligence Surface
          </p>
          <h2 className="text-3xl font-semibold md:text-4xl lg:text-5xl">
            Quantify impact the moment creative and spend align.
          </h2>
          <p className="max-w-xl text-base text-foreground/60">
            Every metric in Echelon updates as your campaigns breathe. AI agents
            watch performance drift and course-correct with precision, giving
            operators telepathic insight into the state of revenue.
          </p>
        </div>
        <div className="glassy relative overflow-hidden rounded-3xl border border-white/5 p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_70%)]" />
          <div className="relative space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-sm uppercase tracking-[0.3em] text-foreground/40">
                Momentum Index
              </span>
              <span className="text-sm text-foreground/60">
                Synced 4 seconds ago
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-5xl font-semibold text-white">91.4</h3>
              <p className="text-sm text-foreground/60">
                Composite AI score blending spend, creative resonance, and
                buyer intent telemetry.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm text-foreground/60">
              <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-foreground/40">
                  Immediacy
                </p>
                <p className="mt-3 text-2xl font-semibold text-white">98</p>
              </div>
              <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-foreground/40">
                  Resonance
                </p>
                <p className="mt-3 text-2xl font-semibold text-white">87</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, staggerChildren: 0.16 }
          }
        }}
        className="grid gap-6 md:grid-cols-3"
      >
        {metrics.map((metric) => (
          <motion.div
            key={metric.title}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
            }}
          >
            <MetricCard {...metric} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
