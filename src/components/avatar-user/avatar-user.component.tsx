import { Stack, Typography } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { LogoutType } from "../../apis/auth/auth.enum";
import { ACTION_ACCOUNT } from "../../redux";
import { useAppDispatch } from "../../redux/store.redux";
import { ListIconContentElement } from "../elements/list/list-icon-content.element";
import { TooltipOnHoverElement } from "../elements/tooltip/tooltip-on-hover.element";
import { GlobalReduxState } from "../../redux/store.interface";
import { StackRowAlignStartJustBetween } from "../styles/stack.style";
import { IconElement } from "../elements/icon/icon.element";
import { DASHBOARD_SCREEN, PAGE } from "../../router/route.constant";
import { ImageElement } from "../elements/image/image.element";
import { ImageSizeType } from "../elements/image/image.enum";

export interface AvatarUserComponentProps {}

export const AvatarUserComponent: React.FC<AvatarUserComponentProps> = ({}) => {
  const account = useSelector((state: GlobalReduxState) => state.account);

  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const menu = [
    {
      content: "Đăng xuất khỏi thiết bị",
      icon: "logout",
      onClick: () => {},
      // onClick: async () => {
      //   try {
      //     await Promise.all([
      //       dispatch(
      //         ACTION_ACCOUNT.logout({
      //           type: LogoutType.THIS_DEVICE,
      //           refreshToken: account.refreshToken,
      //         })
      //       ).unwrap(),
      //       dispatch(
      //         ACTION_ACCOUNT.unsubscribeTopic({ fcmToken: account.fcmToken })
      //       ).unwrap(),
      //     ]);

      //     navigate(PAGE.DASHBOARD.path);
      //     // eslint-disable-next-line @typescript-eslint/no-unused-vars
      //   } catch (error) {
      //     //
      //   }
      // },
    },
    {
      content: "Đăng xuất khỏi tất cả thiết bị",
      icon: "exit_to_app",
      onClick: () => {},
      // onClick: async () => {
      //   if ("serviceWorker" in navigator) {
      //     navigator.serviceWorker
      //       .getRegistrations()
      //       .then((registrations) => {
      //         registrations.forEach((registration) => {
      //           registration.unregister();
      //         });
      //         console.log("All Service Workers unregistered.");
      //       })
      //       .catch((error) => {
      //         console.error("Error unregistering Service Workers: ", error);
      //       });
      //   } else console.warn("Service Worker is not supported in this browser.");

      //   await Promise.all([
      //     dispatch(
      //       ACTION_ACCOUNT.logout({ type: LogoutType.ALL_DEVICES })
      //     ).unwrap(),
      //     dispatch(
      //       ACTION_ACCOUNT.unsubscribeTopic({ fcmToken: account.fcmToken })
      //     ).unwrap(),
      //   ]);

      //   navigate(PAGE.DASHBOARD.path);
      // },
    },
  ];

  return (
    <TooltipOnHoverElement
      placement="bottom-end"
      content={
        <ListIconContentElement
          list={menu}
          titleNode={
            <StackRowAlignStartJustBetween sx={{ width: "100%" }}>
              <Stack>
                <Typography variant="subtitle1" sx={{ lineHeight: 1 }}>
                  {account.user?.name || "Minh Trung"}
                </Typography>

                <Typography variant="caption">
                  {account.user?.type || "Admin"}
                </Typography>
              </Stack>

              <IconElement
                icon="settings"
                onClick={() =>
                  navigate(PAGE.DASHBOARD.path + DASHBOARD_SCREEN.ACCOUNT.path)
                }
              />
            </StackRowAlignStartJustBetween>
          }
        />
      }
    >
      <ImageElement
        url={account.user?.url || "/images/user-default.png"}
        isBorder
        isWrap
        sizeType={ImageSizeType.SQUARE}
      />
    </TooltipOnHoverElement>
  );
};
