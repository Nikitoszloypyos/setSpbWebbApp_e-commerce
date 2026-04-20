import type { CatalogSnapshot, Product } from '../shared/types.js';

interface DuplicateSlugExample {
  slug: string;
  productIds: string[];
}

interface ProductIssueExample {
  id: string;
  name: string;
}

export interface CatalogSnapshotValidationReport {
  isFrontendReady: boolean;
  criticalErrors: string[];
  warnings: string[];
  productsCount: number;
  categoriesCount: number;
  productsWithoutImage: number;
  productsWithoutBrand: number;
  productsWithoutDescription: number;
  productsWithZeroPrice: number;
  productsWithUnknownCategory: number;
  duplicateSlugGroups: number;
  duplicateSlugExamples: DuplicateSlugExample[];
  unknownCategoryExamples: ProductIssueExample[];
  zeroPriceExamples: ProductIssueExample[];
}

const LIMIT = 10;

const toProductIssueExample = (product: Product): ProductIssueExample => ({
  id: product.id,
  name: product.name,
});

const buildCriticalErrors = (report: Omit<CatalogSnapshotValidationReport, 'isFrontendReady' | 'criticalErrors' | 'warnings'>): string[] => {
  const errors: string[] = [];

  if (report.productsCount === 0) {
    errors.push('Snapshot does not contain products.');
  }

  if (report.categoriesCount === 0) {
    errors.push('Snapshot does not contain categories.');
  }

  if (report.productsWithUnknownCategory > 0) {
    errors.push(`Snapshot contains ${report.productsWithUnknownCategory} products with unknown categories.`);
  }

  if (report.duplicateSlugGroups > 0) {
    errors.push(`Snapshot contains ${report.duplicateSlugGroups} duplicate product slug groups.`);
  }

  return errors;
};

const buildWarnings = (report: Omit<CatalogSnapshotValidationReport, 'isFrontendReady' | 'criticalErrors' | 'warnings'>): string[] => {
  const warnings: string[] = [];

  if (report.productsWithoutImage > 0) {
    warnings.push(`${report.productsWithoutImage} products do not have a resolved main image.`);
  }

  if (report.productsWithoutBrand > 0) {
    warnings.push(`${report.productsWithoutBrand} products do not have a brand.`);
  }

  if (report.productsWithoutDescription > 0) {
    warnings.push(`${report.productsWithoutDescription} products do not have a description.`);
  }

  if (report.productsWithZeroPrice > 0) {
    warnings.push(`${report.productsWithZeroPrice} products have zero or negative price.`);
  }

  return warnings;
};

export const validateCatalogSnapshot = (
  snapshot: CatalogSnapshot
): CatalogSnapshotValidationReport => {
  const categoryIds = new Set(snapshot.categories.map((category) => category.id));
  const productsBySlug = new Map<string, Product[]>();

  for (const product of snapshot.products) {
    const products = productsBySlug.get(product.seo.slug) ?? [];
    products.push(product);
    productsBySlug.set(product.seo.slug, products);
  }

  const duplicateSlugEntries = [...productsBySlug.entries()].filter(([, products]) => products.length > 1);
  const productsWithUnknownCategory = snapshot.products.filter(
    (product) => !categoryIds.has(product.categoryId)
  );
  const productsWithZeroPrice = snapshot.products.filter((product) => product.price <= 0);

  const baseReport = {
    productsCount: snapshot.products.length,
    categoriesCount: snapshot.categories.length,
    productsWithoutImage: snapshot.products.filter((product) => !product.mainImage).length,
    productsWithoutBrand: snapshot.products.filter((product) => !product.brand).length,
    productsWithoutDescription: snapshot.products.filter((product) => !product.description).length,
    productsWithZeroPrice: productsWithZeroPrice.length,
    productsWithUnknownCategory: productsWithUnknownCategory.length,
    duplicateSlugGroups: duplicateSlugEntries.length,
    duplicateSlugExamples: duplicateSlugEntries.slice(0, LIMIT).map(([slug, products]) => ({
      slug,
      productIds: products.map((product) => product.id),
    })),
    unknownCategoryExamples: productsWithUnknownCategory.slice(0, LIMIT).map(toProductIssueExample),
    zeroPriceExamples: productsWithZeroPrice.slice(0, LIMIT).map(toProductIssueExample),
  };
  const criticalErrors = buildCriticalErrors(baseReport);

  return {
    isFrontendReady: criticalErrors.length === 0,
    criticalErrors,
    warnings: buildWarnings(baseReport),
    ...baseReport,
  };
};
