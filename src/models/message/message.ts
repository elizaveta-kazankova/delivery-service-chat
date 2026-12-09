import { BaseEntity } from '../base-entity';
import { Expose, Type } from 'class-transformer';
import { DTOGroup, MessageType } from '@enums';
import { User } from '../user';
import { Order } from '../order';

export class Message extends BaseEntity {
  @Expose({ groups: [DTOGroup.MAIN] })
  public type: MessageType;

  @Expose({ name: 'is_read', groups: [DTOGroup.MAIN] })
  public isRead: boolean;

  @Expose({ name: 'conversation_id', groups: [DTOGroup.MAIN, DTOGroup.CREATE] })
  public conversationID: number;

  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.CREATE] })
  public text: string;

  @Type(() => User)
  @Expose({ groups: [DTOGroup.MAIN] })
  public sender: User;

  @Expose({ name: 'sender_id', groups: [DTOGroup.MAIN] })
  public senderID: number;

  @Type(() => Order)
  @Expose({ groups: [DTOGroup.MAIN] })
  public order: any;

  constructor(model: Partial<Message> = {}) {
    super(model);

    Object.assign(this, model);
  }
}
