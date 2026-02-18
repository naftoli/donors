/**
 * Mock data for the donor portal.
 * Replace with API calls when connecting to a backend.
 */

/** Current user profile */
export const mockUser = {
  name: "Yosef Cohen",
  hebrew: "יוסף הכהן",
  email: "yosef@example.com",
  phone: "(718) 555-0123",
  mobile: "(347) 555-0456",
  street: "770 Eastern Pkwy",
  city: "Brooklyn",
  state: "NY",
  zip: "11213",
  dob: "1985-03-15",
  since: "Sep 2019",
};

/**
 * Outstanding charges (items the user owes).
 * a = original amount, r = remaining/unpaid amount
 */
export const mockOutstandingCharges = [
  { id: 1, date: "Dec 1, 2025", description: "Annual Membership 2026", amount: 360, remaining: 360 },
  { id: 2, date: "Nov 15, 2025", description: "Shabbaton Weekend", amount: 150, remaining: 150 },
  { id: 3, date: "Oct 20, 2025", description: "Book Set — Chumash", amount: 85, remaining: 45 },
];

/**
 * Saved payment methods.
 * tp = type (visa/ach), l4 = last 4 digits, pf = preferred
 */
export const mockPaymentMethods = [
  { id: 1, type: "visa", lastFour: "4242", expiry: "08/27", name: "Yosef Cohen", isPreferred: true },
  { id: 2, type: "ach", lastFour: "9876", expiry: null, name: "Yosef Cohen", isPreferred: false },
];

/**
 * Transaction history.
 * tp = type (charge/payment), c = charge amount, p = payment amount, s = status, b = balance after
 */
export const mockTransactions = [
  { id: 1, date: "Feb 10, 2026", type: "payment", description: "Online Payment — Visa •4242", charge: 0, payment: 100, status: "Closed", balance: 555 },
  { id: 2, date: "Jan 15, 2026", type: "payment", description: "Online Payment — ACH •9876", charge: 0, payment: 200, status: "Closed", balance: 655 },
  { id: 3, date: "Dec 1, 2025", type: "charge", description: "Annual Membership 2026", charge: 360, payment: 0, status: "Open", balance: 855 },
  { id: 4, date: "Nov 15, 2025", type: "charge", description: "Shabbaton Weekend", charge: 150, payment: 0, status: "Open", balance: 495 },
  { id: 5, date: "Oct 20, 2025", type: "charge", description: "Book Set — Chumash", charge: 85, payment: 0, status: "Partial", balance: 345 },
  { id: 6, date: "Oct 25, 2025", type: "payment", description: "Partial — Visa •4242", charge: 0, payment: 40, status: "Closed", balance: 260 },
  { id: 7, date: "Sep 1, 2025", type: "charge", description: "Registration Fee", charge: 200, payment: 0, status: "Closed", balance: 200 },
  { id: 8, date: "Sep 5, 2025", type: "payment", description: "Full Payment — Visa •4242", charge: 0, payment: 200, status: "Closed", balance: 0 },
];

/**
 * Pledge commitments.
 * tot = total pledged, pd = paid so far, fq = frequency, nx = next installment date, st = status
 */
export const mockPledges = [
  { id: 1, description: "Building Fund 2026", total: 5000, paid: 2500, frequency: "Monthly", nextInstallment: "Mar 1, 2026", status: "active", startDate: "Jan 2026", endDate: "Dec 2026" },
  { id: 2, description: "Annual Campaign", total: 1800, paid: 1800, frequency: "Quarterly", nextInstallment: null, status: "completed", startDate: "Jan 2025", endDate: "Dec 2025" },
];
