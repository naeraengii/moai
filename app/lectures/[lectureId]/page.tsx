import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getMainCategory } from "@/features/category/server/getCategoryTree";
import { EmptyState } from "@/features/lecture/components/EmptyState";
import { LectureGrid } from "@/features/lecture/components/LectureGrid";
import { getRelatedLectures } from "@/features/lecture/server/getLectures";
import { Breadcrumb } from "@/features/player/components/Breadcrumb";
import { LearningView, LearningViewFallback } from "@/features/player/components/LearningView";
import { getAllLectureIds, getChannelVideos, getLectureWithVideos } from "@/features/player/server/getLectureWithVideos";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { CardGridSkeleton } from "@/shared/ui/Skeleton";

type Props = PageProps<"/lectures/[lectureId]">;

export async function generateStaticParams() {
  const ids = await getAllLectureIds();
  return ids.map((id) => ({ lectureId: String(id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const detail = await getLectureWithVideos((await params).lectureId);
  return { title: detail?.lecture.title ?? "강의" };
}

async function LearningContent({ params }: Pick<Props, "params">) {
  const detail = await getLectureWithVideos((await params).lectureId);
  if (!detail) notFound();
  const { lecture, mainCategory, subCategory, videos } = detail;
  const main = await getMainCategory(mainCategory.slug);
  const channelVideos = await getChannelVideos(detail);
  const related = main ? await getRelatedLectures(main, subCategory.id, lecture.id) : [];

  return (
    <>
      <Breadcrumb
        items={[
          { label: mainCategory.name, href: `/dashboard/${mainCategory.slug}` },
          { label: subCategory.name, href: `/dashboard/${mainCategory.slug}/${subCategory.slug}` },
          { label: lecture.title },
        ]}
      />
      {videos.length > 0 ? (
        // ?v= is read only in the browser, inside this boundary, so the page stays prerendered.
        <Suspense fallback={<LearningViewFallback lecture={lecture} videos={videos} channelVideos={channelVideos} />}>
          <LearningView lecture={lecture} videos={videos} channelVideos={channelVideos} />
        </Suspense>
      ) : (
        <EmptyState sticker="empty" title="이 강의에는 아직 등록된 영상이 없습니다." />
      )}
      {related.length > 0 && (
        <section className="mt-16 flex flex-col gap-5 border-t border-[var(--color-stroke-neutral-muted)] pt-10">
          <SectionHeader
            title={`${mainCategory.name} 강의 더 보기`}
            href={`/dashboard/${mainCategory.slug}`}
            linkLabel="전체 보기"
          />
          <LectureGrid lectures={related} />
        </section>
      )}
    </>
  );
}

export default function LearningPage({ params }: Props) {
  return (
    <Suspense fallback={<CardGridSkeleton count={3} />}>
      <LearningContent params={params} />
    </Suspense>
  );
}
