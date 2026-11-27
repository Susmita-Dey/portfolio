"use client";

import React, { useEffect, useState } from "react";
import { FaHeart, FaRegEye, FaRegHeart } from "react-icons/fa6";
import { VscCommentDiscussion } from "react-icons/vsc";

interface BlogEngagementProps {
  slug: string;
  hashnodeViews: number;
  hashnodeLikes: number;
  commentCount: number;
}

export default function BlogEngagement({
  slug,
  hashnodeViews,
  hashnodeLikes,
  commentCount,
}: BlogEngagementProps) {
  const [portfolioViews, setPortfolioViews] = useState(0);
  const [portfolioLikes, setPortfolioLikes] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [liking, setLiking] = useState(false);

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
    </div>
  );
}
