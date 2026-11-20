import { getCategoryTree } from "@/features/category/server/getCategoryTree";
import { FilterableLectureGrid } from "@/features/lecture/components/FilterableLectureGrid";
import { getLectureSections } from "@/features/lecture/server/getLectures";
import { PageHeading } from "@/shared/ui/PageHeading";

export const metadata = { title: "전체 강의" };

export default async function DashboardPage() {
  const tree = await getCategoryTree();
  // One grid of every lecture, still in sidebar (category) order.
  const sections = (await Promise.all(tree.map(getLectureSections))).flat();
  const lectures = sections.flatMap((s) => s.lectures);

  return (
    <>
      <PageHeading title="전체 강의" sticker="all" />
      <FilterableLectureGrid lectures={lectures} />
    </>
  );
}
