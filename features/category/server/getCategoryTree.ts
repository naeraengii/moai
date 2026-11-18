import { findCategoryTree } from "@/data/CategoryRepository";
import type { CategoryTree, SubCategory } from "@/shared/domain/types";

export const getCategoryTree = findCategoryTree;

export async function getMainCategory(mainSlug: string): Promise<CategoryTree | null> {
  const tree = await findCategoryTree();
  return tree.find((m) => m.slug === mainSlug) ?? null;
}

export async function getSubCategory(
  mainSlug: string,
  subSlug: string,
): Promise<{ main: CategoryTree; sub: SubCategory } | null> {
  const main = await getMainCategory(mainSlug);
  const sub = main?.subCategories.find((s) => s.slug === subSlug);
  return main && sub ? { main, sub } : null;
}
