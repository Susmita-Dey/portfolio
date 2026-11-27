"use client";

import React, { useEffect, useState } from "react";

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export default function TableOfContents({
  headings,
}: {
  headings: TocHeading[];
}) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || "");

  useEffect(() => {
    if (headings.length === 0) return;

    let rafId: number | null = null;

    const updateActiveHeading = () => {
      rafId = null;
      const scrollOffset = 150;
      let currentId = headings[0]?.id || "";

      for (const heading of headings) {
        const el = document.getElementById(heading.id);
        if (!el) continue;
        const { top } = el.getBoundingClientRect();
        if (top <= scrollOffset) {
          currentId = heading.id;
        } else {
          break;
        }
      }

      // If scrolled to the very bottom of the page, highlight the last heading
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        currentId = headings[headings.length - 1]?.id || currentId;
      }

      setActiveId(currentId);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateActiveHeading);
      }
    };

    updateActiveHeading();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <aside
      aria-label="Table of contents"
      className="hidden xl:block sticky top-28 self-start max-h-[calc(100vh-8rem)] overflow-y-auto toc-scrollbar rounded-2xl border border-black/10 dark:border-white/10 bg-neutral-50/80 dark:bg-white/[0.03] p-4"
    >
      <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-3 px-2">
        On This Page
      </p>
      <nav>
        <ul className="space-y-1 border-l border-black/10 dark:border-white/10 text-sm">
          {headings.map((heading) => {
            const isActive = activeId === heading.id;
            return (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById(heading.id);
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth", block: "start" });
                      setActiveId(heading.id);
                      window.history.replaceState(null, "", `#${heading.id}`);
                    }
                  }}
                  className={`block py-1.5 pr-2.5 rounded-r-lg transition-all duration-200 border-l-2 -ml-px leading-snug ${
                    heading.level === 3 ? "pl-5 text-xs" : "pl-3 text-[13px]"
                  } ${
                    isActive
                      ? "border-primary dark:border-purple-400 text-primary dark:text-purple-300 font-semibold bg-primary/10 dark:bg-purple-500/20"
                      : "border-transparent text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-neutral-100 hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
