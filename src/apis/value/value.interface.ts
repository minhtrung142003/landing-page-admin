import { PageOptionsDto } from "../../common/interfaces/page-options.interface";
import { Value } from "./value.entities";
import { ValueStatus } from "./value.enum";

export interface CreateValueDto {
  value: string;
  code: string;
  status: ValueStatus;
  image: string;
}

export interface GetListValueDto extends PageOptionsDto<Value> {}

export interface UpdateValueDto extends CreateValueDto {
  status: ValueStatus;
}
