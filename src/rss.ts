import rss from '@astrojs/rss';
import { SITE_TITLE } from './consts';
import { UI, getPosts, postUrl, type Lang } from './i18n';

export async function buildRss(lang: Lang, site: URL | undefined) {
  // 구독기가 매번 전체를 받지 않도록 최근 글만 담습니다.
  const posts = (await getPosts(lang)).slice(0, 50);
  return rss({
    title: SITE_TITLE,
    description: UI[lang].siteDescription,
    site: site!,
    customData: `<language>${UI[lang].locale}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postUrl(post),
    })),
  });
}
