import { notFound } from "next/navigation";
import type { Lang } from "@/data/brand";
import { LANGS } from "@/data/translations";
import { Site } from "@/components/Site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  return <Site lang={lang as Lang} />;
}
