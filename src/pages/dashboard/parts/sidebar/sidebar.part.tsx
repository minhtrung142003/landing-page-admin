import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { SIDEBAR } from "./sidebar.constant";
import { UserType } from "../../../../apis/user/user.enum";
import { Mode } from "../../../../common/enums/mode.enum";
import { AvatarUserComponent } from "../../../../components/avatar-user/avatar-user.component";
import { BellComponent } from "../../../../components/bell/bell.component";
import { IconElement } from "../../../../components/elements/icon/icon.element";
import { LogoComponent } from "../../../../components/logo/logo.component";
import {
  StackRowJustBetween,
  StackRowAlignCenter,
} from "../../../../components/styles/stack.style";
import {
  TabBadgeCountSubs,
  TabsBadgeCountSubsComponent,
} from "../../../../components/tabs/tabs-badge-count-subs.component";
import { ACTION_SYSTEM } from "../../../../redux";
import { GlobalReduxState } from "../../../../redux/store.interface";
import { useAppDispatch } from "../../../../redux/store.redux";
import { PAGE } from "../../../../router/route.constant";

export interface SidebarPartProps {}

export const SidebarPart: React.FC<SidebarPartProps> = ({}) => {
  //  mock data
  const mockUser = {
    type: UserType.ROOT,
  };

  // hook
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const system = useSelector((state: GlobalReduxState) => state.system);
  const { user, sidebarCountObj } = useSelector(
    (state: GlobalReduxState) => state.account
  );
  const [tabs, setTabs] = useState<TabBadgeCountSubs[]>(
    SIDEBAR.filter(
      (e) =>
        mockUser &&
        (mockUser.type === UserType.ROOT ||
          e.allowUserTypes?.includes(mockUser.type) ||
          e.children?.flatMap((i) => i.allowUserTypes).includes(mockUser.type))
    ).map((screen) => ({
      name: screen.name,
      icon: screen.icon,
      href: screen.path,
      onClick: () =>
        screen.path ? navigate(PAGE.DASHBOARD.path + screen.path) : undefined,
      id: screen.children
        ? screen.children.map((e) => e.path).join(",")
        : screen.path,
      badgeCount: 0,
      subs: screen.children
        ?.filter(
          (e) =>
            mockUser &&
            (mockUser.type === UserType.ROOT ||
              e.allowUserTypes?.includes(mockUser.type))
        )
        .map((e) => ({
          name: e.name,
          icon: e.icon,
          href: e.path,
          onClick: () => navigate(PAGE.DASHBOARD.path + e.path),
          id: e.path as string,
          badgeCount: 0,
        })),
    }))
  );

  useEffect(() => {
    setTabs((prev) => {
      prev.forEach((e) => {
        if (e.subs) {
          let parentBadgeCount = 0;

          e.subs.forEach((i) => {
            i.badgeCount = sidebarCountObj[i.id] || 0;
            parentBadgeCount += i.badgeCount;
          });
          e.badgeCount = parentBadgeCount;
        } else e.badgeCount = sidebarCountObj[e.id!] || 0;
      });

      return [...prev];
    });
  }, [sidebarCountObj]);

  // SOCKET SIDEBAR COUNT
  // const socketSystem = useMemo(() => socketConfig(SocketNamespace.SYSTEM), []);

  // useEffect(() => {
  //   socketSystem.connect();
  //   return () => {
  //     socketSystem.disconnect();
  //   };
  // }, [socketSystem]);

  // useEffect(() => {
  //   const handler = (payload: AddSidebarCountPayload) => {
  //     if (
  //       user &&
  //       (user.type === UserType.ADMIN || payload.createdById === user.id)
  //     )
  //       dispatch(
  //         ACTION_ACCOUNT.changeSidebarCount({
  //           sidebarPath: payload.sidebarPath,
  //           count: 1,
  //         })
  //       );
  //   };
  //   socketSystem.on(SocketSystemEvent.ADD_SIDEBAR_COUNT, handler);
  //   return () => {
  //     socketSystem.off(SocketSystemEvent.ADD_SIDEBAR_COUNT, handler);
  //   };
  // }, [dispatch, socketSystem, user]);

  const select = tabs.find((tab) => {
    const path = location.pathname.split("/").at(-1);

    if (tab.subs) return tab.subs.find((e) => path === e.id);
    return path === tab.id!;
  });

  return (
    <StackRowJustBetween>
      <LogoComponent url={"/logo/logo-sub-1.svg"} />
      <StackRowAlignCenter>
        <TabsBadgeCountSubsComponent tabs={tabs} idSelect={select?.id} />
        <IconElement
          icon={system.mode === Mode.DARK ? "brightness_6" : "brightness_5"}
          onClick={() => dispatch(ACTION_SYSTEM.changeMode(system.mode))}
          size="large"
        />
        <BellComponent />
        <AvatarUserComponent />

        {/* <SystemMonitorSidebarPart env={process.env.REACT_APP_SERVER_BUILD as Environment} onClickApp={() => {}} /> */}
      </StackRowAlignCenter>
    </StackRowJustBetween>
  );
};
