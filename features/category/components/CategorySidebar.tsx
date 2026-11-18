"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import type { CategoryTree } from "@/shared/domain/types";

/** Main → sub category tree; highlights the current location (FR-CT-01~04). */
export function CategorySidebar({ tree }: { tree: CategoryTree[] }) {
  const pathname = usePathname();

  const itemClass = (active: boolean) =>
    `block rounded-md px-3 py-1.5 text-sm transition-colors ${
      active ? "bg-accent-soft font-semibold text-accent" : "text-foreground/80 hover:bg-accent-soft/60"
    }`;

  return (
    <nav className="flex flex-col gap-5">
      <Link
        href="/dashboard"
        className={`flex items-center gap-2 ${itemClass(pathname === "/dashboard")}`}
        aria-current={pathname === "/dashboard" ? "page" : undefined}
      >
        <LayoutGrid className="h-4 w-4" />
        전체 강의
      </Link>

      <div className="flex flex-col gap-4">
        <p className="px-3 text-xs font-semibold tracking-wider text-muted">카테고리</p>
        {tree.map((main) => {
          const mainHref = `/dashboard/${main.slug}`;
          const mainActive = pathname === mainHref;
          return (
            <div key={main.id} className="flex flex-col gap-1">
              <Link
                href={mainHref}
                className={`rounded-md px-3 py-1.5 text-[15px] font-bold transition-colors ${
                  mainActive ? "bg-accent-soft text-accent" : "hover:bg-accent-soft/60"
                }`}
                aria-current={mainActive ? "page" : undefined}
              >
                {main.name}
              </Link>
              <ul className="ml-3 flex flex-col gap-0.5 border-l border-border pl-2">
                {main.subCategories.map((sub) => {
                  const href = `${mainHref}/${sub.slug}`;
                  const active = pathname === href;
                  return (
                    <li key={sub.id}>
                      <Link href={href} className={itemClass(active)} aria-current={active ? "page" : undefined}>
                        {sub.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
