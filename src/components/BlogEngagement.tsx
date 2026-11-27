"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  FaCheck,
  FaHeart,
  FaLink,
  FaLinkedinIn,
  FaRedditAlien,
  FaRegEye,
  FaRegHeart,
  FaShareNodes,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { VscCommentDiscussion } from "react-icons/vsc";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import animationData from "@/lib/confetti.json";

const Lottie = dynamic(() => import("react-lottie"), { ssr: false });

interface BlogEngagementProps {
  slug: string;
  title: string;
  hashnodeViews: number;
  hashnodeLikes: number;
  commentCount: number;
}

export default function BlogEngagement({
  slug,
  title,
  hashnodeViews,
  hashnodeLikes,
  commentCount,
}: BlogEngagementProps) {
  const [portfolioViews, setPortfolioViews] = useState(0);
  const [portfolioLikes, setPortfolioLikes] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [liking, setLiking] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const copyTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let isCancelled = false;

    const likedKey = `blog-liked:${slug}`;
    const viewedKey = `blog-viewed:${slug}`;

    try {
      if (localStorage.getItem(likedKey) === "1") {
        setHasLiked(true);
      }
    } catch {
      // Ignore storage access errors
    }

    const syncStats = async () => {
      try {
        const alreadyViewed =
          typeof sessionStorage !== "undefined" &&
          sessionStorage.getItem(viewedKey) === "1";

        if (alreadyViewed) {
          const res = await fetch(
            `/api/blog-stats?slug=${encodeURIComponent(slug)}`
          );
          if (res.ok && !isCancelled) {
            const data = await res.json();
            setPortfolioViews(data.views || 0);
            setPortfolioLikes(data.likes || 0);
          }
        } else {
          const res = await fetch("/api/blog-stats", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ slug, action: "view" }),
          });
          if (res.ok && !isCancelled) {
            const data = await res.json();
            setPortfolioViews(data.views || 0);
            setPortfolioLikes(data.likes || 0);
            try {
              sessionStorage.setItem(viewedKey, "1");
            } catch {
              // Ignore storage access errors
            }
          }
        }
      } catch {
        // Non-blocking telemetry
      }
    };

    syncStats();
    return () => {
      isCancelled = true;
    };
  }, [slug]);

  const handleLike = async () => {
    if (hasLiked || liking) return;
    setLiking(true);
    setHasLiked(true);
    setPortfolioLikes((prev) => prev + 1);

    try {
      localStorage.setItem(`blog-liked:${slug}`, "1");
      const res = await fetch("/api/blog-stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, action: "like" }),
      });
      if (res.ok) {
        const data = await res.json();
        setPortfolioLikes(data.likes || 0);
        setPortfolioViews(data.views || 0);
      }
    } catch {
      // Keep optimistic count
    } finally {
      setLiking(false);
    }
  };

  const getShareUrl = () =>
    typeof window !== "undefined"
      ? window.location.href
      : `https://susmitadey.vercel.app/blogs/${slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopiedLink(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleShareExternal = (
    platform: "x" | "linkedin" | "whatsapp" | "reddit"
  ) => {
    const rawUrl = getShareUrl();
    const articleTitle =
      title?.trim() ||
      (typeof document !== "undefined"
        ? document.querySelector("h1")?.textContent?.trim()
        : "") ||
      "this awesome article";

    const url = encodeURIComponent(rawUrl);

    const xText = encodeURIComponent(
      `Just read "${articleTitle}" by @its_SusmitaDey — definitely worth a read! 🚀`
    );
    const linkedinText = encodeURIComponent(
      `Really insightful read: "${articleTitle}" by Susmita Dey 👇\n\n${rawUrl}`
    );
    const whatsappText = encodeURIComponent(
      `Hey! Check out this great article I just read:\n*${articleTitle}* by Susmita Dey 👇\n${rawUrl}`
    );
    const redditTitle = encodeURIComponent(articleTitle);

    const targets: Record<typeof platform, string> = {
      x: `https://twitter.com/intent/tweet?text=${xText}&url=${url}`,
      linkedin: `https://www.linkedin.com/feed/?shareActive=true&mini=true&text=${linkedinText}`,
      whatsapp: `https://wa.me/?text=${whatsappText}`,
      reddit: `https://www.reddit.com/submit?url=${url}&title=${redditTitle}`,
    };

    window.open(targets[platform], "_blank", "noopener,noreferrer");
  };

  const confettiOptions = {
    loop: false,
    autoplay: true,
    animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  const totalViews = (hashnodeViews || 0) + portfolioViews;
  const totalLikes = (hashnodeLikes || 0) + portfolioLikes;

  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        onClick={handleLike}
        disabled={hasLiked || liking}
        aria-label={hasLiked ? "Article liked" : "Like this article"}
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm font-mono transition-all duration-200 ${
          hasLiked
            ? "border-red-500/40 bg-red-500/15 text-red-500 cursor-default"
            : "border-black/15 dark:border-white/15 hover:border-red-500/50 hover:bg-red-500/10 text-neutral-700 dark:text-neutral-200 hover:text-red-500"
        }`}
      >
        {hasLiked ? (
          <FaHeart className="text-red-500 scale-110 transition-transform" />
        ) : (
          <FaRegHeart />
        )}
        <span>{totalLikes}</span>
      </button>

      <span
        title="Combined Hashnode + Portfolio views"
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-black/10 dark:border-white/10 text-sm font-mono text-neutral-600 dark:text-neutral-300"
      >
        <FaRegEye className="text-emerald-500" />
        <span>{totalViews}</span>
      </span>

      <a
        href="#comments"
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-black/10 dark:border-white/10 hover:border-primary/50 hover:text-primary text-sm font-mono text-neutral-600 dark:text-neutral-300 transition-colors"
      >
        <VscCommentDiscussion className="text-base" />
        <span>{commentCount}</span>
      </a>

      <div className="relative inline-flex items-center">
        {copiedLink && (
          <div className="pointer-events-none fixed sm:absolute -top-24 left-1/2 -translate-x-1/2 z-[160]">
            <Lottie options={confettiOptions} height={180} width={220} />
          </div>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Share this article"
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm font-mono transition-all duration-200 ${
                copiedLink
                  ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-500"
                  : "border-black/15 dark:border-white/15 hover:border-primary/50 hover:bg-primary/10 text-neutral-700 dark:text-neutral-200 hover:text-primary dark:hover:text-purple-300"
              }`}
            >
              {copiedLink ? (
                <>
                  <FaCheck className="text-xs" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <FaShareNodes className="text-xs" />
                  <span>Share</span>
                </>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={10}
            className="z-[150] w-48 rounded-xl border-black/10 dark:border-white/15 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-xl shadow-xl"
          >
            <DropdownMenuItem
              onClick={handleCopyLink}
              className="gap-2.5 cursor-pointer"
            >
              <FaLink className="text-primary" />
              <span>Copy Link</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleShareExternal("x")}
              className="gap-2.5 cursor-pointer"
            >
              <FaXTwitter />
              <span>Share on X</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleShareExternal("linkedin")}
              className="gap-2.5 cursor-pointer"
            >
              <FaLinkedinIn className="text-sky-500" />
              <span>Share on LinkedIn</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleShareExternal("whatsapp")}
              className="gap-2.5 cursor-pointer"
            >
              <FaWhatsapp className="text-emerald-500" />
              <span>Share on WhatsApp</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleShareExternal("reddit")}
              className="gap-2.5 cursor-pointer"
            >
              <FaRedditAlien className="text-orange-500" />
              <span>Share on Reddit</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
