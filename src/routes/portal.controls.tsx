import { createFileRoute } from "@tanstack/react-router";
import { Eye, Minus, PencilLine } from "lucide-react";
import { MODULE_ACCESS, MODULE_IDS, MODULE_LABELS, ROLES } from "@/lib/portal-access";
import { RULES } from "@/lib/portal-data";
import { usePortal, useRole } from "@/components/portal/portal-context";
import { PageHeader, Panel, StatusBadge } from "@/components/portal/ui";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portal/controls")({
  head: () => ({
    meta: [
      { title: "Rules & Audit Trail — College Management Portal" },
      { name: "description", content: "The software rules and controls of the portal, who can access each module, and the audit trail of sensitive actions." },
      { property: "og:title", content: "Rules & Audit Trail — College Management Portal" },
      { property: "og:description", content: "The software rules and controls of the portal, who can access each module, and the audit trail of sensitive actions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Controls,
});

function Controls() {
  const role = useRole();
  const { history } = usePortal();
  return (
    <>
      <PageHeader
        eyebrow="Workflows & controls"
        title="Rules & Audit Trail"
        description="The key software rules from the SOP, who can reach each module, and a record of sensitive actions."
      />

      <Panel title="Key software rules & controls" hint="SOP-FIN-ACC-01, Section 6">
        <ol className="grid gap-px bg-border md:grid-cols-2">
          {RULES.map((r, i) => (
            <li key={r.rule} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 bg-card px-5 py-4">
              <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="text-sm font-medium">{r.rule}</p>
                <p className="mt-1 text-sm text-muted-foreground">{r.inPortal}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>

      <Panel title="Who can access what" hint="Role-based access to each module" className="mt-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-max text-sm">
            <thead>
              <tr className="border-b bg-muted/60 text-left text-xs tracking-wide text-muted-foreground uppercase">
                <th className="px-5 py-2.5 font-medium">Role</th>
                {MODULE_IDS.map((m) => <th key={m} className="px-3 py-2.5 text-center font-medium">{MODULE_LABELS[m]}</th>)}
              </tr>
            </thead>
            <tbody>
              {ROLES.map((r) => (
                <tr key={r.id} className={cn("border-b last:border-0", r.id === role.id && "bg-accent/50")}>
                  <td className="px-5 py-3 font-medium whitespace-nowrap">{r.title}{r.id === role.id ? <span className="ml-2 text-xs font-normal text-primary">You</span> : null}</td>
                  {MODULE_IDS.map((m) => {
                    const a = MODULE_ACCESS[r.id][m];
                    return (
                      <td key={m} className="px-3 py-3 text-center">
                        <span className={cn("inline-flex items-center gap-1 text-xs", a === "manage" ? "font-medium text-success" : "text-muted-foreground")}>
                          {a === "manage" ? <PencilLine className="size-3.5" /> : a === "view" ? <Eye className="size-3.5" /> : <Minus className="size-3.5 opacity-40" />}
                          {a === "manage" ? "Manage" : a === "view" ? "View" : <span className="sr-only">No access</span>}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="border-t px-5 py-3 text-xs text-muted-foreground">
          Some submenus are stricter than the module: for example, only the Finance Officer changes Fee Structure and approves vendor payments.
        </p>
      </Panel>

      <Panel title="Audit trail" hint="Approvals and workflow steps, newest first" className="mt-6">
        <ul className="divide-y">
          {history.map((h) => (
            <li key={h.id} className="grid gap-2 px-5 py-3 text-sm sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div className="min-w-0">
                <p className="font-medium">{h.title}</p>
                <p className="text-xs text-muted-foreground">{h.ref} · {h.user}, {h.role} · {h.at}</p>
              </div>
              <StatusBadge value={h.decision} />
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
