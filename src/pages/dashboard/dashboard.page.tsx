import React, { ReactNode } from "react";
import { Outlet } from "react-router-dom";

export interface DashboardPageProps {
  children?: ReactNode;
}

export const DashboardPage: React.FC<DashboardPageProps> = (
  {
    // children
  }
) => {
  return <Outlet />;
};
