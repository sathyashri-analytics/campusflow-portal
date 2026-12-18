import { createFileRoute } from "@tanstack/react-router";
import { Check, Lock, X } from "lucide-react";
import { decisionCheck, getRole } from "@/lib/portal-access";
import { inr } from "@/lib/portal-data";
import { usePortal, useRole } from "@/components/portal/portal-context";
import { PageHeader, Panel, StatusBadge } from "@/components/portal/ui";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/portal/approvals")({
  head: () => ({
    meta: [
      { title: "Approvals — College Management Portal" },
      { name: "description", content: "Requests waiting for a decision and the full approval history with user, date, time and decision." },
      { property: "og:title", content: "Approvals — College Management Portal" },
      { property: "og:description", content: "Requests waiting for a decision and the full approval history with user, date, time and decision." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Approvals,
});

function Approvals() {
  const role = useRole();
  const { approvals, decide, history } = usePortal();
  const visible = approvals.filter((a) => a.raisedBy === role.id || a.approvers.includes(role.id) || role.id === "auditor");

  return (
    <>
      <PageHeader
        eyebrow="Workflows & controls"
        title="Approvals"
        description="Requests that involve you. Nobody can approve a request they raised themselves, and every decision is recorded."
      />
      <Panel title="Requests" hint={visible.length ? "Raised by you or sent to you for a decision" : "No requests involve your role"}>
        <ul className="divide-y">
          {visible.map((a) => {
            const check = decisionCheck(role.id, a);
            const raiser = getRole(a.raisedBy);
            const open = a.status === "Awaiting approval";
            return (
              <li key={a.ref} className="grid gap-4 px-5 py-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{a.ref}</span>
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium">{a.type}</span>
                    <StatusBadge value={a.status} />
                  </div>
                  <p className="mt-1.5 font-medium">{a.title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    <span className="font-mono text-foreground tabular-nums">{inr(a.amount)}</span> · Raised by {raiser.person} ({raiser.title}) on {a.raisedOn}
                  </p>
                </div>
                {open ? (
                  check.allowed ? (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => decide(a.ref, "Approved")} aria-label={`Approve ${a.ref}`}>
                        <Check className="size-4" /> Approve
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => decide(a.ref, "Rejected")} aria-label={`Reject ${a.ref}`}>
                        <X className="size-4" /> Reject
                      </Button>
                    </div>
                  ) : (
                    <p className="flex max-w-xs items-start gap-1.5 text-sm text-muted-foreground">
                      <Lock className="mt-0.5 size-3.5 shrink-0" /> {check.reason}
                    </p>
                  )
                ) : null}
              </li>
            );
          })}
        </ul>
      </Panel>

      <Panel title="Approval history" hint="User, date, time and decision for every action" className="mt-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-max text-sm">
            <thead>
              <tr className="border-b bg-muted/60 text-left text-xs tracking-wide text-muted-foreground uppercase">
                {["Reference", "Request", "Decision", "Decided by", "Date and time"].map((h) => (
                  <th key={h} className="px-5 py-2.5 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.id} className="border-b last:border-0">
                  <td className="px-5 py-3 font-mono text-xs">{h.ref}</td>
                  <td className="px-5 py-3">{h.title}</td>
                  <td className="px-5 py-3"><StatusBadge value={h.decision} /></td>
                  <td className="px-5 py-3">{h.user}<span className="block text-xs text-muted-foreground">{h.role}</span></td>
                  <td className="px-5 py-3 whitespace-nowrap text-muted-foreground">{h.at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
