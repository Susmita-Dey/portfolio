"use client";

import Link from "next/link";

interface Props {
  href: string;
  label: string;
  onNavigate?: () => void;
}

const TransitionLink = ({ href, label, onNavigate }: Props) => {
  const isExternal = /^https?:\/\//.test(href);

  if (isExternal) {
    return (
      <a
        className="text-lg font-mono dark:text-white text-neutral-900 hover:text-primary hover:dark:text-primary"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onNavigate?.()}
      >
        {label}
      </a>
    );
  }

  return (
    <Link
      className="text-lg font-mono dark:text-white text-neutral-900 hover:text-primary hover:dark:text-primary"
      href={href}
      onClick={() => onNavigate?.()}
      prefetch={true}
    >
      {label}
    </Link>
  );
};

export default TransitionLink;
