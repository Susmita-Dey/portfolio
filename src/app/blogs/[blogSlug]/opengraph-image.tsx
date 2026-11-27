import { ImageResponse } from "next/og";
import { getBlogPost } from "@/utils/hashnode";

export const runtime = "edge";
export const alt = "Susmita Dey — Tech Blog Article";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function BlogOpenGraphImage({
  params,
}: {
  params: Promise<{ blogSlug: string }>;
}) {
  const { blogSlug } = await params;
  const post = await getBlogPost(blogSlug);

  const title = post?.title || "Engineering Notes & Tech Articles";
  const readTime = post?.readTimeInMinutes
    ? `${post.readTimeInMinutes} min read`
    : "Tech Article";
  const published = post?.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #09090b 0%, #1e1b4b 55%, #3b0764 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.04em" }}>
            susmita. / blogs
          </div>
          <div
            style={{
              fontSize: 20,
              padding: "10px 20px",
              borderRadius: 999,
              background: "rgba(139, 92, 246, 0.25)",
              border: "1px solid rgba(196, 181, 253, 0.45)",
              color: "#e9d5ff",
            }}
          >
            {readTime}
          </div>
        </div>

        <div
          style={{
            fontSize: title.length > 65 ? 48 : 60,
            fontWeight: 900,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            maxWidth: 1020,
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#cbd5e1",
          }}
        >
          <span>By Susmita Dey</span>
          <span style={{ color: "#c4b5fd" }}>
            {published ? `${published} · susmitadey.vercel.app` : "susmitadey.vercel.app"}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
