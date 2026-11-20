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

/** Other lectures to suggest after this one: same sub-category first, then the rest of its main category. */
export async function getRelatedLectures(main: CategoryTree, subCategoryId: number, lectureId: number, limit = 4) {
  const cards = (await findAllCards()).filter((c) => c.id !== lectureId);
  const sameSub = cards.filter((c) => c.subCategoryId === subCategoryId);
  const subIds = new Set(main.subCategories.map((s) => s.id));
  const sameMain = cards.filter((c) => c.subCategoryId !== subCategoryId && subIds.has(c.subCategoryId));
  return [...sameSub, ...sameMain].slice(0, limit);
}
