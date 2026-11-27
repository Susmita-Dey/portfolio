"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const highlights = [
  {
    title: "Based in India",
    accent: "Global Mindset.",
    description: "Bringing world-class engineering standards to teams worldwide.",
  },
  {
    title: "Fueled by Coffee & Code",
    accent: "Pixel-Perfect Craft.",
    description: "Shipping fast web, mobile, and Agentic AI products that convert.",
  },
  {
    title: "Open Source Advocate",
    accent: "Building in Public.",
    description: "Mentoring 25+ developers and giving back to the tech community.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-[#030712] transition-colors duration-500 selection:bg-primary selection:text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-28 md:pt-36 pb-24 space-y-16">
        {/* Hero & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary font-semibold">
              About Me
            </p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-black dark:text-white leading-[1.05]">
              Meet{" "}
              <span className="font-signature font-semibold text-primary text-6xl md:text-8xl tracking-normal">
                Susmita.
              </span>
            </h1>
            <p className="text-xl md:text-2xl font-medium text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-2xl">
              I don&apos;t just write code — I design and engineer digital
              experiences{" "}
              <span className="text-primary font-serif italic font-normal text-2xl md:text-3xl">
                that convert.
              </span>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {highlights.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.1 * (idx + 1) }}
                  className="rounded-2xl border border-black/10 dark:border-white/10 bg-neutral-50/80 dark:bg-white/[0.03] p-5 hover:border-primary/40 transition-colors"
                >
                  <p className="text-xs font-mono text-primary font-semibold mb-1">
                    0{idx + 1}
                  </p>
                  <h2 className="font-bold text-base text-black dark:text-white">
                    {item.title}
                  </h2>
                  <p className="text-xs font-medium text-primary/90 dark:text-purple-300 mb-2">
                    {item.accent}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-snug">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 relative h-[380px] sm:h-[440px] rounded-[2rem] overflow-hidden shadow-2xl border border-black/10 dark:border-white/10"
          >
            <Image
              src="/Professional Portrait on a Modern Sofa.png"
              alt="Susmita Dey"
              fill
              className="object-cover object-top"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          </motion.div>
        </div>

        {/* Education & Hobbies Bento */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-neutral-100/50 dark:bg-neutral-900/30 backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-[2rem] p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl font-bold text-black dark:text-white mb-6">
              Education
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-800/40">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-primary mb-2" />
                <h3 className="font-bold text-black dark:text-white">
                  Techno Main Salt Lake
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  Masters (2023 – 2025)
                </p>
              </div>
              <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-800/40">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-500 mb-2" />
                <h3 className="font-bold text-black dark:text-white">
                  Kalyani Mahavidyalaya
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  Graduation (2020 – 2023)
                </p>
              </div>
              <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-800/40">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-neutral-500 mb-2" />
                <h3 className="font-bold text-black dark:text-white">
                  Convent of Jesus and Mary
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  Class KG – XII
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-1 bg-gradient-to-br from-primary/90 to-blue-700/90 rounded-[2rem] p-8 md:p-10 text-white flex flex-col justify-between shadow-[0_0_40px_rgba(99,102,241,0.2)]">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Beyond Code
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {[
                "Watching Movies",
                "Reading Books",
                "Writing Poems",
                "Digital Painting",
              ].map((hobby) => (
                <span
                  key={hobby}
                  className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full font-medium text-sm hover:bg-white hover:text-black transition-colors cursor-default"
                >
                  {hobby}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Conversion CTA */}
        <div className="rounded-[2rem] border border-black/10 dark:border-white/10 bg-neutral-100/60 dark:bg-neutral-900/50 p-8 md:p-10 text-center flex flex-col items-center gap-4">
          <h2 className="text-2xl md:text-3xl font-bold text-black dark:text-white">
            Want to build something remarkable together?
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-xl">
            I&apos;m open to full-time engineering roles and select freelance
            projects worldwide.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <Link
              href="/contact"
              className="px-7 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition-colors"
            >
              Get in Touch
            </Link>
            <a
              href="https://cal.com/susmitadey"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 rounded-full border border-black/20 dark:border-white/20 font-semibold hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              Book a 15-min Call
            </a>
            <Link
              href="/work"
              className="px-7 py-3 rounded-full border border-black/20 dark:border-white/20 font-semibold hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              Explore My Work
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
