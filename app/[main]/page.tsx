import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { categorySticker } from "@/features/category/categorySticker";
import { getCategoryTree, getMainCategory } from "@/features/category/server/getCategoryTree";
import { LectureSections } from "@/features/lecture/components/LectureSections";
import { getLectureSections } from "@/features/lecture/server/getLectures";
import { PageHeading } from "@/shared/ui/PageHeading";
import { CardGridSkeleton } from "@/shared/ui/Skeleton";

type Props = PageProps<"/[main]">;

export async function generateStaticParams() {
  const tree = await getCategoryTree();
  return tree.map((main) => ({ main: main.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const main = await getMainCategory((await params).main);
  return { title: main?.name ?? "페이지를 찾을 수 없습니다" };
}

async function MainCategoryContent({ params }: Pick<Props, "params">) {
  const main = await getMainCategory((await params).main);
  if (!main) notFound();
  const sections = await getLectureSections(main);

  return (
    <>
      <PageHeading title={main.name} sticker={categorySticker(main.slug)} />
      <LectureSections mainSlug={main.slug} sections={sections} />
    </>
  );
}

export default function MainCategoryPage({ params }: Props) {
  return (
    <Suspense fallback={<CardGridSkeleton />}>
      <MainCategoryContent params={params} />
    </Suspense>
  );
}
