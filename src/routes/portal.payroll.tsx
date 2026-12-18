import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Lock } from "lucide-react";
import { PAYROLL_VIEWERS, getRole } from "@/lib/portal-access";
import { PAYROLL, PAYROLL_STEPS, inr } from "@/lib/portal-data";
import { usePortal, useRole } from "@/components/portal/portal-context";
import { PageHeader, Panel } from "@/components/portal/ui";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portal/payroll")({
  head: () => ({
    meta: [
      { title: "Monthly Payroll — College Management Portal" },
      { name: "description", content: "How monthly payroll moves between HR, Finance, payment processing and Audit, step by step." },
      { property: "og:title", content: "Monthly Payroll — College Management Portal" },
      { property: "og:description", content: "How monthly payroll moves between HR, Finance, payment processing and Audit, step by step." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Payroll,
});

function Payroll() {
  const role = useRole();
  const { payrollDone, completePayrollStep } = usePortal();

  if (!PAYROLL_VIEWERS.includes(role.id)) {
    return (
      <div className="mx-auto mt-16 max-w-md rounded-lg border bg-card px-6 py-10 text-center">
        <Lock className="mx-auto size-6 text-muted-foreground" />
        <h1 className="mt-3 font-display text-xl font-semibold">Payroll isn't open to your role</h1>
        <p className="mt-2 text-sm text-muted-foreground">It is shared between HR, the Finance Officer, the Accountant, Audit and Management.</p>
        <Button asChild className="mt-5"><Link to="/portal">Back to my workspace</Link></Button>
      </div>
    );
  }

  const finished = payrollDone >= PAYROLL_STEPS.length;
  return (
    <>
      <PageHeader
        eyebrow="Workflows & controls"
        title="Monthly Payroll"
        description="How payroll information moves between HR, Finance, payment processing and Audit. Each step can be completed only by the role responsible for it."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Payroll month", PAYROLL.month],
          ["Employees", String(PAYROLL.employees)],
          ["Gross salary", inr(PAYROLL.gross)],
          ["Net payable", inr(PAYROLL.net)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border bg-card px-5 py-4">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
            <p className="mt-2 font-mono text-xl font-medium tabular-nums">{value}</p>
          </div>
        ))}
      </div>

      <Panel
        title="Workflow"
        hint={finished ? "All seven steps are complete for this month" : `Step ${payrollDone + 1} of ${PAYROLL_STEPS.length} is in progress`}
        className="mt-6"
      >
        <ol className="px-5 py-5">
          {PAYROLL_STEPS.map((step, i) => {
            const done = i < payrollDone;
            const active = i === payrollDone;
            const yours = step.role === role.id;
            return (
              <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <div className="flex flex-col items-center">
                  <span
                    className={cn(
                      "grid size-8 place-items-center rounded-full border font-mono text-xs font-medium",
                      done && "border-primary bg-primary text-primary-foreground",
                      active && "border-brass bg-warning-soft text-warning",
                      !done && !active && "bg-muted text-muted-foreground",
                    )}
                  >
                    {done ? <Check className="size-4" /> : i + 1}
                  </span>
                  {i < PAYROLL_STEPS.length - 1 ? <span className={cn("w-px flex-1", done ? "bg-primary" : "bg-border")} /> : null}
                </div>
                <div className={cn("pb-6", active && "-mt-2 mb-4 rounded-lg border border-brass bg-warning-soft/40 px-4 py-3")}>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium">{step.owner}</p>
                    {yours ? <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">Your step</span> : null}
                    <span className="text-xs text-muted-foreground">{done ? "Completed" : active ? "In progress" : "Waiting"}</span>
                  </div>
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{step.action}</p>
                  {active ? (
                    yours ? (
                      <Button size="sm" className="mt-3" onClick={completePayrollStep}>
                        <Check className="size-4" /> Mark step {i + 1} complete
                      </Button>
                    ) : (
                      <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Lock className="size-3.5" /> Waiting for {getRole(step.role).person} ({getRole(step.role).title}).
                      </p>
                    )
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </Panel>
    </>
  );
}
