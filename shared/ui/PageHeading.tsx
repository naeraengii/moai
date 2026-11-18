import type { ReactNode } from "react";

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-1">
      <h1 className="text-2xl font-bold tracking-tight text-balance">{title}</h1>
      {children && <p className="text-sm text-muted">{children}</p>}
    </div>
  );
}
