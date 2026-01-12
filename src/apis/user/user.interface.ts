import { PageOptionsDto } from '../../common/interfaces/page-options.interface';
import { User } from './user.entities';
import { UserType, UserStatus, Gender } from './user.enum';

export interface IssueCompanyInvoiceDto {
  name: string;
  email: string;
  taxCode: string;
  address: string;
}

export interface CreateUserDto {
  url?: string;
  code: string;
  name: string;
  email?: string;
  phone?: string;
  birthday?: Date;
  department?: string;
  company?: string;
  address?: string;
  gender?: Gender;
  password?: string;
  type: UserType;
  phoneOwner?: string;
  contactName?: string;
  companyOwner?: string;
  province?: string;
  ip?: string;
  issueCompanyInvoice?: IssueCompanyInvoiceDto;
}

export interface GetListUserDto
  extends PageOptionsDto<User>,
    Partial<Pick<UpdateUserDto, 'status' | 'type' | 'gender'>> {}

export interface UpdateAccountDto extends Omit<CreateUserDto, 'type' | 'code'> {
  passwordOld?: string;
}

export interface UpdateUserDto extends CreateUserDto {
  status: UserStatus;
}
