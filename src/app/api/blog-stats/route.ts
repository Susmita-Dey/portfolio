import { NextRequest, NextResponse } from "next/server";
import { createClient } from "next-sanity";
import { z } from "zod";

const slugSchema = z
  .string()
  .min(1)
  .max(200)
  .regex(/^[a-z0-9-]+$/i, "Invalid slug");

const postSchema = z.object({
  slug: slugSchema,
  action: z.enum(["view", "like"]),
});

// In-memory fallback when SANITY_API_TOKEN is not configured
const memoryStats = new Map<string, { views: number; likes: number }>();

function getSanityWriteClient() {
  const token = process.env.SANITY_API_TOKEN;
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

  if (!token || !projectId || !dataset) return null;

  return createClient({
    projectId,
    dataset,
    apiVersion: "2023-05-03",
    token,
    useCdn: false,
  });
}

function getDocId(slug: string) {
  return `blogStats-${slug.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
}

export async function GET(req: NextRequest) {
  const rawSlug = req.nextUrl.searchParams.get("slug") || "";
  const parsed = slugSchema.safeParse(rawSlug);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
  }

  const slug = parsed.data;
  const sanity = getSanityWriteClient();

  if (sanity) {
    try {
      const doc = await sanity.fetch<{ views?: number; likes?: number } | null>(
        `*[_type == "blogStats" && _id == $id][0]{ views, likes }`,
        { id: getDocId(slug) }
      );
      return NextResponse.json({
        views: doc?.views ?? 0,
        likes: doc?.likes ?? 0,
        persisted: true,
      });
    } catch (error) {
      console.warn("Sanity blogStats GET failed, using fallback:", error);
    }
  }

  const entry = memoryStats.get(slug) ?? { views: 0, likes: 0 };
  return NextResponse.json({
    views: entry.views,
    likes: entry.likes,
    persisted: false,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = postSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const { slug, action } = parsed.data;
    const field = action === "view" ? "views" : "likes";
    const sanity = getSanityWriteClient();

    if (sanity) {
      try {
        const id = getDocId(slug);
        await sanity.createIfNotExists({
          _id: id,
          _type: "blogStats",
          slug,
          views: 0,
          likes: 0,
        });
        const updated = await sanity
          .patch(id)
          .inc({ [field]: 1 })
          .commit();

        return NextResponse.json({
          views: updated.views ?? 0,
          likes: updated.likes ?? 0,
          persisted: true,
        });
      } catch (error) {
        console.warn("Sanity blogStats POST failed, using fallback:", error);
      }
    }

    const current = memoryStats.get(slug) ?? { views: 0, likes: 0 };
    const next = {
      views: current.views + (action === "view" ? 1 : 0),
      likes: current.likes + (action === "like" ? 1 : 0),
    };
    memoryStats.set(slug, next);

    return NextResponse.json({
      views: next.views,
      likes: next.likes,
      persisted: false,
    });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
