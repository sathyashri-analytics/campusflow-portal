// Roles, module access and approval rules for the college portal (from SOP-FIN-ACC-01).

export type RoleId =
  | "principal"
  | "finance_officer"
  | "accountant"
  | "fee_officer"
  | "auditor"
  | "scholarship_officer"
  | "hr_officer"
  | "admission_officer"
  | "procurement_officer";

export type ModuleId =
  | "dashboard"
  | "fees"
  | "accounts"
  | "budget"
  | "scholarship"
  | "vendor"
  | "audit"
  | "reports";

export type Access = "manage" | "view" | "none";

export interface Role {
  id: RoleId;
  title: string;
  group: "Management" | "Finance & Accounts" | "Connected departments";
  department: string;
  person: string;
  initials: string;
  responsibility: string;
  reportsTo: string;
}

export const ROLES: Role[] = [
  {
    id: "principal",
    title: "Principal / Management",
    group: "Management",
    department: "Management",
    person: "Dr. R. Venkataraman",
    initials: "RV",
    responsibility: "Overall institutional authority; sets policy and financial direction.",
    reportsTo: "Governing body",
  },
  {
    id: "finance_officer",
    title: "Finance Officer / Comptroller",
    group: "Finance & Accounts",
    department: "Finance & Accounts",
    person: "Meenakshi Sundaram",
    initials: "MS",
    responsibility:
      "Heads financial operations, budgeting, expenditure monitoring and financial compliance.",
    reportsTo: "Principal / Management",
  },
  {
    id: "accountant",
    title: "Accountant",
    group: "Finance & Accounts",
    department: "Finance & Accounts",
    person: "Karthik Rajan",
    initials: "KR",
    responsibility:
      "Maintains accounts, ledgers, income and expense records, payment processing and bank reconciliation.",
    reportsTo: "Finance Officer / Comptroller",
  },
  {
    id: "fee_officer",
    title: "Fee Collection Officer",
    group: "Finance & Accounts",
    department: "Finance & Accounts",
    person: "Priya Nair",
    initials: "PN",
    responsibility:
      "Manages student fee demands, collections, receipts, pending fees and defaulter reports.",
    reportsTo: "Finance Officer / Comptroller",
  },
  {
    id: "auditor",
    title: "Audit & Compliance Officer",
    group: "Finance & Accounts",
    department: "Audit & Compliance",
    person: "S. Balasubramanian",
    initials: "SB",
    responsibility:
      "Checks transaction accuracy, supporting documents, approvals and compliance.",
    reportsTo: "Audit Committee / Management (independent)",
  },
  {
    id: "scholarship_officer",
    title: "Scholarship / Financial Aid Officer",
    group: "Finance & Accounts",
    department: "Finance & Accounts",
    person: "Fathima Begum",
    initials: "FB",
    responsibility:
      "Processes scholarship applications, verifies documents and manages fee concessions / waivers.",
    reportsTo: "Finance Officer / Comptroller",
  },
  {
    id: "hr_officer",
    title: "HR & Payroll Officer",
    group: "Connected departments",
    department: "HR & Payroll",
    person: "Anitha Krishnan",
    initials: "AK",
    responsibility:
      "Prepares monthly salary details and submits payroll to Finance through the portal.",
    reportsTo: "Principal / Management",
  },
  {
    id: "admission_officer",
    title: "Admission Officer",
    group: "Connected departments",
    department: "Admission",
    person: "Joseph Mathew",
    initials: "JM",
    responsibility:
      "Admits students and shares course and category details so the right fees are assigned.",
    reportsTo: "Principal / Management",
  },
  {
    id: "procurement_officer",
    title: "Procurement Officer",
    group: "Connected departments",
    department: "Procurement",
    person: "Deepak Sharma",
    initials: "DS",
    responsibility:
      "Registers vendors, raises purchase requests and orders, and confirms goods or services received.",
    reportsTo: "Principal / Management",
  },
];

export function isRoleId(value: string): value is RoleId {
  return ROLES.some((r) => r.id === value);
}

export function getRole(id: RoleId): Role {
  const role = ROLES.find((r) => r.id === id);
  if (!role) throw new Error(`Unknown role: ${id}`);
  return role;
}

