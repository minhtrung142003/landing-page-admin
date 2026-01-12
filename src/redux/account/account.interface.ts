export interface GlobalAccountState {
  isLogin: boolean;
  user: any;
  accessToken: string;
  refreshToken: string;
  fcmToken: string;
  notificationCount: number;
  sidebarCountObj: Record<string, number>;
}
