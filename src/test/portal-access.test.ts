import { describe, expect, it } from "vitest";
import { decisionCheck, moduleAccess, submenuAccess } from "@/lib/portal-access";

describe("portal access rules", () => {
  it("stops the Fee Collection Officer from changing approved fee structures", () => {
    expect(submenuAccess("fee_officer", "fees", "Fee Structure")).toBe("view");
    expect(submenuAccess("fee_officer", "fees", "Fee Collection")).toBe("manage");
    expect(submenuAccess("finance_officer", "fees", "Fee Structure")).toBe("manage");
  });

  it("stops Accountants from approving their own payment requests", () => {
    const payment = { raisedBy: "accountant", approvers: ["finance_officer"] } as const;
    expect(decisionCheck("accountant", { ...payment, approvers: [...payment.approvers] }).allowed).toBe(false);
    expect(decisionCheck("finance_officer", { ...payment, approvers: [...payment.approvers] }).allowed).toBe(true);
  });

  it("never lets a role approve a request it raised, even when it is an approver", () => {
    expect(
      decisionCheck("finance_officer", {
        raisedBy: "finance_officer",
        approvers: ["finance_officer", "principal"],
      }).allowed,
    ).toBe(false);
  });

  it("keeps the auditor independent: reviews everything, edits only audit records", () => {
    expect(moduleAccess("auditor", "accounts")).toBe("view");
    expect(moduleAccess("auditor", "audit")).toBe("manage");
    expect(moduleAccess("finance_officer", "audit")).toBe("view");
  });

  it("lets users reach only their authorised modules", () => {
    expect(moduleAccess("hr_officer", "accounts")).toBe("none");
    expect(submenuAccess("hr_officer", "accounts", "General Ledger")).toBe("none");
    expect(submenuAccess("procurement_officer", "vendor", "Payment Processing")).toBe("view");
    expect(submenuAccess("procurement_officer", "vendor", "Purchase Orders")).toBe("manage");
  });
});
