export type Difficulty = "초급" | "중급" | "고급";

export interface MainCategory {
  id: number;
  slug: string;
  name: string;
  sortOrder: number;
}

export interface SubCategory {
  id: number;
  mainCategoryId: number;
  slug: string;
  name: string;
  sortOrder: number;
}

export interface CategoryTree extends MainCategory {
  subCategories: SubCategory[];
}

export interface Channel {
  id: number;
  name: string;
  youtubeChannelUrl: string;
  thumbnailUrl: string | null;
}

export interface Lecture {
  id: number;
  subCategoryId: number;
  title: string;
  thumbnailUrl: string | null;
  difficulty: Difficulty;
}

/** Lecture as shown on a card (lecture_card view). */
export interface LectureCard extends Lecture {
  videoCount: number;
  firstYoutubeVideoId: string | null;
}

export interface Video {
  id: number;
  lectureId: number;
  youtubeVideoId: string;
  title: string;
  durationSec: number;
  description: string;
  learningOrder: number;
  channel: Channel;
}

export interface LectureDetail {
  lecture: Lecture;
  mainCategory: MainCategory;
  subCategory: SubCategory;
  videos: Video[];
}
