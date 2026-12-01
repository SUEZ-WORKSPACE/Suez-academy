import type { Metadata } from "next";
import { TracksView } from "@/components/pages/TracksView";
import { JsonLd } from "@/components/site/JsonLd";
import { tracks } from "@/content/academy";
import { pageOpenGraph, SITE_URL } from "@/lib/seo";

const description =
  "Seis trilhas práticas em Luanda e online: engenharia de software, DevOps e cloud, redes, cibersegurança, product management e carreira.";

export const metadata: Metadata = {
  title: "Formações em Programação, Cloud e Cibersegurança",
  description,
  alternates: { canonical: "/formacoes/" },
  openGraph: pageOpenGraph({
    url: "/formacoes/",
    title: "Formações · Suez Academy",
    description,
  }),
};

const coursesListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Formações da Suez Academy",
  itemListElement: tracks.map((t, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${SITE_URL}/formacoes/${t.slug}/`,
    name: t.title,
  })),
};

export default function Page() {
  return (
    <>
      <JsonLd data={coursesListSchema} />
      <TracksView />
    </>
  );
}
