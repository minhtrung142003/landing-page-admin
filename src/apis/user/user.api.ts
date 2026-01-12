import { axiosRequest } from "../../common/config";
import { ResList } from "../../common/interfaces/res-list.interface";
import { User } from "./user.entities";
import {
  CreateUserDto,
  UpdateUserDto,
  UpdateAccountDto,
  GetListUserDto,
} from "./user.interface";

export const createUser = async (body: CreateUserDto): Promise<User> =>
  await axiosRequest.post(`user`, body);

export const updateUser = async (
  id: string,
  body: UpdateUserDto
): Promise<User> => await axiosRequest.put(`user/${id}`, body);

export const updateAccount = async (body: UpdateAccountDto): Promise<User> =>
  await axiosRequest.patch(`user`, body);

export const deleteUser = async (id: string) =>
  await axiosRequest.delete(`user/${id}`);

export const getListUser = async (
  params: GetListUserDto
): Promise<ResList<User>> => await axiosRequest.get(`user`, { params });

export const getUser = async (idOrCode: string): Promise<User> =>
  await axiosRequest.get(`user/${idOrCode}`);
