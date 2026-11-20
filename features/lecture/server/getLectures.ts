import { findAllCards } from "@/data/LectureRepository";
import type { CategoryTree, LectureCard, SubCategory } from "@/shared/domain/types";

export interface LectureSection {
  subCategory: SubCategory;
  lectures: LectureCard[];
}

export async function getLecturesBySubCategory(subCategoryId: number): Promise<LectureCard[]> {
  const cards = await findAllCards();
  return cards.filter((c) => c.subCategoryId === subCategoryId);
}

/** Lectures of a main category grouped by sub-category, in sidebar order. */
export async function getLectureSections(main: CategoryTree): Promise<LectureSection[]> {
  const cards = await findAllCards();
  return main.subCategories.map((sub) => ({
    subCategory: sub,
    lectures: cards.filter((c) => c.subCategoryId === sub.id),
  }));
}

