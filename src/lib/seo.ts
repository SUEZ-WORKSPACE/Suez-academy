import type { Metadata } from "next";

export const SITE_URL = "https://suezacademy.ao";
export const SITE_NAME = "Suez Academy";

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Suez Academy — Formação em Tecnologia em Luanda",
};

export function pageOpenGraph(opts: {
  url: string;
  title: string;
  description: string;
}): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    locale: "pt_AO",
    siteName: SITE_NAME,
    url: opts.url,
    title: opts.title,
    description: opts.description,
    images: [DEFAULT_OG_IMAGE],
  };
}
