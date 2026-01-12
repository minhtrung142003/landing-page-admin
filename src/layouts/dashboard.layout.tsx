import { Stack } from "@mui/material";
import React, { ReactNode } from "react";
import { STYLE } from "../common/constant";
import { SidebarPart } from "../pages/dashboard/parts/sidebar/sidebar.part";

export interface DashboardLayoutProps {
  children?: ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
}) => {
  return (
    <Stack
      sx={{
        backgroundColor: "background.default",
        minHeight: "100vh",
        width: "100%",
        overflowY: "auto",
      }}
    >
      <Stack sx={{ padding: STYLE.PADDING_GAP_LAYOUT }}>
        <SidebarPart />
        {children}
      </Stack>
    </Stack>
  );
};
