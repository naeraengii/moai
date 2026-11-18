import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { categorySticker } from "@/features/category/categorySticker";
import { getCategoryTree, getSubCategory } from "@/features/category/server/getCategoryTree";
import { EmptyState } from "@/features/lecture/components/EmptyState";
import { LectureGrid } from "@/features/lecture/components/LectureGrid";
import { getLecturesBySubCategory } from "@/features/lecture/server/getLectures";
import { PageHeading } from "@/shared/ui/PageHeading";
import { CardGridSkeleton } from "@/shared/ui/Skeleton";

type Props = PageProps<"/dashboard/[main]/[sub]">;

export async function generateStaticParams() {
  const tree = await getCategoryTree();
  return tree.flatMap((main) => main.subCategories.map((sub) => ({ main: main.slug, sub: sub.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { main, sub } = await params;
  const found = await getSubCategory(main, sub);
  return { title: found?.sub.name ?? "카테고리" };
}

async function SubCategoryContent({ params }: Pick<Props, "params">) {
  const { main: mainSlug, sub: subSlug } = await params;
  const found = await getSubCategory(mainSlug, subSlug);
  if (!found) notFound();
  const lectures = await getLecturesBySubCategory(found.sub.id);

  return (
    <>
      <PageHeading title={found.sub.name} sticker={categorySticker(found.main.slug)}>{found.main.name}</PageHeading>
      {lectures.length > 0 ? (
        <LectureGrid lectures={lectures} />
      ) : (
        <EmptyState
          title="이 카테고리에는 아직 등록된 강의가 없습니다."
          description="다른 카테고리를 선택하거나 검색으로 강의를 찾아보세요."
        />
      )}
    </>
  );
}

export default function SubCategoryPage({ params }: Props) {
  return (
    <Suspense fallback={<CardGridSkeleton />}>
      <SubCategoryContent params={params} />
    </Suspense>
  );
}
