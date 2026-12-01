import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { trackBySlug, tracks } from "@/content/academy";
import { TrackView } from "@/components/pages/TrackView";
import { JsonLd } from "@/components/site/JsonLd";
import { pageOpenGraph, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return tracks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const track = trackBySlug((await params).slug);
  if (!track) return {};
  const url = `/formacoes/${track.slug}/`;
  return {
    title: track.title,
    description: track.description,
    alternates: { canonical: url },
    openGraph: pageOpenGraph({
      url,
      title: `${track.title} · Suez Academy`,
      description: track.description,
    }),
  };
}

export default async function Page({ params }: Props) {
  const track = trackBySlug((await params).slug);
  if (!track) notFound();

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: track.title,
    description: track.description,
    url: `${SITE_URL}/formacoes/${track.slug}/`,
    inLanguage: "pt-AO",
    teaches: track.outcomes,
    provider: {
      "@type": "EducationalOrganization",
      name: "Suez Academy",
      sameAs: SITE_URL,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["onsite", "online"],
      location: {
        "@type": "Place",
        name: "Luanda",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Belas Business Park, Edifício Kwanza Sul, 4.º andar, sala 402",
          addressLocality: "Luanda",
          addressCountry: "AO",
        },
      },
    },
  };

  return (
    <>
      <JsonLd data={courseSchema} />
      <TrackView track={track} />
    </>
  );
}
