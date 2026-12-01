import type { Metadata } from "next";
import { LearnView } from "@/components/pages/LearnView";
import { pageOpenGraph } from "@/lib/seo";

const description =
  "Percorre as 14 etapas práticas da Suez Academy em Luanda: do primeiro commit em Git ao Docker, cloud, cibersegurança e portfólio.";

export const metadata: Metadata = {
  title: "O que vais aprender",
  description,
  alternates: { canonical: "/aprender/" },
  openGraph: pageOpenGraph({
    url: "/aprender/",
    title: "O que vais aprender · Suez Academy",
    description,
  }),
};

export default function Page() {
  return <LearnView />;
}
