export class MessageFilters {
  public conversationID: number;

  constructor(model: Partial<MessageFilters> = {}) {
    Object.assign(this, model);
  }
}
