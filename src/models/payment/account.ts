import { Expose } from 'class-transformer';
import { DTOGroup } from '@enums';

export class PaymentAccount {
  @Expose({ name: 'is_payouts_enabled', groups: [DTOGroup.MAIN] })
  public isPayoutsEnabled: boolean;

  constructor(model: Partial<PaymentAccount> = {}) {
    Object.assign(this, model);
  }
}
