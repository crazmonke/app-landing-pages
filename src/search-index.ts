import { getPosts, postSlug, type Lang } from './i18n';

// 검색 페이지가 읽는 가벼운 목록: [주소, 제목, 요약, 태그, 날짜, 분류]
export async function buildSearchIndex(lang: Lang) {
  const rows = (await getPosts(lang)).map((p) => [
    postSlug(p), p.data.title, p.data.description, p.data.tags.join(' '),
    p.data.pubDate.toISOString().slice(0, 10), p.data.category ?? '',
  ]);
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
