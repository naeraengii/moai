import { findAllLectureIds } from "@/data/LectureRepository";
import { findLectureDetail } from "@/data/VideoRepository";
import type { LectureDetail } from "@/shared/domain/types";

export async function getLectureWithVideos(lectureIdParam: string): Promise<LectureDetail | null> {
  if (!/^\d+$/.test(lectureIdParam)) return null;
  return findLectureDetail(Number(lectureIdParam));
}

export const getAllLectureIds = findAllLectureIds;
