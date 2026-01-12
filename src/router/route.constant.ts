import { RouteConstant } from "../common/interfaces/route.interface";
import { RouteType } from "./route.enum";

export const PAGE: Record<string, RouteConstant> = {
  // Public
  AUTH: {
    path: "/auth",
    type: RouteType.PUBLIC,
  },
  ERROR: {
    path: "/error",
    type: RouteType.PUBLIC,
  },
  NOT_FOUND: {
    path: "/*",
    type: RouteType.PUBLIC,
  },
  TEST_COMPONENT: {
    path: "/test-component",
    type: RouteType.PUBLIC,
  },

  // Private
  DASHBOARD: {
    path: "/",
    type: RouteType.PUBLIC,
    // allowUserTypes: [UserType.ADMIN, UserType.SELLER],
  },
};

export const DASHBOARD_SCREEN = {
  ORDER: {
    path: "order",
    type: RouteType.PROTECTED,
    // allowUserTypes: [UserType.ADMIN, UserType.SELLER],
  },
  PRODUCT: {
    path: "product",
    type: RouteType.PROTECTED,
    // allowUserTypes: [UserType.ADMIN, UserType.SELLER],
  },
  VALUE: {
    path: "value",
    type: RouteType.PROTECTED,
    // allowUserTypes: [UserType.ADMIN, UserType.SELLER],
  },
  ACCOUNT: {
    path: "account",
    type: RouteType.PROTECTED,
    // allowUserTypes: [UserType.ADMIN, UserType.SELLER],
  },
  USER: {
    path: "user",
    type: RouteType.PROTECTED,
    // allowUserTypes: [UserType.ADMIN],
  },
  NOTIFICATION: {
    path: "notification",
    type: RouteType.PROTECTED,
    // allowUserTypes: [UserType.ADMIN, UserType.SELLER],
  },
};
