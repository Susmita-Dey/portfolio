import { createClient } from "next-sanity";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2021-07-19",
  useCdn: true,
});

const SANITY_REVALIDATE_SECONDS = 3600;

export const getProjectsData = async (limit?: number) => {
  const slice = typeof limit === "number" ? `[0...${limit}]` : "";
  const query = `*[_type == 'project'] | order(_createdAt desc)${slice} {
    title,
    _id,
    description,
    "thumbnailUrl": thumbnail.asset->url + "?auto=format&q=80&w=1200",
    link,
    purpose,
    icons[]{
      'iconUrl':asset->url
    }
  }`;

  try {
    const data = await client.fetch(
      query,
      {},
      { next: { revalidate: SANITY_REVALIDATE_SECONDS } }
    );
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Failed to fetch projects from Sanity:", error);
    return [];
  }
};

export const getTestimonialsData = async () => {
  const query = `*[_type == 'testimonials'] | order(_createdAt desc) {
    client,
    _id,
    designation,
    "clientImg": clientImg.asset->url + "?auto=format&q=80&w=200",
    social,
    quote,
  }`;

  try {
    const data = await client.fetch(
      query,
      {},
      { next: { revalidate: SANITY_REVALIDATE_SECONDS } }
    );
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Failed to fetch testimonials from Sanity:", error);
    return [];
  }
};
