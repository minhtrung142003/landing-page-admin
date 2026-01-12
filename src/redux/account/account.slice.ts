import { createSlice } from "@reduxjs/toolkit";
import { ACTION_ACCOUNT } from "..";
import { GlobalAccountState } from "./account.interface";

export const initialStateAccount: GlobalAccountState = {
  isLogin: false,
  user: null,
  accessToken: "",
  refreshToken: "",
  fcmToken: "",
  notificationCount: 0,
  sidebarCountObj: {},
};

export const slice = createSlice({
  // Name Slice
  name: "account",
  initialState: initialStateAccount,
  reducers: {},

  extraReducers: (builder) => {
    // Change notification Count
    builder.addCase(
      ACTION_ACCOUNT.changeNotificationCount.fulfilled,
      (state, action) => {
        state.notificationCount = action.payload;
      }
    );

    // Change sidebar count
    builder.addCase(
      ACTION_ACCOUNT.changeSidebarCount.fulfilled,
      (state, action) => {
        state.sidebarCountObj = {
          ...state.sidebarCountObj,
          [action.payload.sidebarPath]:
            (state.sidebarCountObj[action.payload.sidebarPath] || 0) +
            action.payload.count,
        };
      }
    );
  },
});

export const reducerAccount = slice.reducer;
