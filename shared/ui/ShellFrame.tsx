"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

interface ShellFrameProps {
  topNav: ReactNode;
  sidebar: ReactNode;
  search: ReactNode;
  children: ReactNode;
}

/**
 * AppShell (NFR-02), laid out like a docs site: header with logo, section nav and actions;
 * borderless sidebar; wide content column. On mobile the sidebar becomes a drawer.
 */
export function ShellFrame({ topNav, sidebar, search, children }: ShellFrameProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-full">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-4 md:h-[76px] md:gap-6 md:px-6">
          <button
            type="button"
            className="rounded-full p-2 text-[color:var(--color-fg-neutral)] hover:bg-[var(--color-bg-neutral-weak)] md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="카테고리 메뉴 열기"
          >
            <Icon name="list" size={24} />
          </button>
          <Link href="/dashboard" className="shrink-0 text-[color:var(--color-fg-neutral)]" aria-label="MOAI 홈">
            <Logo className="h-4 w-[62px] md:h-5 md:w-[77px]" />
          </Link>
          <div className="hidden flex-1 justify-center md:flex">{topNav}</div>
          <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-2 md:ml-0 md:w-[340px] md:flex-none">
            {search}
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        <aside
          className={`fixed inset-y-0 left-0 z-30 w-72 shrink-0 overflow-y-auto bg-background px-3 pb-8 transition-transform md:sticky md:top-[76px] md:z-0 md:h-[calc(100vh-76px)] md:w-60 md:translate-x-0 md:pt-4 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          // Close the mobile drawer once a link inside it is followed.
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setMenuOpen(false);
          }}
        >
          <div className="flex h-16 items-center justify-between px-2 md:hidden">
            <Logo className="h-4 w-[62px] text-[color:var(--color-fg-neutral)]" />
            <button
              type="button"
              className="rounded-full p-2 text-[color:var(--color-fg-neutral)] hover:bg-[var(--color-bg-neutral-weak)]"
              onClick={() => setMenuOpen(false)}
              aria-label="메뉴 닫기"
            >
              <Icon name="close" size={24} />
            </button>
          </div>
          {sidebar}
        </aside>

        {menuOpen && (
          <button
            type="button"
            className="fixed inset-0 z-20 bg-black/40 md:hidden"
            onClick={() => setMenuOpen(false)}
            aria-label="메뉴 닫기"
          />
        )}

        <main className="min-w-0 flex-1 px-4 pt-8 pb-16 md:px-10 md:pt-12 lg:pr-12 lg:pl-8">{children}</main>
      </div>
    </div>
  );
}
