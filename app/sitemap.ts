import type { MetadataRoute } from "next";
import { SITE_URL, UPDATED_ISO } from "@/lib/site";
import { POSTS } from "@/data/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: UPDATED_ISO },
    { url: `${SITE_URL}/projects/`, lastModified: UPDATED_ISO },
    { url: `${SITE_URL}/projects/ultrasonic-imager/`, lastModified: UPDATED_ISO },
    { url: `${SITE_URL}/projects/assistive-car/`, lastModified: UPDATED_ISO },
    { url: `${SITE_URL}/blogs/`, lastModified: UPDATED_ISO },
    ...POSTS.map((post) => ({ url: `${SITE_URL}/blogs/${post.slug}/`, lastModified: post.published })),
    { url: `${SITE_URL}/cv.pdf`, lastModified: UPDATED_ISO },
  ];
}
