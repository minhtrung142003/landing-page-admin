import { BaseEntity } from '../../common/interfaces/base-item.interface';
import { UserType, UserStatus, Gender } from './user.enum';
import { IssueCompanyInvoiceDto } from './user.interface';

export interface User extends BaseEntity {
  code: string;
  name: string;
  email: string;
  phone: string;
  birthday: Date;
  url: string;
  company: string;
  department: string;
  address: string;
  gender: Gender;
  type: UserType;
  status: UserStatus;
  password: string;
  contactName: string;
  phoneOwner: string;
  companyOwner: string;
  province: string;
  ip: string;
  issueCompanyInvoice: IssueCompanyInvoiceDto;
}
