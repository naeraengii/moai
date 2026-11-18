"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CategoryTree } from "@/shared/domain/types";

/** Header navigation across the top-level sections (전체 강의 + main categories). */
export function CategoryTopNav({ tree }: { tree: CategoryTree[] }) {
  const pathname = usePathname();
  const items = [
    { href: "/dashboard", label: "전체 강의", active: pathname === "/dashboard" },
    ...tree.map((main) => {
      const href = `/dashboard/${main.slug}`;
      return { href, label: main.name, active: pathname === href || pathname.startsWith(`${href}/`) };
    }),
  ];

  return (
    <nav aria-label="상위 메뉴" className="flex items-center gap-1">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          className={`rounded-[8px] px-3 py-2 text-[16px] leading-6 font-medium transition-colors ${
            item.active
              ? "bg-[var(--color-bg-disabled)] text-[color:var(--color-fg-neutral)]"
              : "text-[color:var(--color-fg-neutral-muted)] hover:bg-[var(--color-bg-neutral-weak)]"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
