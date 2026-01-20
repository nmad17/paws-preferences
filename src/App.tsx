import { useState, useCallback, useEffect } from 'react';
import { Cat, GameState } from './types/cat';
import { generateCats, preloadCatImages } from './utils/catApi';
import { useSwipe } from './hooks/useSwipe';
import { Header, CardStack, ProgressBar, ActionButtons, ResultsScreen } from './components';
import styles from './App.module.css';

const TOTAL_CATS = 20;

function App() {
  const [cats, setCats] = useState<Cat[]>(() => generateCats(TOTAL_CATS));
  const [gameState, setGameState] = useState<GameState>({
    currentIndex: 0,
    likedCats: [],
    isComplete: false,
  });

  const { currentIndex, likedCats, isComplete } = gameState;
  const hasMoreCats = currentIndex < cats.length;

  useEffect(() => {
    if (hasMoreCats) preloadCatImages(cats, currentIndex, 3);
  }, [cats, currentIndex, hasMoreCats]);

  const handleSwipeLeft = useCallback(() => {
    if (!hasMoreCats) return;
    setGameState(prev => ({
      ...prev,
      currentIndex: prev.currentIndex + 1,
      isComplete: prev.currentIndex + 1 >= cats.length,
    }));
    if (navigator.vibrate) navigator.vibrate(30);
  }, [hasMoreCats, cats.length]);

  const handleSwipeRight = useCallback(() => {
    if (!hasMoreCats) return;
    const currentCat = cats[currentIndex];
    setGameState(prev => ({
      ...prev,
      currentIndex: prev.currentIndex + 1,
      likedCats: [...prev.likedCats, currentCat],
      isComplete: prev.currentIndex + 1 >= cats.length,
    }));
    if (navigator.vibrate) navigator.vibrate(50);
  }, [hasMoreCats, cats, currentIndex]);

  const { swipeState, handlers, triggerSwipe } = useSwipe({
    onSwipeLeft: handleSwipeLeft,
    onSwipeRight: handleSwipeRight,
    threshold: 100,
    enabled: hasMoreCats && !isComplete,
  });

  const handleRestart = useCallback(() => {
    const newCats = generateCats(TOTAL_CATS);
    setCats(newCats);
    setGameState({ currentIndex: 0, likedCats: [], isComplete: false });
    preloadCatImages(newCats, 0, 3);
  }, []);

  return (
    <div className={styles.app}>
      <div className={styles.bg}>
        <div className={styles.shape1} />
        <div className={styles.shape2} />
        <div className={styles.shape3} />
      </div>

      <div className={styles.container}>
        <Header />

        {isComplete ? (
          <ResultsScreen likedCats={likedCats} totalCats={cats.length} onRestart={handleRestart} />
        ) : (
          <div className={styles.game}>
            <ProgressBar current={currentIndex} total={cats.length} />
            <CardStack
              cats={cats}
              currentIndex={currentIndex}
              swipeState={swipeState}
              onMouseDown={handlers.onMouseDown}
              onTouchStart={handlers.onTouchStart}
            />
            <ActionButtons
              onNope={() => triggerSwipe('left')}
              onLike={() => triggerSwipe('right')}
              disabled={!hasMoreCats}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
