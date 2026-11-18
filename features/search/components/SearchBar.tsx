"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";

const MAX_QUERY_LENGTH = 50;

function SearchForm({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <form role="search" onSubmit={onSubmit} className="relative w-full max-w-sm">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <input
        id="lecture-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        maxLength={MAX_QUERY_LENGTH}
        placeholder="강의명, 키워드 검색"
        aria-label="강의 검색"
        className="h-9 w-full rounded-md border border-border bg-surface pl-9 pr-3 text-sm outline-none placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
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
