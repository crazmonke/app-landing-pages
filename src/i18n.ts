import { getCollection, type CollectionEntry } from 'astro:content';
import type { Category } from './categories';

export const LANGS = ['ko', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'ko';

// 한국어는 루트(/), 다른 언어는 /<lang>/ 아래에 둡니다.
export const prefix = (lang: Lang) => (lang === DEFAULT_LANG ? '' : `/${lang}`);

export const UI = {
  ko: {
    locale: 'ko-KR',
    ogLocale: 'ko_KR',
    siteDescription: '지금 화제가 된 이슈를 여러 출처로 확인하고 핵심만 정리하는 블로그',
    blog: '블로그',
    apps: '개발한 앱',
    about: '소개',
    privacy: '개인정보처리방침',
    contact: '문의하기',
    backToList: '← 글 목록으로',
    updated: '수정',
    sources: '참고한 자료',
    switchTo: 'English',
    empty: '아직 글이 없습니다.',
    all: '전체',
    archive: '월별 보관함',
    search: '검색',
    searchPlaceholder: '제목, 요약, 태그로 검색',
    searchHint: '찾고 싶은 단어를 입력하세요. 여러 단어를 띄어 쓰면 모두 들어간 글을 찾습니다.',
    searchNone: '검색 결과가 없습니다. 더 짧은 단어로 찾아보세요.',
    searchError: '검색 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.',
    searchMore: '더 보기',
    related: '함께 읽어볼 글',
    newer: '← 최신 글',
    older: '이전 글 →',
    pagerLabel: '페이지 이동',
    categoryLabel: '분류',
  },
  en: {
    locale: 'en-US',
    ogLocale: 'en_US',
    siteDescription: 'Trending stories, fact-checked across multiple sources and explained in plain language.',
    blog: 'Blog',
    apps: 'Apps',
    about: 'About',
    privacy: 'Privacy',
    contact: 'Contact',
    backToList: '← All posts',
    updated: 'Updated',
    sources: 'Sources',
    switchTo: '한국어',
    empty: 'No posts yet.',
    all: 'All',
    archive: 'Archive',
    search: 'Search',
    searchPlaceholder: 'Search titles, summaries and tags',
    searchHint: 'Type a word to search. With several words, posts containing all of them are shown.',
    searchNone: 'No results. Try a shorter word.',
    searchError: 'Could not load the search data. Please try again in a moment.',
    searchMore: 'Show more',
    related: 'Related posts',
    newer: '← Newer',
    older: 'Older →',
    pagerLabel: 'Pages',
    categoryLabel: 'Categories',
  },
} as const;

export type Post = CollectionEntry<'blog'>;

// 글 id는 "<lang>/<slug>" 형태입니다 (src/content/blog/ko/hello.md → "ko/hello").
export const postLang = (post: Post) => post.id.split('/')[0] as Lang;
export const postSlug = (post: Post) => post.id.split('/').slice(1).join('/');
export const postUrl = (post: Post) => `${prefix(postLang(post))}/blog/${postSlug(post)}/`;

// 목록 한 페이지에 보여줄 글 수
export const PAGE_SIZE = 30;

async function loadPosts(lang: Lang) {
  const posts = await getCollection('blog', (p) => !p.data.draft && postLang(p) === lang);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
// 모든 페이지가 같은 목록을 쓰므로 빌드 때는 한 번만 읽습니다. (개발 서버는 글 수정이 바로 보이게 매번 읽음)
const cache = new Map<Lang, Promise<Post[]>>();
export function getPosts(lang: Lang): Promise<Post[]> {
  if (!import.meta.env.PROD) return loadPosts(lang);
  if (!cache.has(lang)) cache.set(lang, loadPosts(lang));
  return cache.get(lang)!;
}

// 목록 주소. 1페이지는 기존 주소(/)를 그대로 씁니다.
export const listBase = (lang: Lang, category?: Category) => `${prefix(lang)}/${category ? `category/${category}/` : ''}`;
export const listUrl = (lang: Lang, page = 1, category?: Category) =>
  `${listBase(lang, category)}${page > 1 ? `page/${page}/` : ''}`;
export const pageCount = (total: number) => Math.max(1, Math.ceil(total / PAGE_SIZE));

// 월별 묶음 ('2026-12' → 글 목록), 최신 달부터
export async function getMonths(lang: Lang) {
  const months = new Map<string, Post[]>();
  for (const p of await getPosts(lang)) {
    const key = p.data.pubDate.toISOString().slice(0, 7);
    if (!months.has(key)) months.set(key, []);
    months.get(key)!.push(p);
  }
  return months;
}
export const formatMonth = (key: string, lang: Lang) =>
  new Date(`${key}-01T00:00:00Z`).toLocaleDateString(UI[lang].locale, { year: 'numeric', month: 'long', timeZone: 'UTC' });

// 관련 글: 겹치는 태그(드문 태그일수록 높은 점수) → 모자라면 같은 분류에서 날짜가 가까운 글
export async function getRelated(post: Post, count = 4) {
  const lang = postLang(post);
  const posts = await getPosts(lang);
  const index = await getTagIndex(lang);
  const near = (p: Post) => Math.abs(p.data.pubDate.valueOf() - post.data.pubDate.valueOf());
  const score = new Map<Post, number>();
  for (const tag of new Set(post.data.tags)) {
    const same = index.get(tag) ?? [];
    for (const p of same) if (p.id !== post.id) score.set(p, (score.get(p) ?? 0) + 1 / Math.log2(same.length + 1));
  }
  const picked = [...score].sort((a, b) => b[1] - a[1] || near(a[0]) - near(b[0])).slice(0, count).map(([p]) => p);
  if (picked.length < count && post.data.category) {
    const rest = posts.filter((p) => p.id !== post.id && p.data.category === post.data.category && !picked.includes(p));
    picked.push(...rest.sort((a, b) => near(a) - near(b)).slice(0, count - picked.length));
  }
  return picked;
}
const tagCache = new Map<Lang, Map<string, Post[]>>();
async function getTagIndex(lang: Lang) {
  if (import.meta.env.PROD && tagCache.has(lang)) return tagCache.get(lang)!;
  const index = new Map<string, Post[]>();
  for (const p of await getPosts(lang)) for (const tag of new Set(p.data.tags)) {
    if (!index.has(tag)) index.set(tag, []);
    index.get(tag)!.push(p);
  }
  tagCache.set(lang, index);
  return index;
}

// 같은 파일 이름을 가진 다른 언어 글을 번역본으로 봅니다.
export async function getTranslations(post: Post) {
  const slug = postSlug(post);
  const all = await getCollection('blog', (p) => !p.data.draft && postSlug(p) === slug);
  return all.map((p) => ({ lang: postLang(p), href: postUrl(p) }));
}

export const formatDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(UI[lang].locale, { year: 'numeric', month: 'long', day: 'numeric' });
