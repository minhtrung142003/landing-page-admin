import { User } from "../../apis/user/user.entities";

export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdById?: string;
  createdBy?: Partial<User>;
  updatedById?: string;
  updatedBy?: Partial<User>;
}
