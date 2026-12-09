import '../styles/globals.scss';
import type { AppProps } from 'next/app';
import 'reflect-metadata';
import { storeWrapper } from '../store';
import { appWithTranslation } from 'next-i18next';
import i18nNextConfig from 'next-i18next.config';
import NextNprogress from 'nextjs-progressbar';
import { ToastContainer } from 'react-toastify';

/* TODO: Implement App with layout */
function App({ Component, pageProps, err }: AppProps & { err: Error }): JSX.Element {
  return (
    <>
      <NextNprogress
        color='#FD7156'
        height={4}
        options={{ showSpinner: false }} />
      <Component
        {...pageProps}
        err={err} />
      <ToastContainer
        position='bottom-right'
        hideProgressBar
        newestOnTop
        closeButton={false}
        theme='colored' />
    </>
  );
}

export default storeWrapper.withRedux(appWithTranslation(App, i18nNextConfig));
