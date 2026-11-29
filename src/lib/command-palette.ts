export interface SearchableCommandItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly keywords: readonly string[];
  readonly href: string;
  readonly isExternal?: boolean;
}

/**
 * Pure filter/rank helper for the Ctrl+K Command Palette.
 * Places title-prefix matches first, followed by substring matches across title, description, category, and keywords.
 */
export function filterCommandItems<T extends SearchableCommandItem>(
  query: string,
  items: readonly T[],
): T[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [...items];
  }

  const prefixMatches: T[] = [];
  const otherMatches: T[] = [];

  for (const item of items) {
    const titleLower = item.title.toLowerCase();
    const descLower = item.description.toLowerCase();
    const catLower = item.category.toLowerCase();
    const keywordMatch = item.keywords.some((kw) => kw.toLowerCase().includes(normalized));

    if (titleLower.startsWith(normalized)) {
      prefixMatches.push(item);
    } else if (
      titleLower.includes(normalized) ||
      descLower.includes(normalized) ||
      catLower.includes(normalized) ||
      keywordMatch
    ) {
      otherMatches.push(item);
    }
  }

  return [...prefixMatches, ...otherMatches];
}
