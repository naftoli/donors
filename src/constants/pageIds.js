/**
 * Page/route identifiers for the donor portal.
 * Used for navigation and determining which view to render.
 */
export const PAGE_IDS = {
  LOGIN: "login",
  REGISTER: "register",
  FORGOT_PASSWORD: "forgot",
  RESET_SENT: "reset_sent",
  DASHBOARD: "dashboard",
  PROFILE: "profile",
  PAYMENT_METHODS: "methods",
  ADD_PAYMENT_METHOD: "add_method",
  TRANSACTIONS: "transactions",
  OUTSTANDING_BALANCE: "balance",
  MAKE_PAYMENT: "pay",
  PAYMENT_RESULT: "pay_result",
  PLEDGES: "pledges",
  NEW_PLEDGE: "new_pledge",
};

/** Pages that show the auth layout (centered card) instead of the main app layout */
export const AUTH_PAGES = [
  PAGE_IDS.LOGIN,
  PAGE_IDS.REGISTER,
  PAGE_IDS.FORGOT_PASSWORD,
  PAGE_IDS.RESET_SENT,
];
