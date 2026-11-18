"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CategoryTree } from "@/shared/domain/types";

const itemClass = (active: boolean) =>
  `block rounded-[8px] px-3 py-2.5 text-[15px] leading-5 transition-colors ${
    active
      ? "bg-[var(--color-bg-selected)] font-semibold text-[color:var(--color-fg-neutral)]"
      : "text-[color:var(--color-fg-neutral-muted)] hover:bg-[var(--color-bg-neutral-weak)]"
  }`;

/** Main → sub category tree; highlights the current location (FR-CT-01~04). */
export function CategorySidebar({ tree }: { tree: CategoryTree[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="카테고리" className="flex flex-col gap-6">
      <Link
        href="/dashboard"
        className={itemClass(pathname === "/dashboard")}
        aria-current={pathname === "/dashboard" ? "page" : undefined}
      >
        전체 강의
      </Link>

      {tree.map((main) => {
        const mainHref = `/dashboard/${main.slug}`;
        const mainActive = pathname === mainHref;
        return (
          <div key={main.id} className="flex flex-col gap-0.5">
            <Link
              href={mainHref}
              aria-current={mainActive ? "page" : undefined}
              className={`mb-1 px-3 text-[13px] leading-[18px] font-medium transition-colors ${
                mainActive
                  ? "text-[color:var(--color-fg-neutral)]"
                  : "text-[color:var(--color-fg-placeholder)] hover:text-[color:var(--color-fg-neutral)]"
              }`}
            >
              {main.name}
            </Link>
            <ul className="flex flex-col gap-0.5">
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
    </nav>
  );
}
