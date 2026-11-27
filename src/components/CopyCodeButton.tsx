"use client";

import { CopyIcon } from "@radix-ui/react-icons";
import { useState, useRef, useEffect } from "react";
import { FaCheck } from "react-icons/fa";

interface CopyCodeButtonProps {
  code: string;
}

const CopyCodeButton = ({ code }: CopyCodeButtonProps) => {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-all duration-200 border ${
        copied
          ? "text-emerald-400 bg-emerald-500/15 border-emerald-500/30"
          : "text-neutral-300 bg-white/5 border-white/10 hover:text-white hover:bg-white/15"
      }`}
      aria-label="Copy code"
    >
      {copied ? (
        <>
          <FaCheck className="w-3 h-3" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <CopyIcon className="w-3.5 h-3.5" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
};

export default CopyCodeButton;
