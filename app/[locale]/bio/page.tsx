import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BioPage } from "@/components/site/bio/BioPage";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionary";

export async function generateMetadata({ params }: PageProps<"/[locale]/bio">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: t.bio.pageTitle,
    description: t.bio.pageDescription,
    alternates: { canonical: `/${locale}/bio`, languages: { en: "/en/bio", es: "/es/bio" } },
  };
}

/** The long biography, linked from the home page's guitar section. */
export default async function Page({ params }: PageProps<"/[locale]/bio">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <BioPage locale={locale} t={getDictionary(locale)} />;
}
