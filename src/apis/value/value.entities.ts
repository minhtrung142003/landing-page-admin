import { ValueStatus } from "./value.enum";
import { BaseEntity } from "../../common/interfaces/base-item.interface";

export interface Value extends BaseEntity {
  value: string;
  code: string;
  status: ValueStatus;
  image: string;
}
