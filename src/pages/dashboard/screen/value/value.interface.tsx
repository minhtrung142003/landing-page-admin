import { GetListValueDto } from "../../../../apis/value/value.interface";
import { ValueScreenViews } from "./value.enum";

export interface ValueGlobalState {
  view: ValueScreenViews;
  params: GetListValueDto;
  valueId: string;
}
