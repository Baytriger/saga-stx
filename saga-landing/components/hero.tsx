"use client";

import { motion } from "framer-motion";
import { NetworkGraph } from "./network-graph";

export function Hero() {
  return (
    <section id="top" className="bg-dot-grid relative overflow-hidden border-b border-hair">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-orange"
          >
            Stacks ecosystem intelligence
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-5xl"
          >
            Understand Stacks.
            <br />
            Without the digging.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted"
          >
            SAGA connects projects, code, documentation, contracts and
            ecosystem knowledge into one intelligent layer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="/profiles"
              className="focus-ring rounded-md bg-orange px-6 py-3 font-semibold text-[#080B0D] transition-transform hover:scale-[1.02]"
            >
              Explore SAGA
            </a>
            <a
              href="#ask-saga"
              className="focus-ring rounded-md border border-hair px-6 py-3 font-semibold text-ink transition-colors hover:border-orange"
            >
              Ask SAGA →
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <NetworkGraph />
        </motion.div>
      </div>
    </section>
  );
}
