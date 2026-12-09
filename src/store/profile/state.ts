import { instanceToPlain } from 'class-transformer';
import { DTOGroup } from '@enums';
import { mockProfile } from '../../mocks/chat';

/*
 * TEMPORARY: pages using getStaticProps (e.g. /chat/[id]) already have their items pre-loaded
 * on the very first render, but profile was only set later in AccountLayout's mock-auth effect,
 * so components reading both (e.g. MessagesList) crashed on `profile.companyID` being null.
 * Pre-filling profile here keeps it in sync with the pre-loaded mock data. Safe to remove.
 */
const USE_MOCK_PROFILE = true;

export class ProfileState {
  public profile: object | null;
  public isRefreshing: boolean;

  constructor() {
    this.profile = USE_MOCK_PROFILE ? instanceToPlain(mockProfile, { groups: [DTOGroup.MAIN] }) : null;
    this.isRefreshing = false;
  }
}
