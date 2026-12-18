import { createFileRoute, Link, Navigate, Outlet } from "@tanstack/react-router";
import { useState } from "react";
import {
  BadgeCheck, BookOpenCheck, Building2, ClipboardCheck, FileBarChart, GraduationCap, LayoutDashboard,
  LogOut, Menu, Network, PiggyBank, Receipt, ScrollText, Truck, Users, type LucideIcon,
} from "lucide-react";
import { ROLES, PAYROLL_VIEWERS, isRoleId, moduleAccess, decisionCheck, type ModuleId } from "@/lib/portal-access";
import { MODULES } from "@/lib/portal-data";
import { usePortal } from "@/components/portal/portal-context";
import { BrandMark } from "@/components/portal/ui";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/portal")({
  component: PortalLayout,
});

const MODULE_ICONS: Record<ModuleId, LucideIcon> = {
  dashboard: LayoutDashboard,
  fees: Receipt,
  accounts: BookOpenCheck,
  budget: PiggyBank,
  scholarship: GraduationCap,
  vendor: Truck,
  audit: ClipboardCheck,
  reports: FileBarChart,
};

const linkClass =
  "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-md px-3 py-2 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[status=active]:bg-sidebar-accent data-[status=active]:font-medium data-[status=active]:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-sidebar-ring focus-visible:outline-hidden";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const { role, approvals } = usePortal();
  if (!role) return null;
  const waiting = approvals.filter((a) => a.status === "Awaiting approval" && decisionCheck(role.id, a).allowed).length;
  const modules = MODULES.filter((m) => moduleAccess(role.id, m.id) !== "none");
  const click = onNavigate ? { onClick: onNavigate } : {};
  return (
    <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-4" aria-label="Portal">
      <div className="space-y-1">
        <Link to="/portal" activeOptions={{ exact: true }} className={linkClass} {...click}>
          <LayoutDashboard className="size-4" />
          <span className="truncate">{moduleAccess(role.id, "dashboard") === "none" ? "My workspace" : "Finance Dashboard"}</span>
        </Link>
        {modules.map((m) => {
          const Icon = MODULE_ICONS[m.id];
          return (
            <Link key={m.id} to="/portal/$moduleId" params={{ moduleId: m.id }} className={linkClass} {...click}>
              <Icon className="size-4" />
              <span className="truncate">{m.name}</span>
            </Link>
          );
        })}
      </div>
      <div className="space-y-1">
        <p className="px-3 pb-1 text-[11px] font-medium tracking-[0.14em] text-sidebar-foreground/60 uppercase">Workflows &amp; controls</p>
        <Link to="/portal/approvals" className={linkClass} {...click}>
          <BadgeCheck className="size-4" />
          <span className="truncate">Approvals</span>
          {waiting > 0 ? (
            <span className="rounded-full bg-sidebar-primary px-1.5 font-mono text-[11px] font-medium text-sidebar-primary-foreground">{waiting}</span>
          ) : null}
        </Link>
        {PAYROLL_VIEWERS.includes(role.id) ? (
          <Link to="/portal/payroll" className={linkClass} {...click}>
            <Users className="size-4" />
            <span className="truncate">Monthly Payroll</span>
          </Link>
        ) : null}
        <Link to="/portal/connections" className={linkClass} {...click}>
          <Network className="size-4" />
          <span className="truncate">Department Connections</span>
        </Link>
        <Link to="/portal/controls" className={linkClass} {...click}>
          <ScrollText className="size-4" />
          <span className="truncate">Rules &amp; Audit Trail</span>
        </Link>
      </div>
    </nav>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3 border-b border-sidebar-border px-5 py-4">
      <BrandMark className="size-9 rounded-lg ring-1 ring-sidebar-border" />
      <div className="min-w-0">
        <p className="truncate font-display text-[15px] leading-tight font-semibold text-sidebar-accent-foreground">College Portal</p>
        <p className="text-[11px] tracking-[0.14em] text-sidebar-primary uppercase">Finance &amp; Accounts</p>
      </div>
    </div>
  );
}

function PortalLayout() {
  const { role, ready, signIn, signOut } = usePortal();
  const [open, setOpen] = useState(false);

  if (!ready) return <div className="min-h-screen bg-background" aria-busy="true" />;
  if (!role) return <Navigate to="/" />;

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col bg-sidebar lg:flex">
        <Brand />
        <NavLinks />
        <div className="border-t border-sidebar-border px-5 py-4 text-xs text-sidebar-foreground/70">
          <Building2 className="mb-1.5 size-4 text-sidebar-primary" />
          Financial year 2026–27
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-col">
        <header className="sticky top-0 z-20 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b bg-background/90 px-4 py-2.5 backdrop-blur-sm sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex w-72 flex-col gap-0 border-sidebar-border bg-sidebar p-0">
              <SheetTitle className="sr-only">Portal menu</SheetTitle>
              <Brand />
              <NavLinks onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent font-mono text-xs font-medium text-accent-foreground">{role.initials}</span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{role.person}</p>
              <p className="truncate text-xs text-muted-foreground">{role.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Select value={role.id} onValueChange={(v) => { if (isRoleId(v)) signIn(v); }}>
              <SelectTrigger className="hidden w-56 sm:flex" aria-label="Switch account">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ROLES.map((r) => (
                  <SelectItem key={r.id} value={r.id}>{r.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button asChild variant="outline" size="sm">
              <Link to="/" onClick={signOut}>
                <LogOut className="size-4" />
                <span className="hidden sm:inline">Sign out</span>
              </Link>
            </Button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
