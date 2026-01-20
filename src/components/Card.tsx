import { useState, useEffect } from 'react';
import { Cat, SwipeDirection } from '../types/cat';
import { getFallbackImageUrl } from '../utils/catApi';
import { SwipeIndicator } from './SwipeIndicator';
import styles from './Card.module.css';

interface CardProps {
  cat: Cat;
  isActive: boolean;
  stackPosition: number;
  swipeOffset: { x: number; y: number; rotation: number };
  swipeDirection: SwipeDirection;
  isDragging: boolean;
  isAnimating: boolean;
  onMouseDown?: (e: React.MouseEvent) => void;
  onTouchStart?: (e: React.TouchEvent) => void;
}

export function Card({
  cat,
  isActive,
  stackPosition,
  swipeOffset,
  swipeDirection,
  isDragging,
  isAnimating,
  onMouseDown,
  onTouchStart,
}: CardProps) {
  const [imageSrc, setImageSrc] = useState(cat.imageUrl);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setImageSrc(cat.imageUrl);
    setImageLoaded(false);
  }, [cat.id, cat.imageUrl]);

  const getTransform = (): string => {
    if (isActive && (isDragging || isAnimating)) {
      return `translateX(${swipeOffset.x}px) translateY(${swipeOffset.y}px) rotate(${swipeOffset.rotation}deg)`;
    }

    if (stackPosition === 1) return 'scale(0.95) translateY(15px)';
    if (stackPosition === 2) return 'scale(0.9) translateY(30px)';
    return 'none';
  };

  const indicatorOpacity = Math.min(Math.abs(swipeOffset.x) / 100, 1);

  const handleImageError = () => {
    setImageSrc(getFallbackImageUrl());
  };

  return (
    <div
      className={`${styles.card} ${isActive ? styles.active : ''} ${isAnimating ? styles.animating : ''}`}
      style={{
        transform: getTransform(),
        zIndex: 10 - stackPosition,
      }}
      onMouseDown={isActive ? onMouseDown : undefined}
      onTouchStart={isActive ? onTouchStart : undefined}
    >
      {isActive && (
        <SwipeIndicator direction={swipeDirection} opacity={indicatorOpacity} />
      )}

      <div className={styles.imageContainer}>
        {!imageLoaded && (
          <div className={styles.placeholder}>
            <span>🐱</span>
          </div>
        )}
        <img
          src={imageSrc}
          alt={cat.name}
          className={`${styles.image} ${imageLoaded ? styles.loaded : ''}`}
          onError={handleImageError}
          onLoad={() => setImageLoaded(true)}
          draggable={false}
        />
      </div>

      <div className={styles.info}>
        <h2 className={styles.name}>{cat.name}</h2>
        <p className={styles.tagline}>{cat.tagline}</p>
      </div>
    </div>
  );
}
