// 글 분류. 순서대로 메뉴에 나옵니다. 값을 바꾸면 scripts/draft.mjs 와 scripts/daily-draft-task.md 도 함께 고치세요.
export const CATEGORIES = ['politics', 'economy', 'society', 'world', 'entertainment', 'sports', 'tech'] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<'ko' | 'en', Record<Category, string>> = {
  ko: { politics: '정치', economy: '경제', society: '사회·생활', world: '국제', entertainment: '연예', sports: '스포츠', tech: 'IT·게임' },
  en: { politics: 'Politics', economy: 'Business', society: 'Life', world: 'World', entertainment: 'Entertainment', sports: 'Sports', tech: 'Tech & Games' },
};
