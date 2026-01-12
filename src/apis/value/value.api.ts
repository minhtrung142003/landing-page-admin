import { axiosRequest } from "../../common/config";
import { ResList } from "../../common/interfaces/res-list.interface";
import { Value } from "./value.entities";
import {
  CreateValueDto,
  UpdateValueDto,
  GetListValueDto,
} from "./value.interface";

export const createValue = async (body: CreateValueDto): Promise<Value> =>
  await axiosRequest.post(`value`, body);

export const updateValue = async (
  id: string,
  body: UpdateValueDto
): Promise<Value> => await axiosRequest.patch(`value/${id}`, body);

export const deleteValue = async (id: string) =>
  await axiosRequest.delete(`value/${id}`);

export const getListValue = async (
  params: GetListValueDto
): Promise<ResList<Value>> => await axiosRequest.get(`value`, { params });

export const getValue = async (idOrCode: string): Promise<Value> =>
  await axiosRequest.get(`value/${idOrCode}`);
