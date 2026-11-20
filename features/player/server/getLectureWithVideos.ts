import { findAllLectureIds } from "@/data/LectureRepository";
import { findLectureDetail, findVideosByChannels } from "@/data/VideoRepository";
import type { ChannelVideo, LectureDetail } from "@/shared/domain/types";

export async function getLectureWithVideos(lectureIdParam: string): Promise<LectureDetail | null> {
  if (!/^\d+$/.test(lectureIdParam)) return null;
  return findLectureDetail(Number(lectureIdParam));
}

export const getAllLectureIds = findAllLectureIds;

/** Videos of each channel appearing in this lecture, keyed by channel id (one entry per YouTube video). */
export async function getChannelVideos(detail: LectureDetail): Promise<Record<number, ChannelVideo[]>> {
  const ids = [...new Set(detail.videos.map((v) => v.channel.id))].sort((a, b) => a - b);
  const byChannel: Record<number, ChannelVideo[]> = {};
  for (const v of await findVideosByChannels(ids)) {
    const list = (byChannel[v.channelId] ??= []);
    if (!list.some((x) => x.youtubeVideoId === v.youtubeVideoId)) list.push(v);
  }
  return byChannel;
}
