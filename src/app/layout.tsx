import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Bit } from "@/components/site/Bit";
import { JsonLd } from "@/components/site/JsonLd";
import { SITE_URL, contact, socials } from "@/content/academy";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--font-archivo" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jetbrains" });

const DEFAULT_TITLE = "Suez Academy · Cursos de Programação e Tech em Luanda";
const DEFAULT_DESCRIPTION =
  "A escola prática da Suez Inovações em Luanda: cursos de programação, DevOps, cloud, redes, cibersegurança, produto e carreira. Presencial e online em Angola.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: "%s · Suez Academy" },
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_AO",
    url: SITE_URL,
    siteName: "Suez Academy",
    title: DEFAULT_TITLE,
    description: "Aprende a programar o futuro. Formação prática em programação, DevOps, cloud, redes e cibersegurança em Luanda, Angola.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Suez Academy — Formação prática em tecnologia em Luanda" }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: "Aprende a programar o futuro. Formação prática em tecnologia em Luanda, Angola.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Suez Academy",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: DEFAULT_DESCRIPTION,
  parentOrganization: {
    "@type": "Organization",
    name: "Suez Inovações",
    url: "https://www.suez.co.ao",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.address.slice(0, 2).join(", "),
    addressLocality: "Luanda",
    addressCountry: "AO",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: contact.phone.replace(/\s+/g, "-"),
    email: contact.email,
    contactType: "admissions",
    availableLanguage: ["Portuguese"],
  },
  sameAs: socials.filter((s) => s.id !== "whatsapp").map((s) => s.href),
};

export const viewport: Viewport = { themeColor: "#050a14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-AO" className={`${archivo.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={organizationJsonLd} />
        <a href="#conteudo" className="btn fixed left-4 top-4 z-60 -translate-y-24 focus:translate-y-0">
          Saltar para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <Bit />
      </body>
    </html>
  );
}
