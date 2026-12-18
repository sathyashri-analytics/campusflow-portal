import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, Lock, PencilLine, Search } from "lucide-react";
import { toast } from "sonner";
import { getRole, moduleAccess, submenuAccess, submenuManagers, ROLES } from "@/lib/portal-access";
import { MODULES } from "@/lib/portal-data";
import { useRole } from "@/components/portal/portal-context";
import { DataTable, PageHeader } from "@/components/portal/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portal/$moduleId")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } => {
    const tab = search["tab"];
    return typeof tab === "string" ? { tab } : {};
  },
  head: ({ params }) => {
    const mod = MODULES.find((m) => m.id === params.moduleId);
    const title = `${mod?.name ?? "Module"} — College Management Portal`;
    const description = mod?.summary ?? "A module of the college management portal.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ModulePage,
});

function Blocked({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto mt-16 max-w-md rounded-lg border bg-card px-6 py-10 text-center">
      <Lock className="mx-auto size-6 text-muted-foreground" />
      <h1 className="mt-3 font-display text-xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
      <Button asChild className="mt-5"><Link to="/portal">Back to my workspace</Link></Button>
    </div>
  );
}

function ModulePage() {
  const { moduleId } = Route.useParams();
  const { tab } = Route.useSearch();
  const role = useRole();
  const [query, setQuery] = useState("");
  const mod = MODULES.find((m) => m.id === moduleId);

  if (!mod) return <Blocked title="This page doesn't exist" text="The module you opened isn't part of the portal." />;
  if (moduleAccess(role.id, mod.id) === "none") {
    const allowed = ROLES.filter((r) => moduleAccess(r.id, mod.id) !== "none").map((r) => r.title).join(", ");
    return <Blocked title={`${mod.name} isn't open to your role`} text={`It is available to: ${allowed}.`} />;
  }

  const current = mod.submenus.find((s) => s.slug === tab) ?? mod.submenus[0];
  if (!current) return null;
  const access = submenuAccess(role.id, mod.id, current.name);
  const managers = submenuManagers(mod.id, current.name);
  const q = query.trim().toLowerCase();
  const data = q
    ? { columns: current.data.columns, rows: current.data.rows.filter((r) => r.some((c) => String(c).toLowerCase().includes(q))) }
    : current.data;

  return (
    <>
      <PageHeader eyebrow="Finance & Accounts" title={mod.name} description={mod.summary}>
        <div className="max-w-sm text-xs text-muted-foreground sm:text-right">
          <p className="font-medium text-foreground">Connected departments</p>
          <p className="mt-0.5">{mod.connects.join(" · ")}</p>
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <nav aria-label={`${mod.name} submenus`} className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {mod.submenus.map((s) => {
            const locked = submenuAccess(role.id, mod.id, s.name) === "view";
            return (
              <Link
                key={s.slug}
                to="/portal/$moduleId"
                params={{ moduleId: mod.id }}
                search={{ tab: s.slug }}
                aria-current={s.slug === current.slug ? "page" : undefined}
                className={cn(
                  "flex shrink-0 items-center justify-between gap-2 rounded-md px-3 py-2 text-sm whitespace-nowrap transition-colors hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden lg:whitespace-normal",
                  s.slug === current.slug ? "bg-accent font-medium text-accent-foreground" : "text-muted-foreground",
                )}
              >
                {s.name}
                {locked ? <Eye className="size-3.5 shrink-0 opacity-60" aria-label="View only" /> : null}
              </Link>
            );
          })}
        </nav>

        <section className="min-w-0 rounded-lg border bg-card">
          <header className="flex flex-col gap-4 border-b px-5 py-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-lg font-semibold">{current.name}</h2>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                    access === "manage" ? "bg-success-soft text-success" : "bg-muted text-muted-foreground",
                  )}
                >
                  {access === "manage" ? <PencilLine className="size-3" /> : <Eye className="size-3" />}
                  {access === "manage" ? "You can make changes" : "View only"}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{current.desc}</p>
              {access === "view" && managers ? (
                <p className="mt-2 flex items-start gap-1.5 text-xs text-muted-foreground">
                  <Lock className="mt-0.5 size-3 shrink-0" />
                  Changes here are made only by {managers.map((r) => getRole(r).title).join(" or ")}.
                </p>
              ) : null}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search records" aria-label="Search records" className="w-44 pl-8" />
              </div>
              <Button
                disabled={access !== "manage"}
                onClick={() => toast(`${current.action} — coming soon`, { description: "This version shows sample records; saving isn't connected yet." })}
              >
                {access !== "manage" ? <Lock className="size-4" /> : null}
                {current.action}
              </Button>
            </div>
          </header>
          <DataTable data={data} empty={q ? "No records match your search." : "No records here yet."} />
        </section>
      </div>
    </>
  );
}
