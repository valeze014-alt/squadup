/**
 * Centralized route names
 * Keeps navigation stable + typo-safe
 */

export const ROUTES = {
  ROOT: {
    AUTH: "Auth",
    USER_APP: "UserApp",
    PROMOTER_APP: "PromoterApp",
    PLAN_DETAILS: "PlanDetails",
  },

  TABS: {
    DISCOVER: "Discover",
    SEARCH: "Search",
    CREATE: "Create",
    INBOX: "Inbox",
    PROFILE: "Profile",
  },

  CREATE_FLOW: {
    STEP_1: "CreatePlanStep1",
    STEP_2: "CreatePlanStep2",
    PAYMENTS: "CreatePlanPayments",
    REVIEW: "CreatePlanReview",
  },
} as const;

/**
 * Helpful union types (optional but recommended)
 */

export type RootRoute =
  | typeof ROUTES.ROOT[keyof typeof ROUTES.ROOT];

export type TabRoute =
  | typeof ROUTES.TABS[keyof typeof ROUTES.TABS];

export type CreateFlowRoute =
  | typeof ROUTES.CREATE_FLOW[keyof typeof ROUTES.CREATE_FLOW];
