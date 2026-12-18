import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { ROLES, getRole, type RoleId } from "@/lib/portal-access";
import { CONNECTIONS } from "@/lib/portal-data";
import { useRole } from "@/components/portal/portal-context";
import { PageHeader, Panel } from "@/components/portal/ui";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portal/connections")({
  head: () => ({
    meta: [
      { title: "Department Connections — College Management Portal" },
      { name: "description", content: "How Finance & Accounts exchanges information with Admission, HR, Procurement, Academics and other departments." },
      { property: "og:title", content: "Department Connections — College Management Portal" },
      { property: "og:description", content: "How Finance & Accounts exchanges information with Admission, HR, Procurement, Academics and other departments." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Connections,
});

function RoleCard({ id, current }: { id: RoleId; current: RoleId }) {
  const r = getRole(id);
  return (
    <div className={cn("rounded-lg border bg-card px-4 py-3 text-sm", id === current && "border-primary ring-3 ring-accent")}>
      <p className="font-medium">{r.title}</p>
      <p className="text-xs text-muted-foreground">{r.person}</p>
      {id === current ? <p className="mt-1 text-xs font-medium text-primary">You</p> : null}
    </div>
  );
}

const REPORTS_TO_FINANCE: RoleId[] = ["accountant", "fee_officer", "scholarship_officer"];
const DEPARTMENTS: RoleId[] = ["hr_officer", "admission_officer", "procurement_officer"];

function Connections() {
  const role = useRole();
  const sorted = [...CONNECTIONS].sort((a, b) => Number(b.roles.includes(role.id)) - Number(a.roles.includes(role.id)));

  return (
    <>
      <PageHeader
        eyebrow="Workflows & controls"
        title="Department Connections"
        description="Finance & Accounts doesn't work as an isolated application. It exchanges information with other authorised departments through shared records and controlled workflows."
      />

      <Panel title="Reporting structure" hint="Illustrative reporting lines; the college's approved policy decides the final structure">
        <div className="space-y-4 px-5 py-5">
          <div className="mx-auto max-w-xs"><RoleCard id="principal" current={role.id} /></div>
          <div className="mx-auto h-4 w-px bg-border" />
          <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div className="rounded-lg border border-dashed p-4">
              <p className="mb-3 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">Finance &amp; Accounts</p>
              <div className="mx-auto max-w-xs"><RoleCard id="finance_officer" current={role.id} /></div>
              <div className="mx-auto h-4 w-px bg-border" />
              <div className="grid gap-3 sm:grid-cols-3">
                {REPORTS_TO_FINANCE.map((id) => <RoleCard key={id} id={id} current={role.id} />)}
              </div>
            </div>
            <div className="rounded-lg border border-dashed p-4">
              <p className="mb-3 flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                <ShieldCheck className="size-3.5 text-primary" /> Independent audit
              </p>
              <RoleCard id="auditor" current={role.id} />
              <p className="mt-3 text-xs text-muted-foreground">
                Reports to the Audit Committee or Management, not to Finance, so the person checking a transaction never approves their own work.
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-dashed p-4">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">Connected departments</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {DEPARTMENTS.map((id) => <RoleCard key={id} id={id} current={role.id} />)}
            </div>
          </div>
        </div>
      </Panel>

      <h2 className="mt-8 mb-3 font-display text-lg font-semibold">What moves between Finance and each department</h2>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sorted.map((c) => {
          const mine = c.roles.includes(role.id);
          return (
            <article key={c.dept} className={cn("rounded-lg border bg-card p-5", mine && "border-primary")}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-base font-semibold">{c.dept}</h3>
                {mine ? <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">Involves you</span> : null}
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <ArrowUpRight className="size-3.5 text-primary" /> Sends to Finance
              </p>
              <ul className="mt-1.5 space-y-1 text-sm">{c.sends.map((s) => <li key={s}>{s}</li>)}</ul>
              <p className="mt-4 flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <ArrowDownLeft className="size-3.5 text-primary" /> Receives from Finance
              </p>
              <ul className="mt-1.5 space-y-1 text-sm">{c.receives.map((s) => <li key={s}>{s}</li>)}</ul>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t pt-3">
                {ROLES.filter((r) => c.roles.includes(r.id)).map((r) => (
                  <span key={r.id} className={cn("rounded-full px-2 py-0.5 text-xs", r.id === role.id ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}>
                    {r.title}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
