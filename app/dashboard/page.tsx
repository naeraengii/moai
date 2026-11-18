import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getCategoryTree } from "@/features/category/server/getCategoryTree";
import { LectureSections } from "@/features/lecture/components/LectureSections";
import { getLectureSections } from "@/features/lecture/server/getLectures";
import { PageHeading } from "@/shared/ui/PageHeading";

export const metadata = { title: "전체 강의" };

export default async function DashboardPage() {
  const tree = await getCategoryTree();
  const groups = await Promise.all(
    tree.map(async (main) => ({
      main,
      sections: (await getLectureSections(main)).filter((s) => s.lectures.length > 0),
    })),
  );

  return (
    <>
      <PageHeading title="전체 강의">카테고리별로 모은 AI 무료 강의입니다.</PageHeading>
      <div className="flex flex-col gap-14">
        {groups.map(({ main, sections }) => (
          <section key={main.id} className="flex flex-col gap-6">
            <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
              <h2 className="text-xl font-bold">{main.name}</h2>
              <Link
                href={`/dashboard/${main.slug}`}
                className="flex shrink-0 items-center text-sm font-medium text-accent hover:underline"
              >
                전체 보기
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <LectureSections mainSlug={main.slug} sections={sections} />
          </section>
        ))}
      </div>
    </>
  );
}
