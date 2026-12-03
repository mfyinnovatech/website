import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { site } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageGraph, pageUrl } from "@/lib/seo";

/* German legal notice (§ 5 DDG). German only: see isAvailable in i18n/config. */

type Params = { locale: string };
const path = "/impressum";
const title = "Impressum";
const description = "Impressum der MFYINNOVATECH LLC: Anbieterkennzeichnung, Vertretung und Kontakt.";

/* Set name, address and email to publish the EU representative (Art. 27 GDPR) */
const EU_REPRESENTATIVE: { name: string; address: string; email: string } | null = null as {
  name: string;
  address: string;
  email: string;
} | null;

async function germanOnly(params: Promise<Params>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "de") notFound();
  return locale;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const locale = await germanOnly(params);
  return { title, description, alternates: { canonical: pageUrl(locale, path), languages: { de: pageUrl(locale, path) } } };
}

export default async function ImpressumPage({ params }: { params: Promise<Params> }) {
  const locale = await germanOnly(params);
  const a = site.address;
  return (
    <>
      <JsonLd data={pageGraph(locale, { type: "WebPage", path, name: title, description, trail: [{ name: title, path }] })} />
      <PageHeader eyebrow="Rechtliches" title={title} lead="Angaben gemäß § 5 DDG" />
      <Prose>
        <h2>Anbieter</h2>
        <p>
          {site.legalName}
          <br />
          {a.street}
          <br />
          {a.city}, {a.region} {a.postalCode}
          <br />
          USA
        </p>
        <p>Rechtsform: Limited Liability Company (LLC) nach US-amerikanischem Recht</p>
        <h2>Vertreten durch</h2>
        <p>Maryam Mehboob</p>
        <h2>Kontakt</h2>
        <p>
          Telefon: <a href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a>
          <br />
          E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        {EU_REPRESENTATIVE && (
          <>
            <h2>Vertreter in der Europäischen Union (Art. 27 DSGVO)</h2>
            <p>
              {EU_REPRESENTATIVE.name}
              <br />
              {EU_REPRESENTATIVE.address}
              <br />
              E-Mail: <a href={`mailto:${EU_REPRESENTATIVE.email}`}>{EU_REPRESENTATIVE.email}</a>
            </p>
          </>
        )}
        <h2>Inhaltlich verantwortlich</h2>
        <p>Maryam Mehboob, Anschrift wie oben</p>
      </Prose>
    </>
  );
}
