import InfiniteScroll from 'react-infinite-scroll-component';
import { HTMLProps } from '@types';
import styles from './list.module.scss';
import classNames from 'classnames/bind';

const classesContext = classNames.bind(styles);

export default function List({
  children,
  length,
  totalItems,
  scrolled,
  scrollableTarget,
  className
}: HTMLProps<HTMLDivElement> & {
  length: number;
  totalItems?: number;
  scrolled?: () => void;
  scrollableTarget?: string;
}): JSX.Element {
  return (
    <InfiniteScroll
      dataLength={length}
      hasMore={!!totalItems && totalItems > length}
      next={() => scrolled?.()}
      loader={null}
      scrollableTarget={scrollableTarget || 'mainScrollableDiv'}
      className={classesContext('list', className)}
    >
      {children}
    </InfiniteScroll>
  );
}
