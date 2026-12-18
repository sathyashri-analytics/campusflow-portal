// Sample data for the college portal UI. Menus and submenus follow SOP-FIN-ACC-01.
import type { ModuleId, RoleId } from "./portal-access";

export type Cell = string | number;
export interface Dataset {
  columns: string[];
  rows: Cell[][];
}

const ds = (columns: string[], rows: Cell[][]): Dataset => ({ columns, rows });
const only = (d: Dataset, column: string, values: string[]): Dataset => {
  const i = d.columns.indexOf(column);
  return { columns: d.columns, rows: d.rows.filter((r) => values.includes(String(r[i]))) };
};

export const inr = (n: number) => `₹${new Intl.NumberFormat("en-IN").format(n)}`;
export const inrCompact = (n: number) =>
  n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1)} L` : inr(n);

/* ---------- Fee Management ---------- */
const feeStructure = ds(
  ["Course", "Semester", "Tuition (₹)", "Lab (₹)", "Other (₹)", "Total (₹)", "Status"],
  [
    ["B.Sc Computer Science", "Sem 1", 32000, 6000, 4500, 42500, "Approved"],
    ["B.Com General", "Sem 1", 24000, 0, 4000, 28000, "Approved"],
    ["BBA", "Sem 3", 30000, 0, 4500, 34500, "Approved"],
    ["M.Sc Physics", "Sem 1", 38000, 9000, 5000, 52000, "Approved"],
    ["B.A English", "Sem 5", 20000, 0, 3500, 23500, "Under review"],
  ],
);
const students = ds(
  ["Student ID", "Student", "Course", "Semester", "Demand (₹)", "Paid (₹)", "Pending (₹)", "Due date", "Status"],
  [
    ["24CS017", "Aarav Menon", "B.Sc Computer Science", "Sem 5", 42500, 42500, 0, "30 Nov 2026", "Paid"],
    ["25BC102", "Divya Lakshmi", "B.Com General", "Sem 3", 28000, 14000, 14000, "30 Nov 2026", "Partial"],
    ["26BB044", "Mohammed Irfan", "BBA", "Sem 1", 34500, 0, 34500, "15 Nov 2026", "Overdue"],
    ["26MP009", "Sneha Reddy", "M.Sc Physics", "Sem 1", 52000, 52000, 0, "30 Nov 2026", "Paid"],
    ["24BA061", "Harish Kumar", "B.A English", "Sem 5", 23500, 10000, 13500, "15 Nov 2026", "Overdue"],
    ["25CS033", "Nandhini Raj", "B.Sc Computer Science", "Sem 3", 42500, 0, 42500, "31 Dec 2026", "Pending"],
  ],
);
const feeAssignment = ds(
  ["Student ID", "Student", "Course", "Category", "Fee structure", "Assigned on", "Status"],
  [
    ["26BB044", "Mohammed Irfan", "BBA", "General", "BBA · Sem 1", "02 Jul 2026", "Active"],
    ["26MP009", "Sneha Reddy", "M.Sc Physics", "Merit", "M.Sc Physics · Sem 1", "02 Jul 2026", "Active"],
    ["26CS071", "Kavin Prakash", "B.Sc Computer Science", "General", "B.Sc CS · Sem 1", "—", "Pending"],
    ["26BC118", "Revathi S", "B.Com General", "First graduate", "B.Com · Sem 1", "—", "Pending"],
  ],
);
const receipts = ds(
  ["Receipt no.", "Date", "Student", "Mode", "Amount (₹)", "Collected by", "Status"],
  [
    ["RC-26-04812", "18 Dec 2026", "Aarav Menon", "UPI", 42500, "Priya Nair", "Issued"],
    ["RC-26-04811", "18 Dec 2026", "Divya Lakshmi", "Card", 14000, "Priya Nair", "Issued"],
    ["RC-26-04810", "17 Dec 2026", "Sneha Reddy", "Net banking", 52000, "Priya Nair", "Issued"],
    ["RC-26-04809", "17 Dec 2026", "Harish Kumar", "Cash", 10000, "Priya Nair", "Verified"],
    ["RC-26-04808", "16 Dec 2026", "Lokesh V", "UPI", 28000, "Priya Nair", "Verified"],
  ],
);
const defaulters = ds(
  ["Student", "Course", "Pending (₹)", "Days overdue", "Last follow-up", "Status"],
  [
    ["Mohammed Irfan", "BBA", 34500, 33, "12 Dec 2026 · Call to parent", "Follow-up"],
    ["Harish Kumar", "B.A English", 13500, 33, "10 Dec 2026 · Reminder letter", "Follow-up"],
    ["Ganesh Babu", "B.Com General", 28000, 48, "05 Dec 2026 · Notice issued", "Overdue"],
    ["Yamini K", "B.Sc Computer Science", 21250, 18, "14 Dec 2026 · SMS reminder", "Follow-up"],
  ],
);
const refunds = ds(
  ["Refund ref.", "Student", "Reason", "Amount (₹)", "Requested on", "Status"],
  [
    ["REF-077", "Sanjay Pillai", "Admission withdrawn within refund window", 18000, "14 Dec 2026", "Awaiting approval"],
    ["REF-076", "Keerthana M", "Excess payment", 2500, "09 Dec 2026", "Approved"],
    ["REF-075", "Vignesh R", "Scholarship adjusted after payment", 12000, "01 Dec 2026", "Paid"],
  ],
);
const feeReport = ds(
  ["Course", "Students", "Demand (₹)", "Collected (₹)", "Outstanding (₹)", "Collected"],
  [
    ["B.Sc Computer Science", 420, 17850000, 14620000, 3230000, "82%"],
    ["B.Com General", 510, 14280000, 11560000, 2720000, "81%"],
    ["BBA", 360, 12420000, 9680000, 2740000, "78%"],
    ["M.Sc Physics", 96, 4992000, 4310000, 682000, "86%"],
    ["B.A English", 440, 10340000, 8030000, 2310000, "78%"],
  ],
);

/* ---------- Accounts Management ---------- */
const chart = ds(
  ["Code", "Account", "Type", "Balance (₹)"],
  [
    ["1010", "Cash in hand", "Asset", 186400],
    ["1020", "Bank — Current account", "Asset", 21840000],
    ["1210", "Student fees receivable", "Asset", 11600000],
    ["2010", "Vendor payables", "Liability", 2365000],
    ["4010", "Tuition fee income", "Income", 48200000],
    ["5010", "Salaries and wages", "Expense", 24800000],
    ["5040", "Laboratory and equipment", "Expense", 3100000],
  ],
);
const income = ds(
  ["Date", "Voucher", "Source", "Particulars", "Amount (₹)", "Recorded by"],
  [
    ["18 Dec 2026", "RV-3391", "Tuition fees", "Day collection — counter and online", 318500, "Karthik Rajan"],
    ["17 Dec 2026", "RV-3390", "Hostel fees", "December mess and room charges", 146000, "Karthik Rajan"],
    ["16 Dec 2026", "RV-3389", "Transport fees", "Route 4 and 7 term fee", 52000, "Karthik Rajan"],
    ["15 Dec 2026", "RV-3388", "Grants", "State research grant — 2nd instalment", 700000, "Karthik Rajan"],
    ["15 Dec 2026", "RV-3387", "Library", "Fines and lost-book charges", 3400, "Karthik Rajan"],
  ],
);
const expenses = ds(
  ["Date", "Voucher", "Head", "Particulars", "Amount (₹)", "Recorded by", "Status"],
  [
    ["17 Dec 2026", "PV-2210", "Utilities", "Electricity — November", 212400, "Karthik Rajan", "Posted"],
    ["16 Dec 2026", "PV-2209", "Laboratory and equipment", "Chemistry lab consumables", 184500, "Karthik Rajan", "Awaiting approval"],
    ["15 Dec 2026", "PV-2208", "Transport", "Diesel and bus maintenance", 96800, "Karthik Rajan", "Posted"],
    ["12 Dec 2026", "PV-2207", "Library", "Journal subscriptions 2027", 128000, "Karthik Rajan", "Posted"],
    ["10 Dec 2026", "PV-2206", "Administration", "Stationery and printing", 34200, "Karthik Rajan", "Posted"],
  ],
);
const ledger = ds(
  ["Date", "Voucher", "Account", "Particulars", "Debit (₹)", "Credit (₹)"],
  [
    ["18 Dec 2026", "RV-3391", "Tuition fee income", "Day collection", 0, 318500],
    ["18 Dec 2026", "RV-3391", "Bank — Current account", "Day collection deposited", 318500, 0],
    ["17 Dec 2026", "PV-2210", "Utilities", "Electricity — November", 212400, 0],
    ["17 Dec 2026", "RV-3390", "Hostel fee income", "December charges", 0, 146000],
    ["16 Dec 2026", "RV-3389", "Transport fee income", "Term fee", 0, 52000],
    ["15 Dec 2026", "PV-2208", "Transport", "Diesel and maintenance", 96800, 0],
  ],
);
const journal = ds(
  ["Journal no.", "Date", "Debit account", "Credit account", "Amount (₹)", "Narration", "Status"],
  [
    ["JV-311", "16 Dec 2026", "Scholarship expense", "Student fees receivable", 60000, "Merit scholarship adjusted against fees", "Posted"],
    ["JV-310", "12 Dec 2026", "Prepaid expenses", "Library", 96000, "Journal subscriptions for Jan–Sep 2027", "Posted"],
    ["JV-309", "05 Dec 2026", "Student fees receivable", "Tuition fee income", 425000, "Fee demand raised — late admissions", "In review"],
  ],
);
const cash = ds(
  ["Date", "Particulars", "Received (₹)", "Paid (₹)", "Balance (₹)"],
  [
    ["18 Dec 2026", "Counter fee collection", 64000, 0, 186400],
    ["18 Dec 2026", "Deposited to bank", 0, 120000, 122400],
    ["17 Dec 2026", "Counter fee collection", 82500, 0, 242400],
    ["17 Dec 2026", "Petty cash — office", 0, 4100, 159900],
  ],
);
const bank = ds(
  ["Date", "Bank", "Particulars", "Deposit (₹)", "Withdrawal (₹)", "Balance (₹)"],
  [
    ["18 Dec 2026", "Current A/c ••4471", "Online fee settlement", 254500, 0, 21840000],
    ["18 Dec 2026", "Current A/c ••4471", "Cash deposit", 120000, 0, 21585500],
    ["17 Dec 2026", "Current A/c ••4471", "Electricity board", 0, 212400, 21465500],
    ["15 Dec 2026", "Current A/c ••4471", "State research grant", 700000, 0, 21677900],
  ],
);
const recon = ds(
  ["Date", "Particulars", "Book (₹)", "Bank (₹)", "Difference (₹)", "Status"],
  [
    ["18 Dec 2026", "Online fee settlement", 254500, 254500, 0, "Matched"],
    ["17 Dec 2026", "Electricity board", 212400, 212400, 0, "Matched"],
    ["16 Dec 2026", "Cheque 004417 — bus maintenance", 96800, 0, 96800, "Unmatched"],
    ["15 Dec 2026", "Bank charges", 0, 590, 590, "Unmatched"],
  ],
);
const payable = ds(
  ["Party", "Reference", "Due date", "Amount (₹)", "Status"],
  [
    ["Sri Lakshmi Lab Supplies", "INV-8842", "24 Dec 2026", 184500, "Awaiting approval"],
    ["Coastal Bus Services", "INV-2291", "28 Dec 2026", 96800, "Approved"],
    ["Bright Print House", "INV-0457", "05 Jan 2027", 34200, "Pending"],
    ["Zenith IT Solutions", "INV-1130", "10 Jan 2027", 412000, "Pending"],
  ],
);
const receivable = ds(
  ["Party", "Reference", "Due date", "Amount (₹)", "Status"],
  [
    ["Student fees — Sem 1, 3, 5", "Fee demand Nov 2026", "30 Nov 2026", 11600000, "Overdue"],
    ["State Scholarship Department", "Post-matric scholarship claim", "31 Jan 2027", 1840000, "Submitted"],
    ["University Grants", "Research grant — 3rd instalment", "15 Mar 2027", 700000, "Pending"],
  ],
);

/* ---------- Budget Management ---------- */
const annualBudget = ds(
  ["Head", "2025–26 actual (₹)", "2026–27 budget (₹)", "Change", "Status"],
  [
    ["Salaries and wages", 35200000, 38000000, "+8%", "Approved"],
    ["Infrastructure and utilities", 9800000, 11000000, "+12%", "Approved"],
    ["Academics and laboratories", 8100000, 9000000, "+11%", "Approved"],
    ["Transport", 2300000, 2500000, "+9%", "Approved"],
    ["Library", 1400000, 1500000, "+7%", "Approved"],
  ],
);
export const DEPT_BUDGET = [
  { dept: "HR & Payroll", approved: 38000000, spent: 24800000 },
  { dept: "Infrastructure & utilities", approved: 11000000, spent: 7600000 },
  { dept: "Academics", approved: 9000000, spent: 4500000 },
  { dept: "Transport", approved: 2500000, spent: 1600000 },
  { dept: "Library", approved: 1500000, spent: 900000 },
];
const budget = ds(
  ["Department", "Approved (₹)", "Spent (₹)", "Remaining (₹)", "Utilised"],
  DEPT_BUDGET.map((b) => [
    b.dept,
    b.approved,
    b.spent,
    b.approved - b.spent,
    `${Math.round((b.spent / b.approved) * 100)}%`,
  ]),
);
const budgetReq = ds(
  ["Request", "Department", "Purpose", "Amount (₹)", "Requested on", "Status"],
  [
    ["BRQ-118", "HR & Payroll", "Faculty development programme", 250000, "15 Dec 2026", "Awaiting approval"],
    ["BRQ-117", "Procurement", "Smart classroom projectors (6)", 540000, "11 Dec 2026", "Awaiting approval"],
    ["BRQ-116", "Admission", "2027 admission campaign", 180000, "04 Dec 2026", "Approved"],
    ["BRQ-115", "Library", "E-journal platform renewal", 128000, "28 Nov 2026", "Approved"],
    ["BRQ-114", "Transport", "Additional bus — Route 9", 2400000, "20 Nov 2026", "Rejected"],
  ],
);
const expenditure = ds(
  ["Date", "Department", "Particulars", "Budget head", "Amount (₹)", "Status"],
  [
    ["17 Dec 2026", "Infrastructure & utilities", "Electricity — November", "Utilities", 212400, "Posted"],
    ["16 Dec 2026", "Academics", "Chemistry lab consumables", "Laboratories", 184500, "Awaiting approval"],
    ["15 Dec 2026", "Transport", "Diesel and bus maintenance", "Transport", 96800, "Posted"],
    ["12 Dec 2026", "Library", "Journal subscriptions 2027", "Library", 128000, "Posted"],
  ],
);
const budgetRevision = ds(
  ["Revision", "Department", "From (₹)", "To (₹)", "Reason", "Status"],
  [
    ["REV-09", "Academics", 8500000, 9000000, "New physics lab equipment", "Approved"],
    ["REV-10", "Transport", 2500000, 2800000, "Fuel price increase", "Under review"],
  ],
);

/* ---------- Scholarship & Concession ---------- */
const schemes = ds(
  ["Scheme", "Type", "Eligibility", "Award (₹)", "Status"],
  [
    ["Merit Scholarship", "Institutional", "Top 5% of each course", 30000, "Active"],
    ["Post-matric Scholarship", "Government", "Community and income certificate", 24000, "Active"],
    ["First Graduate Concession", "Government", "First graduate certificate", 25000, "Active"],
    ["Sports Excellence Award", "Institutional", "State-level representation", 15000, "Active"],
    ["Staff Ward Concession", "Institutional", "Child of a serving employee", 12000, "Active"],
  ],
);
const schApps = ds(
  ["Application", "Student", "Scheme", "Documents", "Eligibility", "Amount (₹)", "Status"],
  [
    ["SCH-0932", "Divya Lakshmi", "Post-matric Scholarship", "Verified", "Eligible", 24000, "Awaiting approval"],
    ["SCH-0931", "Revathi S", "First Graduate Concession", "Pending", "In review", 25000, "In review"],
    ["SCH-0930", "Sneha Reddy", "Merit Scholarship", "Verified", "Eligible", 30000, "Approved"],
    ["SCH-0929", "Harish Kumar", "Post-matric Scholarship", "Verified", "Not eligible", 24000, "Rejected"],
    ["SCH-0928", "Lokesh V", "Sports Excellence Award", "Verified", "Eligible", 15000, "Approved"],
  ],
);
const documents = ds(
  ["Application", "Student", "Document", "Issued by", "Checked on", "Status"],
  [
    ["SCH-0932", "Divya Lakshmi", "Income certificate", "Revenue Department", "13 Dec 2026", "Verified"],
    ["SCH-0932", "Divya Lakshmi", "Community certificate", "Revenue Department", "13 Dec 2026", "Verified"],
    ["SCH-0931", "Revathi S", "First graduate certificate", "Revenue Department", "—", "Pending"],
    ["SCH-0929", "Harish Kumar", "Income certificate", "Revenue Department", "08 Dec 2026", "Expired"],
  ],
);
const concessions = ds(
  ["Student", "Course", "Type", "Reduction", "Amount (₹)", "Approved by", "Status"],
  [
    ["Revathi S", "B.Com General", "Fee concession", "25% of tuition", 6000, "—", "In review"],
    ["Kavin Prakash", "B.Sc Computer Science", "Fee concession", "Staff ward", 12000, "Meenakshi Sundaram", "Approved"],
    ["Sneha Reddy", "M.Sc Physics", "Fee waiver", "Full tuition — merit", 38000, "Dr. R. Venkataraman", "Approved"],
    ["Lokesh V", "B.Com General", "Fee waiver", "Exam fee only", 1500, "Meenakshi Sundaram", "Approved"],
  ],
);
const disburse = ds(
  ["Scheme", "Student", "Amount (₹)", "Source", "Date", "Status"],
  [
    ["Merit Scholarship", "Sneha Reddy", 30000, "College fund", "10 Dec 2026", "Disbursed"],
    ["Sports Excellence Award", "Lokesh V", 15000, "College fund", "10 Dec 2026", "Disbursed"],
    ["Post-matric Scholarship", "128 students", 1840000, "State Scholarship Department", "—", "Submitted"],
    ["First Graduate Concession", "64 students", 1600000, "State Government", "22 Nov 2026", "Received"],
  ],
);
const approvalLog = ds(
  ["Reference", "Request", "Decision", "Decided by", "Date and time"],
  [
    ["SCH-0930", "Merit Scholarship — Sneha Reddy", "Approved", "Meenakshi Sundaram · Finance Officer", "09 Dec 2026, 11:42 am"],
    ["SCH-0929", "Post-matric Scholarship — Harish Kumar", "Rejected", "Meenakshi Sundaram · Finance Officer", "08 Dec 2026, 4:15 pm"],
    ["SCH-0928", "Sports Excellence Award — Lokesh V", "Approved", "Dr. R. Venkataraman · Principal", "07 Dec 2026, 10:05 am"],
  ],
);

/* ---------- Vendor Payments ---------- */
const vendors = ds(
  ["Vendor ID", "Vendor", "Category", "Contact", "Registered on", "Status"],
  [
    ["VND-041", "Sri Lakshmi Lab Supplies", "Laboratory", "Ramesh · 98400 00041", "12 Jun 2024", "Active"],
    ["VND-038", "Coastal Bus Services", "Transport", "Suresh · 98400 00038", "03 Jan 2024", "Active"],
    ["VND-052", "Zenith IT Solutions", "IT equipment", "Farah · 98400 00052", "19 Aug 2025", "Active"],
    ["VND-047", "Bright Print House", "Printing", "Mani · 98400 00047", "07 Feb 2025", "Active"],
    ["VND-058", "GreenLeaf Catering", "Hostel mess", "Latha · 98400 00058", "10 Dec 2026", "Under review"],
  ],
);
const pr = ds(
  ["Request", "Department", "Item", "Amount (₹)", "Raised on", "Status"],
  [
    ["PR-0661", "Academics", "Smart classroom projectors (6)", 540000, "11 Dec 2026", "Awaiting approval"],
    ["PR-0660", "Academics", "Chemistry lab consumables", 184500, "28 Nov 2026", "Approved"],
    ["PR-0659", "Transport", "Bus tyres (8)", 96000, "25 Nov 2026", "Approved"],
    ["PR-0658", "Hostel", "Mess kitchen equipment", 215000, "20 Nov 2026", "Rejected"],
  ],
);
const po = ds(
  ["PO no.", "Vendor", "Item", "Amount (₹)", "Date", "Status"],
  [
    ["PO-0418", "Sri Lakshmi Lab Supplies", "Chemistry lab consumables", 184500, "01 Dec 2026", "Received"],
    ["PO-0417", "Coastal Bus Services", "Bus tyres (8)", 96000, "27 Nov 2026", "Ordered"],
    ["PO-0416", "Zenith IT Solutions", "Desktop computers (10)", 412000, "18 Nov 2026", "Received"],
  ],
);
const grn = ds(
  ["GRN", "PO no.", "Vendor", "Received on", "Confirmed by", "Status"],
  [
    ["GRN-0302", "PO-0418", "Sri Lakshmi Lab Supplies", "09 Dec 2026", "Deepak Sharma", "Received"],
    ["GRN-0301", "PO-0416", "Zenith IT Solutions", "02 Dec 2026", "Deepak Sharma", "Received"],
    ["—", "PO-0417", "Coastal Bus Services", "—", "—", "Pending"],
  ],
);
const invoices = ds(
  ["Invoice", "Vendor", "PO no.", "Amount (₹)", "Invoice date", "Verification", "Payment"],
  [
    ["INV-8842", "Sri Lakshmi Lab Supplies", "PO-0418", 184500, "10 Dec 2026", "Verified", "Awaiting approval"],
    ["INV-2291", "Coastal Bus Services", "PO-0411", 96800, "08 Dec 2026", "Verified", "Approved"],
    ["INV-1130", "Zenith IT Solutions", "PO-0416", 412000, "04 Dec 2026", "In review", "Pending"],
    ["INV-0457", "Bright Print House", "PO-0409", 34200, "30 Nov 2026", "Verified", "Paid"],
  ],
);
const payments = ds(
  ["Payment", "Vendor", "Invoice", "Amount (₹)", "Mode", "Paid on", "Status"],
  [
    ["PAY-2041", "Sri Lakshmi Lab Supplies", "INV-8842", 184500, "NEFT", "—", "Awaiting approval"],
    ["PAY-2040", "Coastal Bus Services", "INV-2291", 96800, "NEFT", "—", "Approved"],
    ["PAY-2039", "Bright Print House", "INV-0457", 34200, "NEFT", "06 Dec 2026", "Paid"],
    ["PAY-2038", "Zenith IT Solutions", "INV-1098", 268000, "RTGS", "29 Nov 2026", "Paid"],
  ],
);
const vendorLedger = ds(
  ["Date", "Vendor", "Reference", "Debit (₹)", "Credit (₹)", "Balance (₹)"],
  [
    ["10 Dec 2026", "Sri Lakshmi Lab Supplies", "INV-8842", 0, 184500, 184500],
    ["06 Dec 2026", "Bright Print House", "PAY-2039", 34200, 0, 0],
    ["30 Nov 2026", "Bright Print House", "INV-0457", 0, 34200, 34200],
    ["29 Nov 2026", "Zenith IT Solutions", "PAY-2038", 268000, 0, 0],
  ],
);

/* ---------- Audit & Compliance ---------- */
const auditStatus = ds(
  ["Audit area", "Items checked", "Observations", "Open", "Status"],
  [
    ["Fee receipts", 420, 3, 1, "In progress"],
    ["Vendor invoices", 86, 2, 1, "In progress"],
    ["Expense claims", 132, 4, 2, "In progress"],
    ["Payroll — November", 186, 0, 0, "Completed"],
    ["Approvals", 58, 1, 0, "Completed"],
  ],
);
const verification = ds(
  ["Reference", "Type", "Checked item", "Amount (₹)", "Verified by", "Status"],
  [
    ["RV-3390", "Transaction", "Hostel fees — voucher and bank credit", 146000, "S. Balasubramanian", "Verified"],
    ["RC-26-04809", "Receipt", "Cash receipt against counter register", 10000, "S. Balasubramanian", "Verified"],
    ["INV-1130", "Invoice", "Invoice against PO and goods receipt", 412000, "—", "Pending"],
    ["PV-2206", "Expense", "Stationery bill and supporting quotation", 34200, "S. Balasubramanian", "Open"],
    ["PAY-2038", "Approval", "Payment approved by an authorised officer", 268000, "S. Balasubramanian", "Verified"],
  ],
);
const typed = (t: string) => only(verification, "Type", [t]);
const observations = ds(
  ["Obs. no.", "Area", "Observation", "Severity", "Raised on", "Status"],
  [
    ["OBS-031", "Expenses", "Stationery bill PV-2206 has only one quotation attached", "Medium", "14 Dec 2026", "Open"],
    ["OBS-030", "Fee receipts", "Receipt RC-26-04771 issued a day after cash was received", "Low", "09 Dec 2026", "In progress"],
    ["OBS-029", "Vendor invoices", "Invoice INV-1098 paid before goods receipt was confirmed", "High", "02 Dec 2026", "In progress"],
    ["OBS-028", "Approvals", "Refund REF-070 approval recorded without remarks", "Low", "25 Nov 2026", "Closed"],
  ],
);
const corrective = ds(
  ["Obs. no.", "Action", "Owner", "Target date", "Status"],
  [
    ["OBS-031", "Collect two more quotations and attach to voucher", "Karthik Rajan", "22 Dec 2026", "Open"],
    ["OBS-030", "Issue receipts on the day of collection; brief counter staff", "Priya Nair", "20 Dec 2026", "In progress"],
    ["OBS-029", "Block payment until goods receipt is confirmed", "Meenakshi Sundaram", "31 Dec 2026", "In progress"],
    ["OBS-028", "Make remarks mandatory on refund approvals", "Meenakshi Sundaram", "05 Dec 2026", "Closed"],
  ],
);
const compliance = ds(
  ["Document", "Period", "Owner", "Updated on", "Status"],
  [
    ["TDS return — Form 24Q", "Q2 2026–27", "Karthik Rajan", "28 Oct 2026", "Valid"],
    ["GST return", "November 2026", "Karthik Rajan", "11 Dec 2026", "Valid"],
    ["Provident fund remittance", "November 2026", "Anitha Krishnan", "13 Dec 2026", "Valid"],
    ["Statutory audit report", "2025–26", "S. Balasubramanian", "30 Sep 2026", "Valid"],
    ["Scholarship utilisation certificate", "2025–26", "Fathima Begum", "—", "Due"],
  ],
);
const auditReports = ds(
  ["Report", "Type", "Period", "Prepared by", "Status"],
  [
    ["Internal audit — Fee collection", "Internal", "Q2 2026–27", "S. Balasubramanian", "Completed"],
    ["Internal audit — Vendor payments", "Internal", "Q3 2026–27", "S. Balasubramanian", "In progress"],
    ["Statutory audit", "External", "2025–26", "External auditors", "Completed"],
  ],
);

/* ---------- Financial Reports ---------- */
export const MONTHLY_COLLECTION = [
  { m: "Apr", v: 62 }, { m: "May", v: 88 }, { m: "Jun", v: 41 }, { m: "Jul", v: 35 }, { m: "Aug", v: 30 },
  { m: "Sep", v: 74 }, { m: "Oct", v: 58 }, { m: "Nov", v: 49 }, { m: "Dec", v: 45 },
];
export const REVENUE_SOURCES = [
  { name: "Tuition fees", v: 482 },
  { name: "Hostel fees", v: 36 },
  { name: "Grants", v: 21 },
  { name: "Transport fees", v: 18 },
  { name: "Library and fines", v: 4 },
];
export const EXPENSE_HEADS = [
  { name: "Salaries and wages", v: 248 },
  { name: "Infrastructure and utilities", v: 76 },
  { name: "Laboratories and equipment", v: 31 },
  { name: "Transport", v: 16 },
  { name: "Administration", v: 14 },
  { name: "Library", v: 9 },
];
export const TOTALS = {
  collected: 48200000,
  pending: 11600000,
  expenses: 39400000,
  revenue: 56100000,
  budget: 62000000,
};
const daily = ds(
  ["Date", "Receipts", "Cash (₹)", "Online (₹)", "Total (₹)"],
  [
    ["18 Dec 2026", 14, 64000, 254500, 318500],
    ["17 Dec 2026", 19, 82500, 301000, 383500],
    ["16 Dec 2026", 11, 31000, 198500, 229500],
    ["15 Dec 2026", 16, 58000, 262000, 320000],
  ],
);
const monthly = ds(
  ["Month", "Collected (₹)", "Share of year"],
  MONTHLY_COLLECTION.map((x) => [`${x.m} 2026`, x.v * 100000, `${Math.round((x.v / 482) * 100)}%`]),
);
const annual = ds(
  ["Year", "Demand (₹)", "Collected (₹)", "Outstanding (₹)", "Collected"],
  [
    ["2026–27 (to date)", 59800000, 48200000, 11600000, "81%"],
    ["2025–26", 55400000, 54100000, 1300000, "98%"],
    ["2024–25", 51200000, 50600000, 600000, "99%"],
  ],
);
const lakh = (rows: { name: string; v: number }[], total: number) =>
  ds(
    ["Head", "Amount (₹)", "Share"],
    rows.map((r) => [r.name, r.v * 100000, `${Math.round((r.v / total) * 100)}%`]),
  );
const cashflow = ds(
  ["Month", "Inflow (₹)", "Outflow (₹)", "Net (₹)"],
  [
    ["December 2026 (to date)", 5210000, 3960000, 1250000],
    ["November 2026", 5640000, 4480000, 1160000],
    ["October 2026", 6520000, 4390000, 2130000],
    ["September 2026", 8150000, 4420000, 3730000],
  ],
);
const surplus = ds(
  ["Particulars", "Amount (₹)"],
  [
    ["Total income", 56100000],
    ["Total expenditure", 39400000],
    ["Surplus for the year to date", 16700000],
  ],
);
const balance = ds(
  ["Item", "Group", "Amount (₹)"],
  [
    ["Land, buildings and equipment", "Assets", 184000000],
    ["Bank and cash", "Assets", 22026400],
    ["Student fees receivable", "Assets", 11600000],
    ["Vendor payables", "Liabilities", 2365000],
    ["Caution deposits", "Liabilities", 4820000],
    ["Capital and general fund", "Funds", 210441400],
  ],
);

/* ---------- Modules ---------- */
export interface Submenu {
  name: string;
  slug: string;
  desc: string;
  data: Dataset;
  action: string;
}
export interface PortalModule {
  id: Exclude<ModuleId, "dashboard">;
  name: string;
  summary: string;
  connects: string[];
  submenus: Submenu[];
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const sub = (name: string, desc: string, data: Dataset, action = "Add record"): Submenu => ({
  name,
  slug: slugify(name),
  desc,
  data,
  action,
});
const rep = (name: string, desc: string, data: Dataset) => sub(name, desc, data, "Export report");

export const MODULES: PortalModule[] = [
  {
    id: "fees",
    name: "Fee Management",
    summary: "Student fee details, fee demands, collections, receipts and defaulter reports.",
    connects: ["Admission", "Academics", "Scholarships", "Hostel", "Transport", "Library"],
    submenus: [
      sub("Fee Structure", "Defines fees for each course, class or semester", feeStructure, "New fee structure"),
      sub("Fee Assignment", "Assigns the correct fee structure to students", feeAssignment, "Assign fees"),
      sub("Fee Demand", "Generates the amount students need to pay", students, "Generate demand"),
      sub("Fee Collection", "Records student fee payments", only(students, "Status", ["Partial", "Overdue", "Pending"]), "Record payment"),
      sub("Fee Receipts", "Generates payment receipts", receipts, "Generate receipt"),
      sub("Pending Fees", "Displays unpaid fees", only(students, "Status", ["Partial", "Overdue", "Pending"]), "Send reminder"),
      sub("Defaulter Follow-up", "Tracks students who have not paid", defaulters, "Log follow-up"),
      sub("Fee Refund", "Manages eligible refunds", refunds, "New refund request"),
      rep("Fee Reports", "Shows fee collection and outstanding details", feeReport),
    ],
  },
  {
    id: "accounts",
    name: "Accounts Management",
    summary: "Income, expenses, ledgers, journal entries and bank reconciliation.",
    connects: ["HR & Payroll", "Procurement", "Hostel", "Transport", "Management"],
    submenus: [
      sub("Chart of Accounts", "Creates categories for income, expenses, assets and liabilities", chart, "New account"),
      sub("Income Management", "Records money received by the college", income, "Record income"),
      sub("Expense Management", "Records money spent by the college", expenses, "Record expense"),
      sub("General Ledger", "Maintains all financial account transactions", ledger, "Export ledger"),
      sub("Journal Entries", "Records accounting adjustments", journal, "New journal entry"),
      sub("Cash Book", "Tracks cash received and paid", cash, "Add cash entry"),
      sub("Bank Book", "Tracks bank transactions", bank, "Add bank entry"),
      sub("Bank Reconciliation", "Compares bank statements with college records", recon, "Import statement"),
      sub("Accounts Payable", "Tracks money the college owes", payable, "Add payable"),
      sub("Accounts Receivable", "Tracks money the college must receive", receivable, "Add receivable"),
    ],
  },
  {
    id: "budget",
    name: "Budget Management",
    summary: "Department budgets, budget requests, approvals and expenditure tracking.",
    connects: ["Management", "HR & Payroll", "Procurement", "Academics", "Transport", "Library"],
    submenus: [
      sub("Annual Budget", "Creates the college's yearly budget", annualBudget, "Edit annual budget"),
      sub("Department Budget", "Allocates budgets to departments", budget, "Allocate budget"),
      sub("Budget Requests", "Departments request money", budgetReq, "New budget request"),
      sub("Budget Approval", "Authorized officers approve requests", only(budgetReq, "Status", ["Awaiting approval"]), "Review requests"),
      sub("Budget Allocation", "Assigns approved amounts", only(budgetReq, "Status", ["Approved"]), "Assign amount"),
      sub("Expenditure Tracking", "Tracks actual spending", expenditure, "Export spending"),
      sub("Budget Utilization", "Compares approved budget with spending", budget, "Export utilisation"),
      sub("Budget Revision", "Updates budgets with approval", budgetRevision, "Propose revision"),
      rep("Budget Reports", "Shows remaining and utilized budgets", budget),
    ],
  },
  {
    id: "scholarship",
    name: "Scholarship & Concession",
    summary: "Scholarship applications, eligibility verification, fee concessions / waivers and approval tracking.",
    connects: ["Admission", "Academics", "Scholarships", "Management"],
    submenus: [
      sub("Scholarship Schemes", "Maintains available scholarship programmes", schemes, "New scheme"),
      sub("Scholarship Applications", "Receives student applications", schApps, "New application"),
      sub("Eligibility Verification", "Checks whether students qualify", schApps, "Verify eligibility"),
      sub("Document Verification", "Checks income, caste or other required certificates, as applicable", documents, "Verify document"),
      sub("Scholarship Approval", "Records approval or rejection", only(schApps, "Status", ["Awaiting approval", "Approved", "Rejected"]), "Record decision"),
      sub("Fee Concession", "Manages partial reduction in fees", only(concessions, "Type", ["Fee concession"]), "New concession"),
      sub("Fee Waiver", "Manages full or specified fee exemption", only(concessions, "Type", ["Fee waiver"]), "New waiver"),
      sub("Disbursement Tracking", "Tracks scholarship money received or paid", disburse, "Record disbursement"),
      sub("Approval History", "Maintains the approval records", approvalLog, "Export history"),
      rep("Scholarship Reports", "Shows applications, approvals and pending cases", schApps),
    ],
  },
  {
    id: "vendor",
    name: "Vendor Payments",
    summary: "Vendor records, purchase invoices, payment processing and payment status.",
    connects: ["Procurement", "Academics", "Hostel", "Transport", "Management"],
    submenus: [
      sub("Vendor Registration", "Adds supplier details", only(vendors, "Status", ["Under review"]), "Register vendor"),
      sub("Vendor Master", "Maintains supplier information", vendors, "Edit vendor"),
      sub("Purchase Requests", "Records department purchase requests", pr, "New purchase request"),
      sub("Purchase Orders", "Creates approved purchase orders", po, "Create purchase order"),
      sub("Goods / Service Receipt", "Confirms that goods or services were received", grn, "Confirm receipt"),
      sub("Vendor Invoices", "Records supplier bills", invoices, "Record invoice"),
      sub("Invoice Verification", "Checks invoice details", invoices, "Verify invoice"),
      sub("Payment Approval", "Sends payment for authorization", only(payments, "Status", ["Awaiting approval", "Approved"]), "Review payments"),
      sub("Payment Processing", "Records the actual payment", only(payments, "Status", ["Approved", "Paid"]), "Record payment"),
      sub("Payment Status", "Tracks pending, approved and paid invoices", payments, "Export status"),
      sub("Vendor Ledger", "Shows transactions with each supplier", vendorLedger, "Export ledger"),
    ],
  },
  {
    id: "audit",
    name: "Audit & Compliance",
    summary: "Transaction verification, audit observations and compliance documents.",
    connects: ["Management", "HR & Payroll", "Procurement"],
    submenus: [
      sub("Audit Dashboard", "Shows audit status and observations", auditStatus, "Plan audit"),
      sub("Transaction Verification", "Checks financial transactions", typed("Transaction"), "Verify transaction"),
      sub("Receipt Verification", "Checks fee receipts", typed("Receipt"), "Verify receipt"),
      sub("Invoice Verification", "Checks supplier invoices", typed("Invoice"), "Verify invoice"),
      sub("Expense Verification", "Checks expense claims and bills", typed("Expense"), "Verify expense"),
      sub("Approval Verification", "Checks whether proper approvals exist", typed("Approval"), "Verify approval"),
      sub("Audit Observations", "Records errors or issues found", observations, "New observation"),
      sub("Corrective Actions", "Tracks how issues are resolved", corrective, "Update action"),
      sub("Compliance Documents", "Stores required financial documents", compliance, "Upload document"),
      rep("Audit Reports", "Generates internal and external audit reports", auditReports),
    ],
  },
  {
    id: "reports",
    name: "Financial Reports",
    summary: "Daily, monthly and annual income, expenditure, outstanding and budget reports.",
    connects: ["Management", "Academics", "HR & Payroll", "Procurement"],
    submenus: [
      rep("Daily Collection Report", "Shows fees collected each day", daily),
      rep("Monthly Collection Report", "Shows monthly fee collections", monthly),
      rep("Annual Collection Report", "Shows yearly fee collections", annual),
      rep("Pending Fee Report", "Shows outstanding student fees", only(students, "Status", ["Partial", "Overdue", "Pending"])),
      rep("Defaulter Report", "Lists students requiring fee follow-up", defaulters),
      rep("Income Report", "Shows all college income", lakh(REVENUE_SOURCES, 561)),
      rep("Expenditure Report", "Shows college expenses", lakh(EXPENSE_HEADS, 394)),
      rep("Budget Utilization Report", "Compares budget and spending", budget),
      rep("Vendor Payment Report", "Shows supplier payments", payments),
      rep("Scholarship Report", "Shows scholarships and concessions", disburse),
      rep("Cash Flow Report", "Shows cash inflows and outflows", cashflow),
      rep("Profit / Surplus and Deficit Report", "Shows whether income exceeds expenditure", surplus),
      rep("Balance Sheet", "Shows financial position, assets and liabilities", balance),
      rep("Audit Report", "Shows audit observations and status", observations),
    ],
  },
];

export const RECENT_TRANSACTIONS = ledger;

/* ---------- Department connections ---------- */
export interface Connection {
  dept: string;
  sends: string[];
  receives: string[];
  roles: RoleId[];
}
export const CONNECTIONS: Connection[] = [
  {
    dept: "Admission",
    sends: ["Admitted student records", "Course, category and quota details"],
    receives: ["Fee assignment for new students", "Payment status to confirm admission"],
    roles: ["admission_officer", "fee_officer", "scholarship_officer"],
  },
  {
    dept: "HR & Payroll",
    sends: ["Monthly payroll and salary changes", "Department budget requests"],
    receives: ["Payroll authorisation", "Salary payment status"],
    roles: ["hr_officer", "finance_officer", "accountant", "auditor"],
  },
  {
    dept: "Procurement",
    sends: ["Purchase requests and orders", "Goods / service receipts", "Vendor details"],
    receives: ["Budget availability", "Invoice verification and payment status"],
    roles: ["procurement_officer", "accountant", "finance_officer"],
  },
  {
    dept: "Academics",
    sends: ["Course and semester enrolment", "Department budget requests"],
    receives: ["Fee clearance for exams", "Department budget and spending"],
    roles: ["fee_officer", "finance_officer"],
  },
  {
    dept: "Scholarships",
    sends: ["Scholarship applications", "Income, community and other certificates"],
    receives: ["Approval or rejection", "Concession-adjusted fee demand"],
    roles: ["scholarship_officer", "fee_officer", "finance_officer"],
  },
  {
    dept: "Transport",
    sends: ["Route allotments and transport fees", "Fuel and maintenance bills"],
    receives: ["Fee collection status", "Budget and payment status"],
    roles: ["fee_officer", "accountant"],
  },
  {
    dept: "Hostel",
    sends: ["Room allotments", "Hostel and mess charges"],
    receives: ["Payment status", "Dues list for follow-up"],
    roles: ["fee_officer", "accountant"],
  },
  {
    dept: "Library",
    sends: ["Fines and lost-book charges", "Subscription purchase requests"],
    receives: ["No-dues clearance", "Budget position"],
    roles: ["fee_officer", "accountant"],
  },
  {
    dept: "Management",
    sends: ["Financial policy and approval limits", "Approvals on budgets and scholarships"],
    receives: ["Consolidated financial reports", "Audit reports and observations"],
    roles: ["principal", "finance_officer", "auditor"],
  },
];

/* ---------- Approvals ---------- */
export interface ApprovalItem {
  ref: string;
  type: string;
  title: string;
  amount: number;
  raisedBy: RoleId;
  raisedOn: string;
  approvers: RoleId[];
  status: "Awaiting approval" | "Approved" | "Rejected";
}
export const APPROVALS: ApprovalItem[] = [
  { ref: "PAY-2041", type: "Vendor payment", title: "Sri Lakshmi Lab Supplies — chemistry lab consumables", amount: 184500, raisedBy: "accountant", raisedOn: "16 Dec 2026", approvers: ["finance_officer"], status: "Awaiting approval" },
  { ref: "BRQ-118", type: "Budget request", title: "Faculty development programme", amount: 250000, raisedBy: "hr_officer", raisedOn: "15 Dec 2026", approvers: ["finance_officer", "principal"], status: "Awaiting approval" },
  { ref: "BRQ-117", type: "Budget request", title: "Smart classroom projectors (6)", amount: 540000, raisedBy: "procurement_officer", raisedOn: "11 Dec 2026", approvers: ["finance_officer", "principal"], status: "Awaiting approval" },
  { ref: "SCH-0932", type: "Scholarship", title: "Post-matric Scholarship — Divya Lakshmi", amount: 24000, raisedBy: "scholarship_officer", raisedOn: "13 Dec 2026", approvers: ["finance_officer", "principal"], status: "Awaiting approval" },
  { ref: "REF-077", type: "Fee refund", title: "Sanjay Pillai — admission withdrawn", amount: 18000, raisedBy: "fee_officer", raisedOn: "14 Dec 2026", approvers: ["finance_officer"], status: "Awaiting approval" },
  { ref: "FST-2027", type: "Fee structure", title: "B.A English — Sem 5 fee revision", amount: 23500, raisedBy: "finance_officer", raisedOn: "12 Dec 2026", approvers: ["finance_officer", "principal"], status: "Awaiting approval" },
];

export interface HistoryEntry {
  id: string;
  ref: string;
  title: string;
  user: string;
  role: string;
  decision: string;
  at: string;
}
export const HISTORY: HistoryEntry[] = [
  { id: "h1", ref: "PAY-2040", title: "Vendor payment — Coastal Bus Services", user: "Meenakshi Sundaram", role: "Finance Officer / Comptroller", decision: "Approved", at: "15 Dec 2026, 3:20 pm" },
  { id: "h2", ref: "BRQ-114", title: "Budget request — Additional bus, Route 9", user: "Dr. R. Venkataraman", role: "Principal / Management", decision: "Rejected", at: "24 Nov 2026, 10:12 am" },
  { id: "h3", ref: "SCH-0930", title: "Merit Scholarship — Sneha Reddy", user: "Meenakshi Sundaram", role: "Finance Officer / Comptroller", decision: "Approved", at: "09 Dec 2026, 11:42 am" },
  { id: "h4", ref: "PAYROLL-DEC", title: "December payroll submitted to Finance", user: "Anitha Krishnan", role: "HR & Payroll Officer", decision: "Completed", at: "16 Dec 2026, 9:35 am" },
];

/* ---------- Monthly payroll workflow ---------- */
export const PAYROLL_STEPS: { owner: string; role: RoleId; action: string }[] = [
  { owner: "HR Department", role: "hr_officer", action: "Prepares monthly salary details using employee records, attendance and approved salary changes." },
  { owner: "HR Department", role: "hr_officer", action: "Submits payroll information to Finance through the portal." },
  { owner: "Finance Officer", role: "finance_officer", action: "Checks budget availability and authorises payroll according to institutional policy." },
  { owner: "Accountant", role: "accountant", action: "Verifies salary records and processes the authorised payment." },
  { owner: "Bank / payment process", role: "accountant", action: "Payment result or status is received and recorded." },
  { owner: "HR Department", role: "hr_officer", action: "Receives salary payment status and updates the relevant employee-facing information." },
  { owner: "Audit Officer", role: "auditor", action: "Can later verify payroll records, approvals and payment evidence." },
];
export const PAYROLL = { month: "December 2026", employees: 186, gross: 4120000, deductions: 255500, net: 3864500 };

/* ---------- Software rules ---------- */
export const RULES: { rule: string; inPortal: string }[] = [
  { rule: "Provide each employee with a separate login account.", inPortal: "Every person signs in to their own account and sees their own name on each action." },
  { rule: "Apply role-based access permissions so users can access only authorised records and actions.", inPortal: "The menu shows only the modules a role is authorised for; the rest stay hidden." },
  { rule: "Do not allow the Fee Collection Officer to modify approved fee structures without the required authority.", inPortal: "Fee Structure opens as view-only for the Fee Collection Officer." },
  { rule: "Do not allow Accountants to approve their own payment requests.", inPortal: "A request can never be approved by the person who raised it." },
  { rule: "Maintain approval history with the user, date, time and decision.", inPortal: "Every decision is added to the approval history below." },
  { rule: "Use database transactions and validation to prevent duplicate or incomplete financial entries.", inPortal: "Applies once records are saved for real; this version uses sample records." },
  { rule: "Synchronise payment status between connected departments.", inPortal: "HR, Procurement and Admission see the payment status Finance records." },
  { rule: "Maintain an audit trail for financial changes and sensitive actions.", inPortal: "Approvals and payroll steps are logged and visible to the Audit & Compliance Officer." },
];
