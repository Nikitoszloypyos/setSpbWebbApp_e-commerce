export const toArray = <T>(value: T | T[] | undefined | null): T[] => {
  if (Array.isArray(value)) {
    return value;
  }

  if (value == null) {
    return [];
  }

  return [value];
};

export const trimText = (value: unknown): string | null => {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export const uniqueStrings = (values: Array<string | null | undefined>): string[] => {
  const seen = new Set<string>();

  for (const value of values) {
    if (!value) {
      continue;
    }

    seen.add(value);
  }

  return [...seen];
};

export const slugify = (value: string): string => {
  return value
    .toLowerCase()
    .replace(/ё/g, 'e')
    .replace(/[^a-zа-я0-9]+/gi, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');
};

export const parseInteger = (value: string | null): number | null => {
  if (!value) {
    return null;
  }

  const normalized = value.replace(/\s+/g, '').replace(',', '.');
  const parsed = Number(normalized);

  if (!Number.isFinite(parsed)) {
    return null;
  }

  return Math.round(parsed);
};
