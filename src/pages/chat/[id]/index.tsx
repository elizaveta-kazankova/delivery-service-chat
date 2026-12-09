import Head from 'next/head';
import AccountLayout from '@components/layout/account/account';
import { GetStaticPathsResult, GetStaticPropsContext } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { i18n } from 'next-i18next.config';
import { storeWrapper } from '@store/store';
import Box from '@components/ui-kit/box/box';
import SubtitleBack from '@components/common/subtitle-back/subtitle-back';
import { useRouter } from 'next/router';
import styles from './messages.module.scss';
import MessagesList from '@components/pages/messages/list/list';
import MessagesItemForm from '@components/pages/messages/item-form/item-form';
import { useDispatch, useSelector } from 'react-redux';
import { loadConversationTask, loadItemsTask, MessagesPageActions, MessagesPageSelectors } from '@store/pages/messages';
import { Store } from 'redux';
import { AppState } from '@store/state';
import { parseNumberIfValid } from '@utils';
import { useEntityPageParams } from '@hooks';

export default function MessagesPage(): JSX.Element {
  const router = useRouter();
  const dispatch = useDispatch();

  const conversation = useSelector(MessagesPageSelectors.conversation);

  useEntityPageParams({
    shouldHasAbilityToCreate: false,
    onInit: (id) => dispatch(MessagesPageActions.init({ conversationID: id })),
    onDestroy: () => dispatch(MessagesPageActions.resetState())
  });

  return (
    <>
      <Head>
        <title>Messages - Delivery Service</title>
        <meta
          name='description'
          content='' />
        <meta
          name='keywords'
          content='' />
      </Head>
      <AccountLayout>
        <main>
          <Box>
            <SubtitleBack
              onClick={() => router.back()}
              text={conversation?.customer?.fullName || ''}
              className={styles['messages-title']}
            />
            <MessagesList />
            <div className={styles['messages-form']}>
              <MessagesItemForm />
            </div>
          </Box>
        </main>
      </AccountLayout>
    </>
  );
}

export function getStaticPaths(): GetStaticPathsResult {
  return {
    paths: ['/chat/[id]'],
    fallback: 'blocking'
  };
}

export const getStaticProps = storeWrapper.getStaticProps(
  (store: Store<AppState>) => async ({ params, locale }: GetStaticPropsContext) => {
    const queryParamID = parseNumberIfValid(params?.id as string);
    if (!queryParamID) {
      return { notFound: true };
    }

    store.dispatch(MessagesPageActions.initForServer({ conversationID: queryParamID }));
    await Promise.allSettled([loadItemsTask?.toPromise(), loadConversationTask?.toPromise()]);

    return {
      props: {
        ...(await serverSideTranslations(locale ?? i18n.defaultLocale, [
          'components:layout:account',
          'components:pages:messages:order-item',
          'components:pages:messages:item-container'
        ]))
      }
    };
  }
);
