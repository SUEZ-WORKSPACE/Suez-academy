import type { Metadata } from "next";
import { TemplatesView } from "@/components/pages/TemplatesView";
import { pageOpenGraph } from "@/lib/seo";

const description =
  "Projectos de partida usados nas aulas da Suez Academy: landing pages, dashboards, apps móveis, APIs, pipelines CI/CD e laboratórios Cisco.";

export const metadata: Metadata = {
  title: "Templates de Projectos",
  description,
  alternates: { canonical: "/templates/" },
  openGraph: pageOpenGraph({
    url: "/templates/",
    title: "Templates de Projectos · Suez Academy",
    description,
  }),
};

export default function Page() {
  return <TemplatesView />;
}