export const MODULE_LABELS: Record<ModuleId, string> = {
  dashboard: "Finance Dashboard",
  fees: "Fee Management",
  accounts: "Accounts Management",
  budget: "Budget Management",
  scholarship: "Scholarship & Concession",
  vendor: "Vendor Payments",
  audit: "Audit & Compliance",
  reports: "Financial Reports",
};

export const MODULE_IDS: ModuleId[] = [
  "dashboard",
  "fees",
  "accounts",
  "budget",
  "scholarship",
  "vendor",
  "audit",
  "reports",
];

const all = (a: Access): Record<ModuleId, Access> => ({
  dashboard: a,
  fees: a,
  accounts: a,
  budget: a,
  scholarship: a,
  vendor: a,
  audit: a,
  reports: a,
});

export const MODULE_ACCESS: Record<RoleId, Record<ModuleId, Access>> = {
  principal: all("view"),
  finance_officer: { ...all("manage"), audit: "view" },
  accountant: {
    dashboard: "view",
    fees: "view",
    accounts: "manage",
    budget: "view",
    scholarship: "view",
    vendor: "manage",
    audit: "view",
    reports: "view",
  },
  fee_officer: {
    ...all("none"),
    dashboard: "view",
    fees: "manage",
    scholarship: "view",
    reports: "view",
  },
  // The auditor reviews everything but changes nothing outside the audit module.
  auditor: { ...all("view"), audit: "manage" },
  scholarship_officer: {
    ...all("none"),
    dashboard: "view",
    fees: "view",
    scholarship: "manage",
    reports: "view",
  },
  hr_officer: { ...all("none"), budget: "view" },
  admission_officer: { ...all("none"), fees: "view", scholarship: "view", budget: "view" },
  procurement_officer: { ...all("none"), vendor: "view", budget: "view" },
};

const DEPARTMENT_REQUESTERS: RoleId[] = [
  "finance_officer",
  "hr_officer",
  "admission_officer",
  "procurement_officer",
];
const PROCUREMENT: RoleId[] = ["procurement_officer", "finance_officer"];
const APPROVERS: RoleId[] = ["finance_officer", "principal"];

/** Submenus where only the listed roles may make changes, whatever their module access. */
export const SUBMENU_MANAGERS: Partial<Record<ModuleId, Record<string, RoleId[]>>> = {
  fees: { "Fee Structure": ["finance_officer"] },
  budget: {
    "Budget Requests": DEPARTMENT_REQUESTERS,
    "Budget Approval": APPROVERS,
    "Budget Revision": APPROVERS,
  },
  scholarship: { "Scholarship Approval": APPROVERS },
  vendor: {
    "Vendor Registration": PROCUREMENT,
    "Vendor Master": PROCUREMENT,
    "Purchase Requests": PROCUREMENT,
    "Purchase Orders": PROCUREMENT,
    "Goods / Service Receipt": PROCUREMENT,
    "Payment Approval": ["finance_officer"],
    "Payment Processing": ["accountant"],
  },
};

export function moduleAccess(role: RoleId, module: ModuleId): Access {
  return MODULE_ACCESS[role][module];
}

export function submenuManagers(module: ModuleId, submenu: string): RoleId[] | undefined {
  return SUBMENU_MANAGERS[module]?.[submenu];
}

export function submenuAccess(role: RoleId, module: ModuleId, submenu: string): Access {
  const level = moduleAccess(role, module);
  if (level === "none") return "none";
  const managers = submenuManagers(module, submenu);
  if (managers) return managers.includes(role) ? "manage" : "view";
  return level;
}

export interface Decidable {
  raisedBy: RoleId;
  approvers: RoleId[];
}

/** Nobody approves their own request, and only the named approvers may decide. */
export function decisionCheck(
  role: RoleId,
  item: Decidable,
): { allowed: boolean; reason: string } {
  if (item.raisedBy === role) {
    return {
      allowed: false,
      reason: "You raised this request, so someone else must approve it.",
    };
  }
  if (!item.approvers.includes(role)) {
    const names = item.approvers.map((r) => getRole(r).title).join(" or ");
    return { allowed: false, reason: `Needs a decision from ${names}.` };
  }
  return { allowed: true, reason: "" };
}

export const PAYROLL_VIEWERS: RoleId[] = [
  "principal",
  "finance_officer",
  "accountant",
  "auditor",
  "hr_officer",
];
