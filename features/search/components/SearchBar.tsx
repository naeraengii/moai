"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Icon } from "@/shared/ui/Icon";

const MAX_QUERY_LENGTH = 50;

/** MOZIP SearchField, Size=S: h 36, padding 12/8, radius 8, 16px icons, Label1-m; clear button when filled. */
function SearchForm({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(initialQuery);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className="flex h-9 w-full max-w-[360px] items-center gap-2 rounded-[8px] border border-[var(--color-stroke-neutral-muted)] bg-[var(--color-bg-layer-default)] px-3 py-2 text-[color:var(--color-fg-neutral)] focus-within:border-[var(--color-bg-brand-solid)] focus-within:ring-2 focus-within:ring-[var(--color-bg-brand-solid)]/20"
    >
      <Icon name="search" size={16} className="text-[color:var(--color-fg-neutral-subtle)]" />
      <input
        ref={inputRef}
        id="lecture-search"
        type="text"
        enterKeyHint="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        maxLength={MAX_QUERY_LENGTH}
        placeholder="강의명 또는 키워드를 검색해 주세요"
        aria-label="강의 검색"
        className="min-w-0 flex-1 bg-transparent text-[14px] leading-5 font-medium tracking-[-0.28px] text-ellipsis outline-none placeholder:text-[color:var(--color-fg-placeholder)]"
      />
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            inputRef.current?.focus();
          }}
          className="flex shrink-0 items-center justify-center text-[color:var(--color-fg-neutral-subtle)] hover:text-[color:var(--color-fg-neutral)]"
          aria-label="검색어 지우기"
        >
          <Icon name="close" size={16} />
        </button>
      )}
    </form>
  );
}

function SearchFormWithQuery() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  return <SearchForm key={q} initialQuery={q} />;
}

/** Header search (FR-SR-01). Pre-fills the current query on the search page. */
export function SearchBar() {
  return <SearchFormWithQuery />;
}

export { SearchForm as SearchBarFallback };
