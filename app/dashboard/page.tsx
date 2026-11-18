import { getCategoryTree } from "@/features/category/server/getCategoryTree";
import { LectureSections } from "@/features/lecture/components/LectureSections";
import { getLectureSections } from "@/features/lecture/server/getLectures";
import { PageHeading } from "@/shared/ui/PageHeading";
import { SectionHeader } from "@/shared/ui/SectionHeader";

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
      <PageHeading title="전체 강의" sticker="bookmark">카테고리별로 모은 AI 무료 강의입니다.</PageHeading>
      <div className="flex flex-col gap-14">
        {groups.map(({ main, sections }) => (
          <section key={main.id} className="flex flex-col gap-6">
            <div className="border-b border-[var(--color-stroke-neutral-muted)] pb-3">
              <SectionHeader title={main.name} href={`/dashboard/${main.slug}`} />
            </div>
            <LectureSections mainSlug={main.slug} sections={sections} />
          </section>
        ))}
      </div>
    </>
  );
}
