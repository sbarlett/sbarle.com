import { Geist } from "next/font/google";
import type { ReactNode } from "react";
import { profiles, type Locale } from "@/content/profile";
import { site } from "@/content/site";
import "@/app/globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const HIDE_WITHOUT_SCRIPT = ".needs-script{display:none!important}";

export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  const { htmlLang, description } = profiles[locale];
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description,
    url: site.url,
    email: site.email,
    sameAs: site.links.map((link) => link.url),
    address: {
      "@type": "PostalAddress",
      addressLocality: "La Plata",
      addressRegion: "Buenos Aires",
      addressCountry: "AR",
    },
  };

  return (
    <html lang={htmlLang} className={geist.variable}>
      <head>
        <noscript>
          <style>{HIDE_WITHOUT_SCRIPT}</style>
        </noscript>
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
