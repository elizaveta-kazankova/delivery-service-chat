import { Expose } from 'class-transformer';
import { DTOGroup } from '@enums';

export class PaymentIntent {
  @Expose({ name: 'card_brand', groups: [DTOGroup.MAIN] })
  public cardBrand: string;

  @Expose({ name: 'card_last4', groups: [DTOGroup.MAIN] })
  public cardLast4: string;

  constructor(model: Partial<PaymentIntent> = {}) {
    Object.assign(this, model);
  }
}
