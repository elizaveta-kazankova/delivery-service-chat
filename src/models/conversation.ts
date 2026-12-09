import { BaseEntity } from './base-entity';
import { Expose, Type } from 'class-transformer';
import { DTOGroup } from '@enums';
import { Message } from './message';
import { Company } from './company';
import { User } from './user';

export class Conversation extends BaseEntity {
  @Expose({ name: 'unread_messages_count', groups: [DTOGroup.MAIN] })
  public unreadMessagesCount: number;

  @Type(() => Message)
  @Expose({ name: 'last_message', groups: [DTOGroup.MAIN] })
  public lastMessage: Message;

  @Type(() => Company)
  @Expose({ groups: [DTOGroup.MAIN] })
  public company: Company;

  @Type(() => User)
  @Expose({ groups: [DTOGroup.MAIN] })
  public customer: User;

  constructor(model: Partial<Conversation> = {}) {
    super(model);

    Object.assign(this, model);
  }
}
