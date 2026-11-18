import { cacheLife } from "next/cache";
import { supabase } from "@/shared/lib/supabase";
import type { Difficulty, LectureCard } from "@/shared/domain/types";

interface LectureCardRow {
  id: number;
  sub_category_id: number;
  title: string;
  thumbnail_url: string | null;
  difficulty: Difficulty;
  video_count: number;
  first_youtube_video_id: string | null;
}

function toCard(r: LectureCardRow): LectureCard {
  return {
    id: r.id,
    subCategoryId: r.sub_category_id,
    title: r.title,
    thumbnailUrl: r.thumbnail_url,
    difficulty: r.difficulty,
    videoCount: r.video_count,
    firstYoutubeVideoId: r.first_youtube_video_id,
  };
}

export async function findAllCards(): Promise<LectureCard[]> {
  "use cache";
  cacheLife("hours");

  const { data, error } = await supabase
    .from("lecture_card")
    .select("*")
    .order("id")
    .returns<LectureCardRow[]>();
  if (error) throw error;
  return data.map(toCard);
}

export async function findAllLectureIds(): Promise<number[]> {
  "use cache";
  cacheLife("hours");

  const { data, error } = await supabase.from("lecture").select("id").returns<{ id: number }[]>();
  if (error) throw error;
  return data.map((r) => r.id);
}

/** Not cached: every search term is different. `term` must already be escaped for ILIKE. */
export async function searchCards(term: string): Promise<LectureCard[]> {
  const { data, error } = await supabase.rpc("search_lectures", { q: term });
  if (error) throw error;
  return ((data ?? []) as LectureCardRow[]).map(toCard);
}
