import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, History, ShieldCheck, Workflow } from "lucide-react";
import { ROLES, type Role } from "@/lib/portal-access";
import { usePortal } from "@/components/portal/portal-context";
import { BrandMark } from "@/components/portal/ui";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign in — College Management Portal" },
      { name: "description", content: "Sign in to the college management portal. Each role sees its own Finance & Accounts workspace and the departments it works with." },
      { property: "og:title", content: "Sign in — College Management Portal" },
      { property: "og:description", content: "Each role sees its own Finance & Accounts workspace and the departments it works with." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignIn,
});

const GROUPS: Role["group"][] = ["Management", "Finance & Accounts", "Connected departments"];
const POINTS = [
  { icon: ShieldCheck, text: "Each person sees only the records and actions their role is authorised for." },
  { icon: Workflow, text: "Finance shares status with Admission, HR, Procurement and other departments." },
  { icon: History, text: "Every approval is recorded with the user, date, time and decision." },
];

function SignIn() {
  const { signIn } = usePortal();
  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="flex flex-col justify-between gap-10 bg-sidebar px-6 py-8 text-sidebar-foreground sm:px-10 lg:py-12">
        <div className="flex items-center gap-3">
          <BrandMark className="size-10 rounded-lg ring-1 ring-sidebar-border" />
          <div>
            <p className="font-display text-lg leading-tight font-semibold text-sidebar-accent-foreground">College Management Portal</p>
            <p className="text-xs tracking-[0.14em] text-sidebar-primary uppercase">Finance &amp; Accounts</p>
          </div>
        </div>
        <div>
          <h1 className="max-w-md font-display text-3xl leading-tight font-semibold text-sidebar-accent-foreground sm:text-4xl">
            One set of accounts, connected to every department.
          </h1>
          <ul className="mt-8 space-y-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="grid max-w-md grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm">
                <Icon className="mt-0.5 size-4 text-sidebar-primary" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-sidebar-foreground/70">SOP-FIN-ACC-01 · Version 1.0 · Internal — institutional use</p>
      </aside>

      <main className="px-6 py-8 sm:px-10 lg:py-12">
        <div className="mx-auto max-w-xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Choose your account</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Every employee has a separate account. These are sample accounts, one per role, so you can see what each one is allowed to do.
          </p>
          {GROUPS.map((group) => (
            <section key={group} className="mt-7">
              <h3 className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">{group}</h3>
              <ul className="mt-2.5 space-y-2">
                {ROLES.filter((r) => r.group === group).map((r) => (
                  <li key={r.id}>
                    <Link
                      to="/portal"
                      onClick={() => signIn(r.id)}
                      className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5 rounded-lg border bg-card px-4 py-3 transition-colors hover:border-primary hover:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
                    >
                      <span className="grid size-10 place-items-center rounded-full bg-accent font-mono text-xs font-medium text-accent-foreground">{r.initials}</span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold">{r.title}</span>
                        <span className="block truncate text-xs text-muted-foreground">{r.person} · {r.department}</span>
                      </span>
                      <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
