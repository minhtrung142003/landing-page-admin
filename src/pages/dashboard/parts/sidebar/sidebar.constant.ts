import { UserType } from "../../../../apis/user/user.enum";
import { DASHBOARD_SCREEN } from "../../../../router/route.constant";

export interface Sidebar {
  path?: string;
  icon: string;
  name: string;
  allowUserTypes?: UserType[];
  children?: Sidebar[];
}

export const SIDEBAR: Sidebar[] = [
  {
    path: DASHBOARD_SCREEN.ORDER.path,
    icon: "bar_chart",
    name: "Phân tích thống kê",
  },
  {
    path: DASHBOARD_SCREEN.PRODUCT.path,
    icon: "bar_chart",
    name: "Sản phẩm",
  },
  {
    path: DASHBOARD_SCREEN.VALUE.path,
    icon: "color_lens",
    name: "Giá trị",
  },
];
