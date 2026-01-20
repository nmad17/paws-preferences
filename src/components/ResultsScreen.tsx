import { useEffect } from 'react';
import { Cat } from '../types/cat';
import styles from './ResultsScreen.module.css';

interface ResultsScreenProps {
  likedCats: Cat[];
  totalCats: number;
  onRestart: () => void;
}

export function ResultsScreen({ likedCats, totalCats, onRestart }: ResultsScreenProps) {
  const likedCount = likedCats.length;
  const passedCount = totalCats - likedCount;

  const getResultMessage = () => {
    if (likedCount === 0) return { emoji: '😿', title: 'tough crowd!', subtitle: 'not a single kitty made the cut' };
    if (likedCount <= 5) return { emoji: '😺', title: 'picky picker!', subtitle: 'quality over quantity vibes' };
    if (likedCount <= 15) return { emoji: '😻', title: 'cat appreciator!', subtitle: 'you know a good kitty when you see one' };
    return { emoji: '🥰', title: 'cat lover supreme!', subtitle: 'basically you love all cats' };
  };

  const { emoji, title, subtitle } = getResultMessage();

  useEffect(() => {
    if (likedCount >= 16) showConfetti();
  }, [likedCount]);

  const showConfetti = () => {
    const colors = ['#FFD1DC', '#E0BBE4', '#98D8AA', '#FFEFD5', '#D4F0F0'];
    const container = document.getElementById('confetti');
    if (!container) return;

    for (let i = 0; i < 40; i++) {
      setTimeout(() => {
        const piece = document.createElement('div');
        piece.className = styles.confetti;
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = `${2 + Math.random() * 2}s`;
        container.appendChild(piece);
        setTimeout(() => piece.remove(), 3000);
      }, i * 40);
    }
  };

  return (
    <div className={styles.container}>
      <div id="confetti" className={styles.confettiWrap} />

      <div className={styles.header}>
        <span className={styles.emoji}>{emoji}</span>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={`${styles.num} ${styles.liked}`}>{likedCount}</span>
          <span className={styles.label}>liked</span>
        </div>
        <div className={styles.stat}>
          <span className={`${styles.num} ${styles.passed}`}>{passedCount}</span>
          <span className={styles.label}>passed</span>
        </div>
      </div>

      <div className={styles.faves}>
        <h3>your faves</h3>
        {likedCats.length === 0 ? (
          <p className={styles.noFaves}>🙀 no cats liked... maybe try again?</p>
        ) : (
          <div className={styles.grid}>
            {likedCats.map((cat, i) => (
              <div key={cat.id} className={styles.gridItem} style={{ animationDelay: `${i * 0.08}s` }}>
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  onError={(e) => { (e.target as HTMLImageElement).src = `https://cataas.com/cat?r=${cat.id}`; }}
                />
                <span className={styles.gridName}>{cat.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <button className={styles.restartBtn} onClick={onRestart}>
        go again bestie
      </button>
    </div>
  );
}
