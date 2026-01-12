import { createAsyncThunk } from "@reduxjs/toolkit";

export const changeNotificationCount = createAsyncThunk(
  "CHANGE_NOTIFICATION_COUNT",
  (notificationCount: number) => {
    return notificationCount;
  }
);

export const changeSidebarCount = createAsyncThunk(
  "CHANGE_SIDEBAR_COUNT",
  (params: { sidebarPath: string; count: number }) => {
    return params;
  }
);
