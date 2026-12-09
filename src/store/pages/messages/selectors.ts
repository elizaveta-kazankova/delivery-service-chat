import { createSelector } from 'reselect';
import { AppState } from '../../state';
import { MessagesPageState } from './state';
import { plainToInstance } from 'class-transformer';
import { Conversation, Message } from '@models';
import { DTOGroup } from '@enums';

const selectFeature = (state: AppState): MessagesPageState => state.pages.messages;

export class MessagesPageSelectors {
  public static isLoading = createSelector(
    selectFeature,
    (state) => state.isLoading
  );

  public static items = createSelector(
    selectFeature,
    (state) => plainToInstance(
      Message,
      state.items,
      { groups: [DTOGroup.MAIN] }
    )
  );

  public static totalItems = createSelector(
    selectFeature,
    (state) => state.totalItems
  );

  public static page = createSelector(
    selectFeature,
    (state) => state.page
  );

  public static conversation = createSelector(
    selectFeature,
    (state) => plainToInstance(
      Conversation,
      state.conversation,
      { groups: [DTOGroup.MAIN] }
    )
  );

  public static isSubmitting = createSelector(
    selectFeature,
    (state) => state.isSubmitting
  );
}
