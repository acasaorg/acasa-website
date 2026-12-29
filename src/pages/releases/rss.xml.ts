import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@/lib/site';

export async function GET(context: APIContext) {
  const releases = (await getCollection('releases')).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf(),
  );

  return rss({
    title: `${SITE.name} Releases`,
    description: 'Published acasa releases synced from acasaorg/acasa.',
    site: context.site ?? SITE.url,
    items: releases.map((release) => ({
      title: `${release.data.tag} — ${release.data.title}`,
      pubDate: release.data.publishedAt,
      description: release.data.summary,
      link: `/releases/${release.id}/`,
    })),
  });
}
