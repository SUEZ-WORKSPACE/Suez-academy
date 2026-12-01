import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactView } from "@/components/pages/ContactView";
import { pageOpenGraph } from "@/lib/seo";

const description =
  "Inscreve-te numa formação da Suez Academy em Luanda ou fala connosco por WhatsApp ou email. Turmas presenciais e online.";

export const metadata: Metadata = {
  title: "Contactos e Inscrição",
  description,
  alternates: { canonical: "/contactos/" },
  openGraph: pageOpenGraph({
    url: "/contactos/",
    title: "Contactos e Inscrição · Suez Academy",
    description,
  }),
};

export default function Page() {
  return (
    <Suspense>
      <ContactView />
    </Suspense>
  );
}
