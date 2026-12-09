import { Exclude, Expose, Type } from 'class-transformer';
import { DTOGroup, UserRole } from '@enums';
import { BaseEntity } from '../base-entity';
import { Company } from '../company';

export class User extends BaseEntity {
  @Expose({ name: 'role_id', groups: [DTOGroup.MAIN] })
  public roleID: UserRole;

  @Expose({ groups: [DTOGroup.MAIN] })
  public phone: string;

  @Type(() => Number)
  @Expose({ name: 'company_id', groups: [DTOGroup.MAIN] })
  public companyID: number;

  @Type(() => Company)
  @Expose({ groups: [DTOGroup.MAIN] })
  public company: Company;

  @Expose({ name: 'first_name', groups: [DTOGroup.MAIN] })
  public firstName: string;

  @Expose({ name: 'last_name', groups: [DTOGroup.MAIN] })
  public lastName: string;

  @Exclude()
  public get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  constructor(model: Partial<User> = {}) {
    super(model);

    Object.assign(this, model);
  }
}