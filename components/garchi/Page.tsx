// server component

import GarchiComponent from "./GarchiComponent";
import { getPage, PreviewToken } from "@/utils/page";
import JsonLd from "./JsonLd";

type Props = {
  slug: string;
  previewToken?: PreviewToken;
};

export default async function Page({ slug, previewToken }: Props) {
  const page = await getPage(slug, previewToken);


  return (
    <>
      {page.sections?.map((section, index) => (
        <GarchiComponent key={index} section={section} />
      ))}
      <JsonLd jsonLd={page.json_ld} />
    </>
  );
}
