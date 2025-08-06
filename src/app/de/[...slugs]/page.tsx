import { isValidPage, normalizeSlugs } from "@/lib/pages";
import { notFound } from "next/navigation";

export interface SlugsDeProps {
  params: Promise<{ slugs: string | string[] }>;
}

export default async function SlugsDe({ params }: SlugsDeProps) {
  const { slugs } = await params;

  const path = normalizeSlugs(slugs);

  const isValid = isValidPage(path, "de");

  if (!isValid) {
    notFound();
  }

  return <main>{path}</main>;
}
