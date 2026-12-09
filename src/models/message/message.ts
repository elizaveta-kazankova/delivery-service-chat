import { BaseEntity } from '../base-entity';
import { Expose, Type } from 'class-transformer';
import { DTOGroup, MessageType } from '@enums';
import { User } from '../user';
import { Order } from '../order';

export class Message extends BaseEntity {
  @Expose({ groups: [DTOGroup.MAIN] })
  public type: MessageType;

  @Expose({ name: 'conversation_id', groups: [DTOGroup.MAIN, DTOGroup.CREATE] })
  public conversationID: number;

  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.CREATE] })
  public text: string;

  @Type(() => User)
  @Expose({ groups: [DTOGroup.MAIN] })
  public sender: User;

  @Type(() => Order)
  @Expose({ groups: [DTOGroup.MAIN] })
  public order: Order;

  constructor(model: Partial<Message> = {}) {
    super(model);

    Object.assign(this, model);
  }
}