import { GetServerSideProps } from 'next';

export default function Home(): JSX.Element {
  return <></>;
}

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: {
    destination: '/chat/1',
    permanent: false
  }
});