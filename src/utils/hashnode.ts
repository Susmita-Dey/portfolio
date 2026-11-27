import { cache } from "react";
import { Query } from "@/lib/types";

const rawEndpoint = (
  process.env.HASHNODE_GQL_ENDPOINT ||
  process.env.NEXT_PUBLIC_HASHNODE_GQL_ENDPOINT ||
  "https://gql.hashnode.com/"
).trim();

const HASHNODE_ENDPOINT = rawEndpoint.endsWith("/")
  ? rawEndpoint
  : `${rawEndpoint}/`;

const HASHNODE_HOST = (
  process.env.HASHNODE_PUBLICATION_HOST ||
  process.env.NEXT_PUBLIC_HASHNODE_PUBLICATION_HOST ||
  "susmitadey.hashnode.dev"
).trim();

export async function query({ query: gqlQuery, variables, tags }: Query) {
  try {
    const res = await fetch(HASHNODE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        query: gqlQuery,
        variables,
      }),
      next: {
        tags,
        revalidate: 3600,
      },
    });

    const contentType = res.headers.get("content-type") || "";
    if (!res.ok || !contentType.includes("application/json")) {
      console.warn(
        `Hashnode GQL returned non-JSON response (status ${res.status}, content-type: ${contentType})`
      );
      return { data: null };
    }

    const json = await res.json();
    if (json?.errors?.length) {
      console.warn("Hashnode GraphQL errors:", JSON.stringify(json.errors));
    }
    return json;
  } catch (error) {
    console.warn(
      "Hashnode GQL request failed:",
      error instanceof Error ? error.message : String(error)
    );
    return { data: null };
  }
}

function decodeXmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function extractCoverImage(block: string, htmlContent: string): string | null {
  const tagPatterns = [
    /<hashnode:coverImage[^>]*>([\s\S]*?)<\/hashnode:coverImage>/i,
    /<cover_image[^>]*>([\s\S]*?)<\/cover_image>/i,
    /<media:content[^>]*\burl=["']([^"']+)["'][^>]*>/i,
    /<media:thumbnail[^>]*\burl=["']([^"']+)["'][^>]*>/i,
    /<enclosure[^>]*\burl=["']([^"']+)["'][^>]*>/i,
  ];

  for (const pattern of tagPatterns) {
    const match = pattern.exec(block);
    if (match?.[1]) {
      const url = decodeXmlEntities(match[1]);
      if (url.startsWith("http")) return url;
    }
  }

  // Fallback to first <img> in content HTML
  const imgMatch = /<img[^>]*\bsrc=["'](https?:\/\/[^"']+)["'][^>]*>/i.exec(
    htmlContent
  );
  if (imgMatch?.[1]) return imgMatch[1];

  return null;
}

const getBlogPostsFromRss = cache(async () => {
  try {
    const res = await fetch(`https://${HASHNODE_HOST}/rss.xml`, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items: any[] = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
    let match: RegExpExecArray | null;

    while ((match = itemRegex.exec(xml)) !== null) {
      const block = match[1];
      const getTag = (tag: string) => {
        const m = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i").exec(
          block
        );
        return m ? decodeXmlEntities(m[1]) : "";
      };

      const title = getTag("title");
      const link = getTag("link");
      const slug = link.split("/").filter(Boolean).pop() || "";
      const contentHtml = getTag("content:encoded") || getTag("description");
      const plainText = contentHtml.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
      const brief = getTag("description")
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 260);
      const pubDate = getTag("pubDate");
      const authorName = getTag("dc:creator") || "Susmita Dey";
      const coverUrl = extractCoverImage(block, contentHtml);
      const wordCount = plainText ? plainText.split(" ").length : 0;
      const readTimeInMinutes = Math.max(1, Math.ceil(wordCount / 200));

      if (title && slug) {
        items.push({
          id: slug,
          title,
          subtitle: "",
          slug,
          brief,
          publishedAt: pubDate || new Date().toISOString(),
          readTimeInMinutes,
          reactionCount: 0,
          views: 0,
          coverImage: coverUrl ? { url: coverUrl } : null,
          ogMetaData: { image: coverUrl || "" },
          seo: { description: brief },
          author: {
            name: authorName,
            profilePicture: "/white-jacket.jpeg",
            socialMediaLinks: {
              twitter: "https://x.com/its_SusmitaDey",
              linkedin: "https://linkedin.com/in/susmitacodes",
            },
          },
          content: {
            html: contentHtml,
          },
          comments: { edges: [] },
        });
      }
    }

    return items;
  } catch {
    return [];
  }
});

export const getAllBlogPosts = cache(async () => {
  const result = await query({
    query: `query($host: String) {
      publication(host: $host) {
        posts(first: 20) {
          edges {
            node {
              title
              slug
              id
              readTimeInMinutes
              coverImage {
                url
              }
              publishedAt
              brief
              seo {
                description
              }
            }
          }
        }
      }
    }`,
    variables: { host: HASHNODE_HOST },
    tags: ["hashnode-blogs"],
  });

  const edges = result?.data?.publication?.posts?.edges;
  if (Array.isArray(edges) && edges.length > 0) {
    return edges.map((edge: { node: any }) => edge.node);
  }

  return await getBlogPostsFromRss();
});

export const getBlogPost = cache(async (slug: string) => {
  const result = await query({
    query: `query($host: String, $slug: String!) {
      publication(host: $host) {
        post(slug: $slug) {
          id
          title
          subtitle
          slug
          publishedAt
          reactionCount
          readTimeInMinutes
          views
          seo {
            description
          }
          ogMetaData {
            image
          }
          coverImage {
            url
          }
          author {
            name
            profilePicture
            socialMediaLinks {
              twitter
              linkedin
            }
          }
          content {
            html
          }
          comments(first: 5) {
            edges {
              node {
                id
                content {
                  text
                }
                author {
                  username
                  name
                  profilePicture
                }
                dateAdded
              }
            }
          }
        }
      }
    }`,
    variables: { host: HASHNODE_HOST, slug },
    tags: [`hashnode-blog-${slug}`],
  });

  if (result?.data?.publication?.post) {
    return result.data.publication.post;
  }

  // Fallback to RSS feed so article pages still render if GQL returns HTML
  const rssPosts = await getBlogPostsFromRss();
  return rssPosts.find((post) => post.slug === slug) ?? null;
});
