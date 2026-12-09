import InfiniteScroll from 'react-infinite-scroll-component';
import { HTMLProps } from '@types';

export default function List({
  children,
  length,
  totalItems,
  scrolled,
  className
}: HTMLProps<HTMLDivElement> & {
  length: number;
  totalItems?: number;
  scrolled?: () => void;
}): JSX.Element {
  return (
    <InfiniteScroll
      dataLength={length}
      hasMore={!!totalItems && totalItems > length}
      next={() => scrolled?.()}
      loader={null}
      scrollableTarget='mainScrollableDiv'
      className={className}
    >
      {children}
    </InfiniteScroll>
  );
}