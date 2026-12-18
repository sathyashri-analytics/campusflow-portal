import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { decisionCheck, getRole, isRoleId, type Role, type RoleId } from "@/lib/portal-access";
import { APPROVALS, HISTORY, PAYROLL_STEPS, type ApprovalItem, type HistoryEntry } from "@/lib/portal-data";

const STORAGE_KEY = "college-portal-role";

interface PortalState {
  role: Role | null;
  ready: boolean;
  signIn: (id: RoleId) => void;
  signOut: () => void;
  approvals: ApprovalItem[];
  decide: (ref: string, decision: "Approved" | "Rejected") => void;
  payrollDone: number;
  completePayrollStep: () => void;
  history: HistoryEntry[];
}

const PortalContext = createContext<PortalState | null>(null);

const stamp = () => new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

export function PortalProvider({ children }: { children: ReactNode }) {
  const [roleId, setRoleId] = useState<RoleId | null>(null);
  const [ready, setReady] = useState(false);
  const [approvals, setApprovals] = useState<ApprovalItem[]>(APPROVALS);
  const [payrollDone, setPayrollDone] = useState(2);
  const [history, setHistory] = useState<HistoryEntry[]>(HISTORY);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && isRoleId(saved)) setRoleId(saved);
    setReady(true);
  }, []);

  const signIn = useCallback((id: RoleId) => {
    window.localStorage.setItem(STORAGE_KEY, id);
    setRoleId(id);
  }, []);

  const signOut = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    setRoleId(null);
  }, []);

  const log = useCallback((id: RoleId, ref: string, title: string, decision: string) => {
    const r = getRole(id);
    setHistory((h) => [
      { id: `${ref}-${h.length}`, ref, title, user: r.person, role: r.title, decision, at: stamp() },
      ...h,
    ]);
  }, []);

  const decide = useCallback(
    (ref: string, decision: "Approved" | "Rejected") => {
      if (!roleId) return;
      const item = approvals.find((a) => a.ref === ref);
      if (!item || item.status !== "Awaiting approval" || !decisionCheck(roleId, item).allowed) return;
      setApprovals((list) => list.map((a) => (a.ref === ref ? { ...a, status: decision } : a)));
      log(roleId, ref, `${item.type} — ${item.title}`, decision);
    },
    [approvals, log, roleId],
  );

  const completePayrollStep = useCallback(() => {
    const step = PAYROLL_STEPS[payrollDone];
    if (!roleId || !step || step.role !== roleId) return;
    setPayrollDone((n) => n + 1);
    log(roleId, "PAYROLL-DEC", `Payroll step ${payrollDone + 1} — ${step.owner}`, "Completed");
  }, [log, payrollDone, roleId]);

  const value = useMemo<PortalState>(
    () => ({
      role: roleId ? getRole(roleId) : null,
      ready,
      signIn,
      signOut,
      approvals,
      decide,
      payrollDone,
      completePayrollStep,
      history,
    }),
    [roleId, ready, signIn, signOut, approvals, decide, payrollDone, completePayrollStep, history],
  );

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}

export function usePortal(): PortalState {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error("usePortal must be used inside PortalProvider");
  return ctx;
}

/** For pages inside the signed-in layout, where a role is always present. */
export function useRole(): Role {
  const { role } = usePortal();
  if (!role) throw new Error("No signed-in role");
  return role;
}
