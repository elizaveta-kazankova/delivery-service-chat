import { Exclude, Expose, Type } from 'class-transformer';
import { DTOGroup, UserRole } from '@enums';
import { BaseEntity } from '../base-entity';
import { Company } from '../company';
import { PaymentAccount } from '../payment/account';

export class User extends BaseEntity {
  @Expose({ name: 'role_id', groups: [DTOGroup.MAIN] })
  public roleID: UserRole;

  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public phone: string;

  @Type(() => Number)
  @Expose({ name: 'company_id', groups: [DTOGroup.MAIN] })
  public companyID: number;

  @Expose({ groups: [DTOGroup.MAIN] })
  public name: string;

  @Type(() => Company)
  @Expose({ groups: [DTOGroup.MAIN] })
  public company: Company;

  @Type(() => PaymentAccount)
  @Expose({ name: 'payment_account', groups: [DTOGroup.MAIN] })
  public paymentAccount: PaymentAccount;

  @Expose({ name: 'first_name', groups: [DTOGroup.MAIN] })
  public firstName: string;

  @Expose({ name: 'last_name', groups: [DTOGroup.MAIN] })
  public lastName: string;

  @Exclude()
  public get abbreviation(): string {
    return this.firstName.charAt(0)
      .toUpperCase();
  }

  @Exclude()
  public get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  constructor(model: Partial<User> = {}) {
    super(model);

    Object.assign(this, model);
  }
}
