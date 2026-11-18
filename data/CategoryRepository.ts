import { cacheLife } from "next/cache";
import { supabase } from "@/shared/lib/supabase";
import type { CategoryTree } from "@/shared/domain/types";

interface SubCategoryRow {
  id: number;
  main_category_id: number;
  slug: string;
  name: string;
  sort_order: number;
}

interface MainCategoryRow {
  id: number;
  slug: string;
  name: string;
  sort_order: number;
  sub_category: SubCategoryRow[];
}

export async function findCategoryTree(): Promise<CategoryTree[]> {
  "use cache";
  cacheLife("hours");

  const { data, error } = await supabase
    .from("main_category")
    .select("id, slug, name, sort_order, sub_category(id, main_category_id, slug, name, sort_order)")
    .order("sort_order")
    .order("sort_order", { referencedTable: "sub_category" })
    .returns<MainCategoryRow[]>();
  if (error) throw error;

  return data.map((m) => ({
    id: m.id,
    slug: m.slug,
    name: m.name,
    sortOrder: m.sort_order,
    subCategories: m.sub_category.map((s) => ({
      id: s.id,
      mainCategoryId: s.main_category_id,
      slug: s.slug,
      name: s.name,
      sortOrder: s.sort_order,
    })),
  }));
}
