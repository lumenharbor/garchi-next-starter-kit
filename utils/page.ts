import { Metadata } from "next";
import { garchi } from "./garchi";
import { notFound } from "next/navigation";

export type PreviewToken = string | string[] | undefined;

// Production shows published content, unless the request has the preview token.
// "next dev" shows drafts.
function getMode(previewToken: PreviewToken): "draft" | "live" {
  if (process.env.NODE_ENV !== "production") {
    return "draft";
  }

  const expected = process.env.GARCHI_PREVIEW_TOKEN;

  // A blank token never matches, so previews stay off until one is set.
  return expected && previewToken === expected ? "draft" : "live";
}

export async function getPageMetaData(slug: string, previewToken?: PreviewToken): Promise<Metadata> {
  const page = await getPage(slug, previewToken);

  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      images: [
        {
          url: page.image || "",
        },
      ],
    },
  };
}

export async function getPage(slug: string, previewToken?: PreviewToken) {
  try {
    return await garchi.headless.getPage({
      slug,
      space_uid: process.env.GARCHI_SPACE_UID as string,
      mode: getMode(previewToken),
    });
  } catch (error) {
    // The SDK throws the API's reply, which has a message but no HTTP status.
    const message = (error as { message?: string })?.message;

    if (message === "Page not found") {
      notFound();
    }

    throw new Error(`Garchi API error: ${message ?? "unknown error"}`);
  }
}
