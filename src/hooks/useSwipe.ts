import { useState, useRef, useCallback, useEffect } from 'react';
import { SwipeDirection } from '../types/cat';

interface SwipeState {
  offsetX: number;
  offsetY: number;
  rotation: number;
  isDragging: boolean;
  direction: SwipeDirection;
  isAnimating: boolean;
}

interface UseSwipeOptions {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  threshold?: number;
  enabled?: boolean;
}

export function useSwipe(options: UseSwipeOptions) {
  const { onSwipeLeft, onSwipeRight, threshold = 100, enabled = true } = options;

  const [swipeState, setSwipeState] = useState<SwipeState>({
    offsetX: 0,
    offsetY: 0,
    rotation: 0,
    isDragging: false,
    direction: null,
    isAnimating: false,
  });

  const startPos = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const currentOffset = useRef({ x: 0, y: 0 });

  const getDirection = useCallback((offsetX: number): SwipeDirection => {
    if (offsetX > threshold * 0.3) return 'right';
    if (offsetX < -threshold * 0.3) return 'left';
    return null;
  }, [threshold]);

  const resetState = useCallback(() => {
    setSwipeState({
      offsetX: 0,
      offsetY: 0,
      rotation: 0,
      isDragging: false,
      direction: null,
      isAnimating: false,
    });
    currentOffset.current = { x: 0, y: 0 };
  }, []);

  const handleDragStart = useCallback((clientX: number, clientY: number) => {
    if (!enabled || swipeState.isAnimating) return;
    
    isDragging.current = true;
    startPos.current = { x: clientX, y: clientY };
    currentOffset.current = { x: 0, y: 0 };
    
    setSwipeState(prev => ({ ...prev, isDragging: true }));
  }, [enabled, swipeState.isAnimating]);

  const handleDragMove = useCallback((clientX: number, clientY: number) => {
    if (!isDragging.current || !enabled) return;

    const offsetX = clientX - startPos.current.x;
    const offsetY = clientY - startPos.current.y;
    const rotation = offsetX * 0.1;
    const direction = getDirection(offsetX);

    currentOffset.current = { x: offsetX, y: offsetY };

    setSwipeState({
      offsetX,
      offsetY,
      rotation,
      isDragging: true,
      direction,
      isAnimating: false,
    });
  }, [enabled, getDirection]);

  const handleDragEnd = useCallback(() => {
    if (!isDragging.current) return;
    
    isDragging.current = false;
    const offsetX = currentOffset.current.x;
    
    if (offsetX > threshold) {
      onSwipeRight();
    } else if (offsetX < -threshold) {
      onSwipeLeft();
    }

    resetState();
  }, [threshold, onSwipeLeft, onSwipeRight, resetState]);

  // Animate card off screen when button is clicked
  const triggerSwipe = useCallback((direction: SwipeDirection) => {
    if (!enabled || !direction || swipeState.isAnimating) return;
    
    const targetX = direction === 'right' ? 500 : -500;
    const targetRotation = direction === 'right' ? 30 : -30;
    
    setSwipeState({
      offsetX: targetX,
      offsetY: 0,
      rotation: targetRotation,
      isDragging: false,
      direction,
      isAnimating: true,
    });

    setTimeout(() => {
      if (direction === 'right') {
        onSwipeRight();
      } else {
        onSwipeLeft();
      }
      resetState();
    }, 300);
  }, [enabled, swipeState.isAnimating, onSwipeLeft, onSwipeRight, resetState]);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientX, e.clientY);
  }, [handleDragStart]);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    handleDragStart(touch.clientX, touch.clientY);
  }, [handleDragStart]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => handleDragMove(e.clientX, e.clientY);
    const handleMouseUp = () => handleDragEnd();
    
    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging.current) e.preventDefault();
      const touch = e.touches[0];
      handleDragMove(touch.clientX, touch.clientY);
    };
    
    const handleTouchEnd = () => handleDragEnd();

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleDragMove, handleDragEnd]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!enabled) return;
      if (e.key === 'ArrowLeft') triggerSwipe('left');
      if (e.key === 'ArrowRight') triggerSwipe('right');
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [enabled, triggerSwipe]);

  return {
    swipeState,
    handlers: { onMouseDown, onTouchStart },
    triggerSwipe,
  };
}
