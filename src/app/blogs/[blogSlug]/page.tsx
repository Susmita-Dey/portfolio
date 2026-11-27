import BlogContent from "@/components/BlogContent";
import BlogEngagement from "@/components/BlogEngagement";
import { slugifyHeading } from "@/utils/slugify";
import TableOfContents, { TocHeading } from "@/components/TableOfContents";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { fonts } from "@/lib/data";
import { Comment } from "@/lib/types";
import { getBlogPost } from "@/utils/hashnode";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { FaBookOpen } from "react-icons/fa6";
import { GiCalendar } from "react-icons/gi";
import { VscCommentDiscussion } from "react-icons/vsc";

function extractHeadings(html: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const seen = new Map<string, number>();
  const regex = /<h([23])[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(html)) !== null) {
    const level = Number(match[1]);
    const rawText = match[2].replace(/<[^>]*>/g, "").trim();
    if (!rawText) continue;
    const base = slugifyHeading(rawText);
    if (!base) continue;
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    headings.push({
      id: count === 0 ? base : `${base}-${count}`,
      text: rawText,
      level,
    });
  }

  return headings;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ blogSlug: string }>;
}): Promise<Metadata> {
  const { blogSlug } = await params;
  const post = await getBlogPost(blogSlug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description:
      post.seo?.description || `Read ${post.title} on Susmita Dey's Blog`,
    openGraph: {
      type: "article",
      title: post.title,
      description:
        post.seo?.description || `Read ${post.title} on Susmita Dey's Blog`,
      siteName: "Susmita Dey - Software Developer Blogs",
      ...(post.ogMetaData?.image || post.coverImage?.url
        ? { images: [post.ogMetaData?.image || post.coverImage.url] }
        : {}),
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ blogSlug: string }>;
}) {
  const { blogSlug } = await params;
  const blog = await getBlogPost(blogSlug);

  if (!blog) {
    notFound();
  }

  const headings = extractHeadings(blog.content?.html || "");
  const comments: Comment[] = Array.isArray(blog.comments?.edges)
    ? blog.comments.edges.map((e: { node: Comment }) => e.node)
    : [];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.seo?.description || blog.subtitle || blog.title,
    datePublished: blog.publishedAt,
    url: `https://susmitadey.vercel.app/blogs/${blogSlug}`,
    ...(blog.coverImage?.url ? { image: blog.coverImage.url } : {}),
    author: {
      "@type": "Person",
      name: blog.author?.name || "Susmita Dey",
      url: "https://susmitadey.vercel.app",
    },
    publisher: {
      "@type": "Person",
      name: "Susmita Dey",
      url: "https://susmitadey.vercel.app",
    },
  };

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 w-full pt-28 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center mb-10">
        <Link
          href="/blogs"
          className="text-sm font-mono text-primary hover:underline mb-6"
        >
          ← Back to all blogs
        </Link>
        <h1 className="lg:text-5xl md:text-4xl text-2xl text-pretty break-words font-extrabold tracking-tight mb-4">
          {blog.title}
        </h1>
        {blog.subtitle && (
          <p
            className={`text-xl md:text-2xl ${fonts.robotoSlab.className} font-medium italic break-words text-neutral-600 dark:text-neutral-400 mb-6`}
          >
            {blog.subtitle}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
          {blog.author?.profilePicture && (
            <Image
              width={48}
              height={48}
              unoptimized
              className="w-12 h-12 rounded-full object-cover"
              src={blog.author.profilePicture}
              alt={`${blog.author.name}'s Profile Picture`}
            />
          )}
          <div className="text-left">
            <p className="text-base font-semibold">{blog.author?.name}</p>
            <ul className="flex gap-3 text-sm text-neutral-500">
              {blog.author?.socialMediaLinks?.twitter && (
                <li>
                  <a
                    className="hover:underline hover:text-primary"
                    href={blog.author.socialMediaLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Twitter
                  </a>
                </li>
              )}
              {blog.author?.socialMediaLinks?.linkedin && (
                <li>
                  <a
                    className="hover:underline hover:text-primary"
                    href={blog.author.socialMediaLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-mono">
          <span className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-300">
            <GiCalendar className="text-lg text-primary" />
            {new Date(blog.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary dark:text-purple-300 font-semibold">
            <FaBookOpen className="text-sm" />
            {blog.readTimeInMinutes} min read
          </span>
          <BlogEngagement
            slug={blogSlug}
            title={blog.title}
            hashnodeViews={blog.views || 0}
            hashnodeLikes={blog.reactionCount || 0}
            commentCount={comments.length}
          />
        </div>
      </div>

      {blog.coverImage?.url && (
        <div className="max-w-4xl mx-auto mb-12">
          <Image
            width={1000}
            height={560}
            unoptimized
            className="w-full rounded-2xl object-cover border border-black/10 dark:border-white/10"
            src={blog.coverImage.url}
            alt={blog.title}
            priority
          />
        </div>
      )}

      <div
        className={`mx-auto ${
          headings.length > 0
            ? "xl:grid xl:grid-cols-[240px_minmax(0,1fr)] gap-12 max-w-6xl"
            : "max-w-4xl"
        }`}
      >
        {headings.length > 0 && <TableOfContents headings={headings} />}

        <div className="min-w-0">
          <article className="w-full prose prose-lg dark:prose-invert max-w-none">
            <BlogContent html={blog.content?.html || ""} />
          </article>

          {/* Post-Article Conversion CTA */}
          <div className="mt-16 rounded-3xl border border-primary/20 bg-primary/5 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                Enjoyed this article? Let&apos;s build together.
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400">
                Available for full-stack, mobile, UI/UX, and Agentic AI projects
                worldwide.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/contact">
                <Button size="lg" className="rounded-full font-semibold">
                  Start a Project
                </Button>
              </Link>
              <a
                href="https://cal.com/susmitadey"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full font-semibold"
                >
                  Book a Call
                </Button>
              </a>
            </div>
          </div>

          {/* Comments */}
          <div
            id="comments"
            className="mt-12 scroll-mt-28 grid gap-6 md:px-8 md:py-6 p-4 border rounded-2xl border-black/10 dark:border-white/10"
          >
            <h2 className="font-semibold text-2xl">
              Comments ({comments.length})
            </h2>
            <div className="flex flex-col gap-4">
              {comments.length > 0 ? (
                comments.map((comment) => (
                  <div
                    className="text-base flex items-start gap-4"
                    key={comment.id}
                  >
                    <Avatar className="w-10 h-10 border">
                      <AvatarImage
                        src={comment.author.profilePicture}
                        alt={comment.author.username}
                      />
                      <AvatarFallback>
                        {comment.author.name?.slice(0, 2).toUpperCase() || "US"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1.5">
                      <div className="flex items-center gap-2">
                        <a
                          className="font-semibold hover:text-primary"
                          href={`https://hashnode.com/@${comment.author.username}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {comment.author.name}
                        </a>
                        <span className="text-gray-500 text-sm dark:text-gray-400">
                          {new Date(comment.dateAdded).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </span>
                      </div>
                      <p className="font-normal text-base">
                        {comment.content.text}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-neutral-500 italic">
                  No comments yet — start the conversation on Hashnode!
                </p>
              )}
              <div>
                <a
                  href={`https://hashnode.com/discussions/post/${blog.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="default">
                    <VscCommentDiscussion className="w-4 h-4 mr-2" />
                    Discuss on Hashnode
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
