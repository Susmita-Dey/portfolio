"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

interface CommandItem {
  id: string;
  label: string;
  section: "Navigation" | "Actions" | "Connect";
  keywords?: string;
  onSelect: () => void;
}

const EASTER_EGG_OUTPUT: Record<string, string[]> = {
  "cat skills.txt": [
    "Frontend   : Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Three.js",
    "Mobile     : React Native, Expo, Cross-Platform iOS & Android",
    "Backend/AI : Node.js, Python, Django, GraphQL, Sanity, Agentic AI Workflows",
    "Design     : Figma, UI/UX Systems, Design Tokens, Prototyping",
  ],
  whoami: [
    "Susmita Dey — Full-Stack Developer, Mobile Builder, UI/UX Designer & Agentic AI Engineer.",
    "5+ Internships | 10+ Clients Served | 25+ Developers Mentored.",
  ],
  help: [
    "Try typing: cat skills.txt | whoami | hire",
  ],
  hire: [
    "Let's build something awesome! Press Enter on 'Book a 15-min Discovery Call' or visit /contact.",
  ],
};

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: "home",
        label: "Go to Home",
        section: "Navigation",
        keywords: "index landing main",
        onSelect: () => router.push("/"),
      },
      {
        id: "work",
        label: "View Work & Case Studies",
        section: "Navigation",
        keywords: "projects portfolio case studies",
        onSelect: () => router.push("/work"),
      },
      {
        id: "services",
        label: "Explore Services",
        section: "Navigation",
        keywords: "web mobile ui ux agentic ai",
        onSelect: () => router.push("/services"),
      },
      {
        id: "blogs",
        label: "Read Tech Blogs",
        section: "Navigation",
        keywords: "articles writing hashnode",
        onSelect: () => router.push("/blogs"),
      },
      {
        id: "about",
        label: "About Susmita",
        section: "Navigation",
        keywords: "bio education story",
        onSelect: () => router.push("/about"),
      },
      {
        id: "contact",
        label: "Contact / Start a Project",
        section: "Actions",
        keywords: "hire email inquiry",
        onSelect: () => router.push("/contact"),
      },
      {
        id: "cal",
        label: "Book a 15-min Discovery Call",
        section: "Actions",
        keywords: "meeting cal.com schedule call",
        onSelect: () =>
          window.open(
            "https://cal.com/susmitadey",
            "_blank",
            "noopener,noreferrer"
          ),
      },
      {
        id: "copy-email",
        label: "Copy Email (susmitadeywork@gmail.com)",
        section: "Actions",
        keywords: "mail clipboard",
        onSelect: () => {
          navigator.clipboard?.writeText("susmitadeywork@gmail.com");
        },
      },
      {
        id: "theme",
        label: `Toggle Theme (Current: ${theme || "system"})`,
        section: "Actions",
        keywords: "dark light mode",
        onSelect: () => setTheme(theme === "dark" ? "light" : "dark"),
      },
      {
        id: "resume",
        label: "Open Resume",
        section: "Connect",
        keywords: "cv pdf",
        onSelect: () =>
          window.open(
            "https://drive.google.com/file/d/1YrD_ykD38trfqwm8La2F_x-0Rw_m-P4g/view?usp=sharing",
            "_blank",
            "noopener,noreferrer"
          ),
      },
      {
        id: "github",
        label: "Open GitHub",
        section: "Connect",
        keywords: "code repos open source",
        onSelect: () =>
          window.open(
            "https://github.com/Susmita-Dey/",
            "_blank",
            "noopener,noreferrer"
          ),
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        section: "Connect",
        keywords: "social recruiter profile",
        onSelect: () =>
          window.open(
            "https://linkedin.com/in/susmitacodes",
            "_blank",
            "noopener,noreferrer"
          ),
      },
    ],
    [router, theme, setTheme]
  );

  const normalizedQuery = query.trim().toLowerCase();
  const easterEggLines = EASTER_EGG_OUTPUT[normalizedQuery];

  const filtered = useMemo(() => {
    if (!normalizedQuery) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(normalizedQuery) ||
        c.section.toLowerCase().includes(normalizedQuery) ||
        (c.keywords && c.keywords.toLowerCase().includes(normalizedQuery))
    );
  }, [commands, normalizedQuery]);

  useEffect(() => {
    setActiveIndex(0);
  }, [normalizedQuery, open]);

  if (!open) return null;

  const runCommand = (item: CommandItem) => {
    setOpen(false);
    setQuery("");
    item.onSelect();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-[200] flex items-start justify-center pt-[15vh] bg-black/60 backdrop-blur-sm px-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-neutral-950 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b border-black/10 dark:border-white/10 px-4 py-3">
          <span className="text-neutral-400 mr-3 font-mono text-sm">&gt;_</span>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((i) =>
                  filtered.length ? (i + 1) % filtered.length : 0
                );
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((i) =>
                  filtered.length
                    ? (i - 1 + filtered.length) % filtered.length
                    : 0
                );
              } else if (e.key === "Enter" && filtered[activeIndex]) {
                e.preventDefault();
                runCommand(filtered[activeIndex]);
              }
            }}
            placeholder="Jump to page, book a call, or try 'cat skills.txt'..."
            className="w-full bg-transparent text-base outline-none focus-visible:ring-0 focus-visible:ring-offset-0 text-black dark:text-white placeholder:text-neutral-400"
          />
          <kbd className="text-xs font-mono px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {easterEggLines && (
            <div className="m-2 p-4 rounded-xl bg-neutral-950 text-emerald-400 font-mono text-xs space-y-1.5 border border-emerald-500/30">
              <div className="text-neutral-400">$ {normalizedQuery}</div>
              {easterEggLines.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          )}

          {filtered.length === 0 && !easterEggLines ? (
            <p className="p-6 text-center text-sm text-neutral-500">
              No matching commands. Try typing{" "}
              <code className="font-mono text-primary">cat skills.txt</code> or{" "}
              <code className="font-mono text-primary">whoami</code>.
            </p>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => runCommand(item)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between text-sm transition-colors ${
                  idx === activeIndex
                    ? "bg-primary text-white"
                    : "text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                }`}
              >
                <span className="font-medium">{item.label}</span>
                <span
                  className={`text-xs font-mono ${
                    idx === activeIndex ? "text-white/80" : "text-neutral-400"
                  }`}
                >
                  {item.section}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="border-t border-black/10 dark:border-white/10 px-4 py-2 flex items-center justify-between text-xs text-neutral-500 font-mono">
          <span>↑↓ navigate · ↵ select</span>
          <span>Tip: try &quot;cat skills.txt&quot;</span>
        </div>
      </div>
    </div>
  );
}
