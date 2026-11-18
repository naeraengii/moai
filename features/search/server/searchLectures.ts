import { searchCards } from "@/data/LectureRepository";
import type { LectureCard } from "@/shared/domain/types";

export const MAX_QUERY_LENGTH = 50;

export function normalizeQuery(raw: string | string[] | null | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return (value ?? "").trim().slice(0, MAX_QUERY_LENGTH);
}

/** Matches lecture title, sub-category name and video title (case-insensitive, partial). */
export async function searchLectures(query: string): Promise<LectureCard[]> {
  const q = normalizeQuery(query);
  if (!q) return [];
  const escaped = q.replace(/[\\%_]/g, "\\$&");
  return searchCards(escaped);
}
