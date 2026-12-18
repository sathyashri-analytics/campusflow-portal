import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { inr, type Cell, type Dataset } from "@/lib/portal-data";

const TONES: Record<string, string[]> = {
  success: ["Paid", "Approved", "Active", "Verified", "Matched", "Received", "Closed", "Completed", "Eligible", "Disbursed", "Posted", "Valid", "Issued"],
  warning: ["Pending", "Partial", "In review", "Under review", "Awaiting approval", "Open", "Due", "Follow-up", "In progress", "Submitted", "Unmatched", "Medium"],
  danger: ["Overdue", "Rejected", "High", "Not eligible", "Expired"],
  info: ["Ordered", "Low", "Authorised"],
};
const TONE_CLASS: Record<string, string> = {
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-destructive-soft text-destructive",
  info: "bg-info-soft text-info",
};

export function statusTone(value: string): string | undefined {
  return Object.keys(TONES).find((tone) => TONES[tone]?.includes(value));
}

export function StatusBadge({ value }: { value: string }) {
  const tone = statusTone(value) ?? "info";
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap", TONE_CLASS[tone])}>
      <span className="size-1.5 rounded-full bg-current" />
      {value}
    </span>
  );
}

function renderCell(column: string, value: Cell): ReactNode {
  if (typeof value === "number") {
    if (column.endsWith("(₹)")) return value === 0 ? "—" : inr(value);
    return value;
  }
  return statusTone(value) ? <StatusBadge value={value} /> : value;
}

export function DataTable({ data, empty = "No records here yet." }: { data: Dataset; empty?: string }) {
  if (data.rows.length === 0) {
    return <p className="px-5 py-10 text-center text-sm text-muted-foreground">{empty}</p>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-max text-sm">
        <thead>
          <tr className="border-b bg-muted/60 text-left text-xs tracking-wide text-muted-foreground uppercase">
            {data.columns.map((c) => (
              <th key={c} className={cn("px-5 py-2.5 font-medium whitespace-nowrap", c.endsWith("(₹)") && "text-right")}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, i) => (
            <tr key={i} className="border-b last:border-0 hover:bg-muted/40">
              {row.map((cell, j) => {
                const col = data.columns[j] ?? "";
                const money = typeof cell === "number";
                return (
                  <td
                    key={j}
                    className={cn(
                      "px-5 py-3 align-middle",
                      money && "text-right font-mono text-[13px] tabular-nums whitespace-nowrap",
                      j === 0 && "font-medium whitespace-nowrap",
                    )}
                  >
                    {renderCell(col, cell)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Panel({ title, hint, action, children, className }: { title: string; hint?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-lg border bg-card", className)}>
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b px-5 py-3.5">
        <div className="min-w-0">
          <h2 className="truncate font-display text-base font-semibold">{title}</h2>
          {hint ? <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p> : null}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}

export function PageHeader({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <p className="text-xs font-medium tracking-[0.14em] text-primary uppercase">{eyebrow}</p>
        <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path d="M32 12 12 24v4h40v-4L32 12Z" className="fill-brass" />
      <path d="M18 32h6v14h-6zM29 32h6v14h-6zM40 32h6v14h-6z" className="fill-primary-foreground" />
      <rect x="12" y="48" width="40" height="5" rx="1.5" className="fill-brass" />
    </svg>
  );
}
