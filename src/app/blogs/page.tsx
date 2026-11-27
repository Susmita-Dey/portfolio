import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaBookOpen } from "react-icons/fa6";
import { GiCalendar } from "react-icons/gi";
import { getAllBlogPosts } from "@/utils/hashnode";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Engineering articles, tutorials, and tech journey notes by Susmita Dey.",
};

interface BlogListItem {
  id: string;
  title: string;
  slug: string;
  brief?: string;
  publishedAt: string;
  readTimeInMinutes?: number;
  coverImage?: { url: string } | null;
  seo?: { description?: string } | null;
}

export default async function BlogsPage() {
  const blogs: BlogListItem[] = await getAllBlogPosts();

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 w-full pt-28 pb-20 min-h-screen">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          My blogs telling my{" "}
          <span className="text-primary font-serif italic font-normal">
            tech journey
          </span>
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-lg max-w-2xl">
          Deep dives into web engineering, mobile development, UI/UX, and
          building with AI.
        </p>
      </div>

      {blogs.length === 0 ? (
        <div className="rounded-2xl border border-black/10 dark:border-white/10 p-10 text-center">
          <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-4">
            Unable to load articles right now. You can read them directly on
            Hashnode.
          </p>
          <a
            href="https://susmitadey.hashnode.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition-colors"
          >
            Visit Hashnode Blog
          </a>
        </div>
      ) : (
        <ul className="space-y-12">
          {blogs.map((blog) => (
            <li
              className="grid sm:grid-cols-2 gap-8 items-center border-b border-black/10 dark:border-white/10 pb-12"
              key={blog.id}
            >
              <Link
                href={`/blogs/${blog.slug}`}
                className="block overflow-hidden rounded-xl border border-black/10 dark:border-white/10"
              >
                {blog.coverImage?.url ? (
                  <Image
                    src={blog.coverImage.url}
                    width={600}
                    height={340}
                    alt={blog.title}
                    unoptimized
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-64 bg-gradient-to-br from-primary/20 to-blue-500/20 flex items-center justify-center p-6">
                    <span className="text-xl font-bold text-center">
                      {blog.title}
                    </span>
                  </div>
                )}
              </Link>
              <div className="w-full flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-4 text-sm font-mono text-neutral-500 dark:text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <GiCalendar className="text-base text-primary" />
                    {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  {blog.readTimeInMinutes ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-semibold">
                      <FaBookOpen className="text-xs" />
                      {blog.readTimeInMinutes} min read
                    </span>
                  ) : null}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold hover:text-primary transition-colors">
                  <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                </h2>
                <p className="text-neutral-600 dark:text-neutral-400 line-clamp-3">
                  {blog.seo?.description || blog.brief}
                </p>
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="text-primary font-semibold hover:underline w-fit mt-1"
                >
                  Read article →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
