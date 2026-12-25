import Page from "@/components/garchi/Page";
import { getPageMetaData, PreviewToken } from "@/utils/page";
import { Metadata } from "next";

type Props = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<{ preview_token?: PreviewToken }>;
};

function resolveSlug(segments?: string[]): string {
  if (!segments || segments.length === 0) {
    return "/";
  }

  return segments.join("/");
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const slug = resolveSlug((await params).slug);
  const { preview_token } = await searchParams;
  const metadata = await getPageMetaData(slug, preview_token);
  return metadata;
}

export default async function DynamicPage({ params, searchParams }: Props) {
  const slug = resolveSlug((await params).slug);
  const { preview_token } = await searchParams;

  return <Page slug={slug} previewToken={preview_token} />;
}
