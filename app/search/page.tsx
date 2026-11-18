import { Suspense } from "react";
import { EmptyState } from "@/features/lecture/components/EmptyState";
import { LectureGrid } from "@/features/lecture/components/LectureGrid";
import { normalizeQuery, searchLectures } from "@/features/search/server/searchLectures";
import { PageHeading } from "@/shared/ui/PageHeading";
import { CardGridSkeleton } from "@/shared/ui/Skeleton";

type Props = PageProps<"/search">;

export const metadata = { title: "검색" };

async function SearchResults({ searchParams }: Pick<Props, "searchParams">) {
  const q = normalizeQuery((await searchParams).q);
  if (!q) {
    return <EmptyState sticker="search" title="검색어를 입력해 주세요." description="강의명이나 키워드로 강의를 찾을 수 있습니다." />;
  }

  const lectures = await searchLectures(q);
  return (
    <>
      <PageHeading title={`'${q}' 검색 결과`}>
        강의 <span className="tabular-nums">{lectures.length}</span>개
      </PageHeading>
      {lectures.length > 0 ? (
        <LectureGrid lectures={lectures} />
      ) : (
        <EmptyState
          sticker="search"
          title={`'${q}'에 대한 검색 결과가 없습니다.`}
          description="다른 키워드로 검색하거나 카테고리에서 강의를 찾아보세요."
        />
      )}
    </>
  );
}

/** Rendered per request: search terms are never cached. */
export default function SearchPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<CardGridSkeleton />}>
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}
