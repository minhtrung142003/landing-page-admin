import { OrderType } from "../enums/order-type.enum";

export interface PageOptionsDto<T> {
  orderType?: OrderType;
  orderBy?: keyof T;
  page: number;
  take: number;
  search?: string;
  isRelations?: boolean;
}
