import { Cat, SwipeDirection } from '../types/cat';
import { Card } from './Card';
import styles from './CardStack.module.css';

interface CardStackProps {
  cats: Cat[];
  currentIndex: number;
  swipeState: {
    offsetX: number;
    offsetY: number;
    rotation: number;
    isDragging: boolean;
    direction: SwipeDirection;
    isAnimating: boolean;
  };
  onMouseDown: (e: React.MouseEvent) => void;
  onTouchStart: (e: React.TouchEvent) => void;
}

export function CardStack({
  cats,
  currentIndex,
  swipeState,
  onMouseDown,
  onTouchStart,
}: CardStackProps) {
  const visibleCards = cats.slice(currentIndex, currentIndex + 3);

  if (visibleCards.length === 0) {
    return (
      <div className={styles.stack}>
        <div className={styles.empty}>🎉 All done!</div>
      </div>
    );
  }

  return (
    <div className={styles.stack}>
      {visibleCards.map((cat, index) => (
        <Card
          key={cat.id}
          cat={cat}
          isActive={index === 0}
          stackPosition={index}
          swipeOffset={{
            x: index === 0 ? swipeState.offsetX : 0,
            y: index === 0 ? swipeState.offsetY : 0,
            rotation: index === 0 ? swipeState.rotation : 0,
          }}
          swipeDirection={index === 0 ? swipeState.direction : null}
          isDragging={index === 0 && swipeState.isDragging}
          isAnimating={index === 0 && swipeState.isAnimating}
          onMouseDown={index === 0 ? onMouseDown : undefined}
          onTouchStart={index === 0 ? onTouchStart : undefined}
        />
      ))}
    </div>
  );
}
