import type { Metadata } from "next";
import { seo, site } from "@/content";

type PageMetaInput = {
  title: string;
  description: string;
  /** The page's own path, e.g. "/case-studies/ri360". Becomes its canonical address. */
  path: string;
  /** Use when the share card should say something shorter than the description. */
  shareDescription?: string;
  type?: "website" | "article";
};

/**
 * Title, description, canonical address and share card for one page.
 *
 * Next.js replaces a parent's `openGraph` and `alternates` objects instead of
 * merging them, so each page sets all of them here: that keeps the share picture
 * on every page and stops one page's canonical leaking into another.
 */
export function pageMetadata({ title, description, path, shareDescription, type = "article" }: PageMetaInput): Metadata {
  const share = shareDescription ?? description;
  const image = { ...seo.shareImage, alt: `${site.name} · ${site.role}` };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: share,
      url: path,
      siteName: site.name,
      type,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: share,
      images: [image.url],
    },
  };
}
