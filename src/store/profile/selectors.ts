import { createSelector } from 'reselect';
import { AppState } from '../state';
import { ProfileState } from './state';
import { plainToInstance } from 'class-transformer';
import { User } from '@models';
import { DTOGroup } from '@enums';

const selectFeature = (state: AppState): ProfileState => state.profile;

export class ProfileSelectors {
  public static profile = createSelector(
    selectFeature,
    (state) => plainToInstance(
      User,
      state.profile,
      { groups: [DTOGroup.MAIN], strategy: 'excludeAll' }
    )
  );

  public static isRefreshing = createSelector(
    selectFeature,
    (state) => state.isRefreshing
  );
}
