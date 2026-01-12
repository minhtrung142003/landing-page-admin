import { Route } from "../common/interfaces/route.interface";
import { AuthLayout } from "../layouts/auth.layout";
import { DashboardLayout } from "../layouts/dashboard.layout";
import { DefaultLayout } from "../layouts/default.layout";
import { AuthPage } from "../pages/auth/auth.page";
import { DashboardPage } from "../pages/dashboard/dashboard.page";
import { OrderScreen } from "../pages/dashboard/screen/order/order.screen";
import { ValueScreen } from "../pages/dashboard/screen/value/value.screen";
import { ErrorPage } from "../pages/error/error.page";
import { NotFoundPage } from "../pages/not-found/not-found.page";
import { PAGE, DASHBOARD_SCREEN } from "./route.constant";

export const routes: Route[] = [
  { ...PAGE.AUTH, element: AuthPage, layout: AuthLayout },
  { ...PAGE.NOT_FOUND, element: NotFoundPage, layout: DefaultLayout },
  { ...PAGE.ERROR, element: ErrorPage, layout: DefaultLayout },
  // PROTECTED
  {
    ...PAGE.DASHBOARD,
    element: DashboardPage,
    layout: DashboardLayout,
    children: [
      {
        ...DASHBOARD_SCREEN.ORDER,
        element: OrderScreen,
      },
      {
        ...DASHBOARD_SCREEN.PRODUCT,
        element: OrderScreen,
      },
      {
        ...DASHBOARD_SCREEN.VALUE,
        element: ValueScreen,
      },
    ],
  },
];
