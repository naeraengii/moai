import Link from "next/link";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description?: string;
  showDashboardLink?: boolean;
}

/** Shown when a category or search has no lectures (FR-LL-04, FR-SR-04). */
export function EmptyState({ title, description, showDashboardLink = true }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border px-6 py-16 text-center">
      <Inbox className="h-8 w-8 text-muted" strokeWidth={1.5} />
      <p className="font-semibold">{title}</p>
      {description && <p className="max-w-md text-sm text-muted">{description}</p>}
      {showDashboardLink && (
        <Link href="/dashboard" className="mt-1 text-sm font-medium text-accent hover:underline">
          전체 강의 보기
        </Link>
      )}
    </div>
  );
}
