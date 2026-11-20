import { cacheLife } from "next/cache";
import { supabase } from "@/shared/lib/supabase";
import type { ChannelVideo, Difficulty, LectureDetail } from "@/shared/domain/types";

interface LectureDetailRow {
  id: number;
  sub_category_id: number;
  title: string;
  thumbnail_url: string | null;
  difficulty: Difficulty;
  sub_category: {
    id: number;
    main_category_id: number;
    slug: string;
    name: string;
    sort_order: number;
    main_category: { id: number; slug: string; name: string; sort_order: number };
  };
  video: {
    id: number;
    lecture_id: number;
    youtube_video_id: string;
    title: string;
    duration_sec: number;
    description: string;
    learning_order: number;
    channel: { id: number; name: string; youtube_channel_url: string; thumbnail_url: string | null };
  }[];
}

/** A lecture with its videos in learning order, each joined with its channel (source). */
export async function findLectureDetail(lectureId: number): Promise<LectureDetail | null> {
  "use cache";
  cacheLife("hours");

  const { data, error } = await supabase
    .from("lecture")
    .select(
      `id, sub_category_id, title, thumbnail_url, difficulty,
       sub_category(id, main_category_id, slug, name, sort_order,
         main_category(id, slug, name, sort_order)),
       video(id, lecture_id, youtube_video_id, title, duration_sec, description, learning_order,
         channel(id, name, youtube_channel_url, thumbnail_url))`,
    )
    .eq("id", lectureId)
    .order("learning_order", { referencedTable: "video" })
    .returns<LectureDetailRow[]>()
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;

  const sub = data.sub_category;
  const main = sub.main_category;
  return {
    lecture: {
      id: data.id,
      subCategoryId: data.sub_category_id,
      title: data.title,
      thumbnailUrl: data.thumbnail_url,
      difficulty: data.difficulty,
    },
    mainCategory: { id: main.id, slug: main.slug, name: main.name, sortOrder: main.sort_order },
    subCategory: {
      id: sub.id,
      mainCategoryId: sub.main_category_id,
      slug: sub.slug,
      name: sub.name,
      sortOrder: sub.sort_order,
    },
    videos: data.video.map((v) => ({
      id: v.id,
      lectureId: v.lecture_id,
      youtubeVideoId: v.youtube_video_id,
      title: v.title,
      durationSec: v.duration_sec,
      description: v.description,
      learningOrder: v.learning_order,
      channel: {
        id: v.channel.id,
        name: v.channel.name,
        youtubeChannelUrl: v.channel.youtube_channel_url,
        thumbnailUrl: v.channel.thumbnail_url,
      },
    })),
  };
}

interface ChannelVideoRow {
  channel_id: number;
  lecture_id: number;
  youtube_video_id: string;
  title: string;
  duration_sec: number;
  lecture: { title: string };
}

/** Every video of the given channels, newest lecture last, for the channel card on the Learning page. */
export async function findVideosByChannels(channelIds: number[]): Promise<ChannelVideo[]> {
  "use cache";
  cacheLife("hours");

  if (channelIds.length === 0) return [];
  const { data, error } = await supabase
    .from("video")
    .select("channel_id, lecture_id, youtube_video_id, title, duration_sec, lecture(title)")
    .in("channel_id", channelIds)
    .order("lecture_id")
    .order("learning_order")
    .returns<ChannelVideoRow[]>();
  if (error) throw error;
  return data.map((v) => ({
    channelId: v.channel_id,
    lectureId: v.lecture_id,
    lectureTitle: v.lecture.title,
    youtubeVideoId: v.youtube_video_id,
    title: v.title,
    durationSec: v.duration_sec,
  }));
}
