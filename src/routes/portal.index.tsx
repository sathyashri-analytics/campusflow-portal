import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { decisionCheck, moduleAccess } from "@/lib/portal-access";
import {
  CONNECTIONS, DEPT_BUDGET, EXPENSE_HEADS, MODULES, MONTHLY_COLLECTION, RECENT_TRANSACTIONS, REVENUE_SOURCES, TOTALS, inr, inrCompact,
} from "@/lib/portal-data";
import { usePortal, useRole } from "@/components/portal/portal-context";
import { DataTable, PageHeader, Panel } from "@/components/portal/ui";

export const Route = createFileRoute("/portal/")({
  head: () => ({
    meta: [
      { title: "Finance Dashboard — College Management Portal" },
      { name: "description", content: "Fee collection, pending fees, expenses, revenue and budget position at a glance." },
      { property: "og:title", content: "Finance Dashboard — College Management Portal" },
      { property: "og:description", content: "Fee collection, pending fees, expenses, revenue and budget position at a glance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="rounded-lg border bg-card px-5 py-4">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className="mt-2 font-mono text-2xl font-medium tracking-tight tabular-nums">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

function Bars({ rows, total }: { rows: { name: string; v: number }[]; total: number }) {
  const max = Math.max(...rows.map((r) => r.v));
  return (
    <ul className="space-y-3 px-5 py-4">
      {rows.map((r) => (
        <li key={r.name}>
          <div className="flex justify-between gap-3 text-sm">
            <span className="min-w-0 truncate">{r.name}</span>
            <span className="shrink-0 font-mono text-[13px] text-muted-foreground tabular-nums">
              {inrCompact(r.v * 100000)} · {Math.round((r.v / total) * 100)}%
            </span>
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary" style={{ width: `${Math.max((r.v / max) * 100, 2)}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Dashboard() {
  const role = useRole();
  const { approvals } = usePortal();
  const finance = moduleAccess(role.id, "dashboard") !== "none";
  const pending = approvals.filter((a) => a.status === "Awaiting approval");
  const mine = pending.filter((a) => decisionCheck(role.id, a).allowed);
  const raised = pending.filter((a) => a.raisedBy === role.id);
  const links = CONNECTIONS.filter((c) => c.roles.includes(role.id));
  const modules = MODULES.filter((m) => moduleAccess(role.id, m.id) !== "none");
  const maxMonth = Math.max(...MONTHLY_COLLECTION.map((m) => m.v));

  return (
    <>
      <PageHeader
        eyebrow={finance ? "Finance Dashboard" : `${role.department} workspace`}
        title={`Welcome, ${role.person}`}
        description={role.responsibility}
      >
        <div className="rounded-lg border bg-card px-4 py-2.5 text-sm">
          <p className="text-xs text-muted-foreground">Reports to</p>
          <p className="font-medium">{role.reportsTo}</p>
        </div>
      </PageHeader>

      {finance ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat label="Fee collection" value={inrCompact(TOTALS.collected)} note="Collected from students this year" />
          <Stat label="Pending fees" value={inrCompact(TOTALS.pending)} note="Unpaid across all courses" />
          <Stat label="Expenses" value={inrCompact(TOTALS.expenses)} note={`Against income of ${inrCompact(TOTALS.revenue)}`} />
          <Stat label="Budget remaining" value={inrCompact(TOTALS.budget - TOTALS.expenses)} note={`Of ${inrCompact(TOTALS.budget)} approved`} />
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel
          title="Waiting on you"
          hint={mine.length ? "Requests you are authorised to decide" : "Nothing needs your decision right now"}
          action={
            <Link to="/portal/approvals" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              All approvals <ArrowRight className="size-3.5" />
            </Link>
          }
        >
          <ul className="divide-y">
            {mine.map((a) => (
              <li key={a.ref} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 px-5 py-3 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium">{a.title}</p>
                  <p className="text-xs text-muted-foreground">{a.ref} · {a.type}</p>
                </div>
                <span className="font-mono text-[13px] tabular-nums">{inr(a.amount)}</span>
              </li>
            ))}
            {raised.map((a) => (
              <li key={a.ref} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 px-5 py-3 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium">{a.title}</p>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Lock className="size-3" /> {a.ref} · raised by you, with another approver
                  </p>
                </div>
                <span className="font-mono text-[13px] tabular-nums">{inr(a.amount)}</span>
              </li>
            ))}
            {mine.length + raised.length === 0 ? (
              <li className="px-5 py-8 text-center text-sm text-muted-foreground">You're all caught up.</li>
            ) : null}
          </ul>
        </Panel>

        <Panel
          title="Departments you work with"
          hint="What moves between you and other departments"
          className="xl:col-span-2"
          action={
            <Link to="/portal/connections" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              Full map <ArrowRight className="size-3.5" />
            </Link>
          }
        >
          <ul className="grid gap-px bg-border sm:grid-cols-2">
            {links.map((c) => (
              <li key={c.dept} className="bg-card px-5 py-3.5 text-sm">
                <p className="font-medium">{c.dept}</p>
                <p className="mt-1 text-xs text-muted-foreground"><span className="font-medium text-foreground">Sends:</span> {c.sends[0]}</p>
                <p className="mt-0.5 text-xs text-muted-foreground"><span className="font-medium text-foreground">Receives:</span> {c.receives[0]}</p>
              </li>
            ))}
            {links.length % 2 ? <li className="hidden bg-card sm:block" aria-hidden="true" /> : null}
          </ul>
        </Panel>
      </div>

      {finance ? (
        <>
          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            <Panel title="Fee Collection Summary" hint="Fees collected from students, by month (₹ lakh)" className="xl:col-span-2">
              <div className="flex h-56 items-end gap-2 px-5 pt-6 pb-4 sm:gap-4">
                {MONTHLY_COLLECTION.map((m) => (
                  <div key={m.m} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
                    <span className="font-mono text-[11px] text-muted-foreground tabular-nums">{m.v}</span>
                    <div className="w-full max-w-12 rounded-t-sm bg-primary" style={{ height: `${(m.v / maxMonth) * 100}%` }} />
                    <span className="text-xs text-muted-foreground">{m.m}</span>
                  </div>
                ))}
              </div>
            </Panel>
            <Panel title="Pending Fee Summary" hint="Unpaid student fees">
              <div className="px-5 py-4">
                <p className="font-mono text-3xl font-medium tabular-nums">{inrCompact(TOTALS.pending)}</p>
                <p className="mt-1 text-sm text-muted-foreground">19% of this year's fee demand is still unpaid.</p>
                <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-muted">
                  <div className="bg-primary" style={{ width: "81%" }} />
                  <div className="bg-brass" style={{ width: "19%" }} />
                </div>
                <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>Collected 81%</span><span>Pending 19%</span></div>
                {moduleAccess(role.id, "fees") !== "none" ? (
                  <Link to="/portal/$moduleId" params={{ moduleId: "fees" }} search={{ tab: "pending-fees" }} className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                    See pending fees <ArrowUpRight className="size-3.5" />
                  </Link>
                ) : null}
              </div>
            </Panel>
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            <Panel title="Revenue Analysis" hint="Income from different sources"><Bars rows={REVENUE_SOURCES} total={561} /></Panel>
            <Panel title="Expense Summary" hint="College spending by head"><Bars rows={EXPENSE_HEADS} total={394} /></Panel>
            <Panel title="Budget Position" hint="Approved budget and amount spent">
              <ul className="space-y-3 px-5 py-4">
                {DEPT_BUDGET.map((b) => {
                  const pct = Math.round((b.spent / b.approved) * 100);
                  return (
                    <li key={b.dept}>
                      <div className="flex justify-between gap-3 text-sm">
                        <span className="min-w-0 truncate">{b.dept}</span>
                        <span className="shrink-0 font-mono text-[13px] text-muted-foreground tabular-nums">{inrCompact(b.spent)} / {inrCompact(b.approved)}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-muted"><div className="h-full rounded-full bg-brass" style={{ width: `${pct}%` }} /></div>
                    </li>
                  );
                })}
              </ul>
            </Panel>
          </div>

          <Panel title="Recent Transactions" hint="Latest financial activities" className="mt-6">
            <DataTable data={RECENT_TRANSACTIONS} />
          </Panel>
        </>
      ) : (
        <Panel title="Your modules" hint="Finance records your role is authorised to see" className="mt-6">
          <ul className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {modules.map((m) => (
              <li key={m.id} className="overflow-hidden rounded-md border bg-card">
                <Link to="/portal/$moduleId" params={{ moduleId: m.id }} className="block h-full px-5 py-4 hover:bg-accent/40">
                  <p className="flex items-center gap-1.5 font-medium">{m.name} <ArrowUpRight className="size-3.5 text-primary" /></p>
                  <p className="mt-1 text-sm text-muted-foreground">{m.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </>
  );
}
