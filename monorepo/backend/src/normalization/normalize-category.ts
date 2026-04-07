import type { Category, ParsedYmlCategory } from '../shared/types.js';
import { slugify } from '../shared/utils.js';

export const normalizeCategory = (category: ParsedYmlCategory): Category => {
  return {
    id: category.id,
    parentId: category.parentId,
    name: category.name,
    slug: slugify(category.name),
    seo: {
      title: category.name,
      description: `Категория ${category.name}`,
    },
  };
};
