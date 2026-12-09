export class MessagesPageState {
  public isLoading: boolean;
  public items: Array<object>;
  public totalItems: number;
  public page: number;
  public conversation: object | null;
  public isSubmitting: boolean;

  constructor() {
    this.isLoading = false;
    this.items = [];
    this.totalItems = 0;
    this.page = 1;
    this.conversation = null;
    this.isSubmitting = false;
  }
}
