import { apiClient } from './api';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { GetProfileRequest, User } from '@models';
import { isUndefined, omitBy } from 'lodash';
import { DTOGroup } from '@enums';

export class ProfileService {
  public static async get(): Promise<User> {
    const params = omitBy(
      instanceToPlain<GetProfileRequest>(
        new GetProfileRequest({
          relations: ['company.photo']
        })
      ),
      isUndefined
    );

    const response = await apiClient.get<User>('/profile', params);

    return plainToInstance(User, response, { groups: [DTOGroup.MAIN], strategy: 'excludeAll' });
  }
}