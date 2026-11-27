import type { Metadata } from "next";
import { walks } from "@/content/site";

// The public address of the site. Change it here if the domain ever changes.
export const siteUrl = "https://www.vishalboring.com";

export const defaultDescription = walks.metaDescription;

export const ogImages = [
  { url: "/images/hero-smile.jpg", width: 1050, height: 1400, alt: "Vishal Thakur, smiling" },
];

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Vishal Thakur",
      title: `${title} | Vishal Thakur`,
      description,
      url: path,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Vishal Thakur`,
      description,
      images: ogImages.map((i) => i.url),
    },
  };
}

export const homeMetadata: Metadata = {
  title: { absolute: walks.metaTitle },
  description: walks.metaDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Vishal Thakur",
    title: walks.metaTitle,
    description: walks.metaDescription,
    url: "/",
    images: ogImages,
  },
  twitter: {
    card: "summary_large_image",
    title: walks.metaTitle,
    description: walks.metaDescription,
    images: ogImages.map((i) => i.url),
  },
};
