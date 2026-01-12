import {
  Badge,
  List,
  ListItem,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { STYLE } from "../../common/constant";
import { SnackbarType, useSnackbar } from "../../hooks/use-snackbar.hook";
import { IconElement } from "../elements/icon/icon.element";
import { TooltipOnClickElement } from "../elements/tooltip/tooltip-on-click.element";
import { EmptyComponent } from "../empty/empty.component";
import { StackRow } from "../styles/stack.style";
import { useAppDispatch } from "../../redux/store.redux";
import { useSelector } from "react-redux";
import { GlobalReduxState } from "../../redux/store.interface";
import { ACTION_ACCOUNT } from "../../redux";
import { LoadingComponent } from "../loading/loading.component";
import { getErrorMessage } from "../../common/utils/string.utils";
import { DASHBOARD_SCREEN, PAGE } from "../../router/route.constant";
import { ImageContentCaptionComponent } from "../elements/image/image-content-caption.component";
import { getLimitLineCss } from "../../common/utils/other.utils";

export interface BellComponentProps {}

export const BellComponent: React.FC<BellComponentProps> = ({}) => {
  const { notificationCount } = useSelector(
    (state: GlobalReduxState) => state.account
  );

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { palette } = useTheme();
  const { showSnackbar } = useSnackbar();

  const [open, setOpen] = useState(false);

  const [list, setList] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(false);

  // const handleGetListNotification = async () => {
  //   setLoading(true);
  //   try {
  //     const res = await notificationApi.getListNotification({
  //       status: NotificationStatus.NOT_VIEWED,
  //       page: 0,
  //       take: 0,
  //     });

  //     setList(res.list);
  //     dispatch(ACTION_ACCOUNT.changeNotificationCount(res.total));
  //   } catch (error) {
  //     showSnackbar({
  //       message: getErrorMessage(error),
  //       type: SnackbarType.ERROR,
  //     });
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   (async () => await handleGetListNotification())();
  // }, []);

  // const clickNotification = async (notification: Notification) => {
  //   setOpen(false);
  //   try {
  //     navigate(
  //       (notification.path || NOTIFICATION_REDIRECT_BY_TYPE[notification.type])!
  //     );

  //     await notificationApi.updateNotification({
  //       updateNotificationAction: UpdateNotificationAction.VIEW_ONE,
  //       id: notification.id,
  //     });

  //     dispatch(ACTION_ACCOUNT.changeNotificationCount(notificationCount - 1));
  //   } catch (error) {
  //     showSnackbar({
  //       message: getErrorMessage(error),
  //       type: SnackbarType.ERROR,
  //     });
  //   }
  // };

  return (
    <TooltipOnClickElement
      open={open}
      onClickAway={() => setOpen(false)}
      placement="bottom-end"
      content={
        <List
          sx={{
            display: "flex",
            flexDirection: "column",
            padding: 0,
            maxHeight: 500,
            overflowY: "auto",
            flex: 1,
            width: "300px",
          }}
        >
          <ListItem
            sx={{
              padding: STYLE.PADDING_GAP_ITEM,
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              position: "sticky",
              top: 0,
              backgroundColor: palette.background.paper,
              zIndex: 1,
            }}
          >
            <Typography variant="subtitle1">Thông báo</Typography>

            <StackRow>
              <IconElement
                sx={{ cursor: "pointer" }}
                icon="mark_email_read"
                // onClick={async () => {
                //   try {
                //     await notificationApi.updateNotification({
                //       updateNotificationAction:
                //         UpdateNotificationAction.VIEW_ALL,
                //     });
                //     dispatch(ACTION_ACCOUNT.changeNotificationCount(0));
                //   } catch (error) {
                //     showSnackbar({
                //       message: getErrorMessage(error),
                //       type: SnackbarType.ERROR,
                //     });
                //   }
                // }}
              />

              <IconElement
                icon="settings"
                onClick={() => {
                  setOpen(false);
                  navigate(
                    PAGE.DASHBOARD.path + DASHBOARD_SCREEN.NOTIFICATION.path
                  );
                }}
              />
            </StackRow>
          </ListItem>

          {loading ? (
            <LoadingComponent />
          ) : list.length === 0 ? (
            <EmptyComponent />
          ) : (
            list.map((notification) => (
              <ListItem
                // onClick={() => clickNotification(notification)}
                // key={notification.id}
                // id={notification.id}
                sx={{
                  borderRadius: STYLE.BORDER_RADIUS_ELEMENT,
                  padding: STYLE.PADDING_GAP_ITEM,
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  cursor: "pointer",
                  transition: STYLE.TRANSITION_TIME,
                  "&:hover": {
                    backgroundColor: palette.action.hover,
                    color: palette.primary.main,
                  },
                }}
              >
                <Stack gap={1}>
                  <ImageContentCaptionComponent
                    url={""}
                    content={notification.title}
                    // caption={notification.createdAt}
                    captionIsTime
                  />

                  <Typography variant="caption" sx={{ ...getLimitLineCss(2) }}>
                    {/* {notification.content} */}
                  </Typography>
                </Stack>
              </ListItem>
            ))
          )}
        </List>
      }
    >
      <Badge
        // onClick={async () => {
        //   setOpen(!open);
        //   await handleGetListNotification();
        // }}
        badgeContent={notificationCount}
        color="error"
        sx={{ cursor: "pointer" }}
      >
        <IconElement
          icon="notifications"
          onClick={() => setOpen(!open)}
          size="large"
        />
      </Badge>
    </TooltipOnClickElement>
  );
};
