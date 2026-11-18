"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

interface ShellFrameProps {
  sidebar: ReactNode;
  search: ReactNode;
  children: ReactNode;
}

/** AppShell frame: header + category sidebar + content. Same on every page (NFR-02). */
export function ShellFrame({ sidebar, search, children }: ShellFrameProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-full">
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 shrink-0 border-r border-border bg-sidebar transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="카테고리"
        // Close the mobile drawer once a link inside it is followed.
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setMenuOpen(false);
        }}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-5">
          <Link href="/dashboard" className="text-foreground">
            <Logo className="h-[18px] w-[69px]" />
          </Link>
          <button
            type="button"
            className="rounded-md p-1.5 text-muted hover:bg-accent-soft md:hidden"
            onClick={() => setMenuOpen(false)}
            aria-label="메뉴 닫기"
          >
            <Icon name="close" size={24} />
          </button>
        </div>
        <div className="h-[calc(100%-3.5rem)] overflow-y-auto px-3 py-4">{sidebar}</div>
      </aside>

      {menuOpen && (
        <button
          type="button"
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
          onClick={() => setMenuOpen(false)}
          aria-label="메뉴 닫기"
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur md:px-8">
          <button
            type="button"
            className="rounded-md p-1.5 text-muted hover:bg-accent-soft md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="카테고리 메뉴 열기"
          >
            <Icon name="list" size={24} />
          </button>
          <Link href="/dashboard" className="shrink-0 text-foreground md:hidden">
            <Logo className="h-4 w-[62px]" />
          </Link>
          <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-2">
            {search}
            <ThemeToggle />
          </div>
        </header>
        <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
