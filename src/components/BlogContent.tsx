"use client";
import "highlight.js/styles/github-dark.css";
import React, { useEffect, useMemo, useRef } from "react";
import CopyCodeButton from "./CopyCodeButton";
import { sanitizeBlogHtml } from "@/utils/slugify";
import type { Root } from "react-dom/client";

interface BlogContentProps {
  html: string;
}

const BlogContent: React.FC<BlogContentProps> = ({ html }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rootsRef = useRef<Root[]>([]);

  const cleanHtml = useMemo(() => sanitizeBlogHtml(html), [html]);

  useEffect(() => {
    let isCancelled = false;

    rootsRef.current.forEach((root) => root.unmount());
    rootsRef.current = [];

    const highlightCodeBlocks = async () => {
      if (!containerRef.current) return;

      try {
        const [hljs, { createRoot }] = await Promise.all([
          import("highlight.js"),
          import("react-dom/client"),
        ]);

        if (isCancelled || !containerRef.current) return;

        const codeBlocks = containerRef.current.querySelectorAll("pre code");

        codeBlocks.forEach((block) => {
          const codeElement = block as HTMLElement;
          hljs.default.highlightElement(codeElement);

          const preElement = codeElement.parentElement;
          if (!preElement) return;

          const language = Array.from(codeElement.classList)
            .find((cls) => cls.startsWith("language-"))
            ?.replace("language-", "");

          if (language) {
            preElement.dataset.language = language;
          }

          if (preElement.querySelector(".code-block-header")) return;

          const header = document.createElement("div");
          header.className = "code-block-header";

          const leftGroup = document.createElement("div");
          leftGroup.className = "code-block-header-left";
          leftGroup.innerHTML = `<span class="code-dot code-dot-red"></span><span class="code-dot code-dot-yellow"></span><span class="code-dot code-dot-green"></span>${
            language ? `<span class="code-lang-badge">${language}</span>` : ""
          }`;

          const mountPoint = document.createElement("div");
          mountPoint.className = "copy-code-mount";

          header.appendChild(leftGroup);
          header.appendChild(mountPoint);

          preElement.insertBefore(header, preElement.firstChild);

          const codeText = codeElement.textContent || "";
          const root = createRoot(mountPoint);
          root.render(<CopyCodeButton code={codeText} />);

          rootsRef.current.push(root);
        });
      } catch (error) {
        console.error("Error highlighting code blocks:", error);
      }
    };

    highlightCodeBlocks();

    return () => {
      isCancelled = true;
      const rootsToUnmount = rootsRef.current;
      rootsRef.current = [];
      rootsToUnmount.forEach((root) => {
        setTimeout(() => {
          try {
            root.unmount();
          } catch {
            // Ignore already unmounted root
          }
        }, 0);
      });
    };
  }, [cleanHtml]);

  return (
    <div
      ref={containerRef}
      className="blog-post"
      dangerouslySetInnerHTML={{ __html: cleanHtml }}
    />
  );
};

export default BlogContent;
