import type { Metadata } from "next";
import { TracksView } from "@/components/pages/TracksView";
import { JsonLd } from "@/components/site/JsonLd";
import { tracks } from "@/content/academy";
import { pageOpenGraph, SITE_URL } from "@/lib/seo";

const description =
  "Seis trilhas práticas em Luanda e online: engenharia de software, DevOps e cloud, redes, cibersegurança, product management e carreira.";

export const metadata: Metadata = {
<<<<<<< HEAD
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
=======
  title: "Formações",
  description: "Onze trilhas práticas, do iniciante ao avançado: base da computação, programação, web, 3D, IA, DevOps e cloud, redes, cibersegurança, produto e carreira.",
>>>>>>> 37e9941 (feat: add question banks for various tracks and implement round drawing logic)
};

export default function Page() {
  return (
    <>
      <JsonLd data={coursesListSchema} />
      <TracksView />
    </>
  );
}
