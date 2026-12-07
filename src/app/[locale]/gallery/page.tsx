import { Flex, Schema } from "@once-ui-system/core";
import GalleryView from "@/components/gallery/GalleryView";
import { baseURL, gallery, person } from "@/resources";
import { localizedPath } from "@/i18n/config";
import { resolveLocale } from "@/i18n/server";
import { pageMetadata } from "@/i18n/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  return pageMetadata({
    locale,
    path: gallery.path,
    title: gallery.title,
    description: gallery.description,
    image: `/api/og/generate?title=${encodeURIComponent(gallery.title)}`,
  });
}

export default async function Gallery({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  return (
    <Flex maxWidth="l">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={gallery.title}
        description={gallery.description}
        path={localizedPath(locale, gallery.path)}
        image={`/api/og/generate?title=${encodeURIComponent(gallery.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${localizedPath(locale, gallery.path)}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <GalleryView />
    </Flex>
  );
}
