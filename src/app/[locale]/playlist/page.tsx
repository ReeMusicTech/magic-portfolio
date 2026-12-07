import { Schema } from "@once-ui-system/core";
import { baseURL } from "@/resources";
import { getI18nFromParams } from "@/i18n/server";
import { localizedPath } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import MusicPlaylists from "@/components/playlist/MusicPlaylists";
import { getPrograms } from "@/components/playlist/Posts";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, content } = await getI18nFromParams(params);
  const { playlist } = content;
  return pageMetadata({
    locale,
    path: playlist.path,
    title: playlist.title,
    description: playlist.description,
    image: `/api/og/generate?title=${encodeURIComponent(playlist.title)}`,
  });
}

export default async function Playlist({ params }: Props) {
  const { locale, content } = await getI18nFromParams(params);
  const { playlist, person } = content;

  return (
    <>
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={playlist.title}
        description={playlist.description}
        path={localizedPath(locale, playlist.path)}
        image={`/api/og/generate?title=${encodeURIComponent(playlist.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${localizedPath(locale, playlist.path)}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      
      {/* Main Content */}
      <MusicPlaylists programs={getPrograms(locale)} showSupport={true} />
    </>
  );
}