import { SwipeDirection } from '../types/cat';
import styles from './SwipeIndicator.module.css';

interface SwipeIndicatorProps {
  direction: SwipeDirection;
  opacity: number;
}

export function SwipeIndicator({ direction, opacity }: SwipeIndicatorProps) {
  if (!direction) return null;

  const isLike = direction === 'right';
  
  return (
    <div
      className={`${styles.indicator} ${isLike ? styles.like : styles.nope}`}
      style={{ opacity }}
    >
      {isLike ? 'LIKE' : 'NOPE'}
    </div>
  );
}
