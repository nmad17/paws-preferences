import styles from './ActionButtons.module.css';

interface ActionButtonsProps {
  onNope: () => void;
  onLike: () => void;
  disabled?: boolean;
}

export function ActionButtons({ onNope, onLike, disabled = false }: ActionButtonsProps) {
  return (
    <div className={styles.container}>
      <button
        className={`${styles.btn} ${styles.nope}`}
        onClick={onNope}
        disabled={disabled}
        aria-label="Pass"
      >
        ✕
      </button>

      <button
        className={`${styles.btn} ${styles.like}`}
        onClick={onLike}
        disabled={disabled}
        aria-label="Like"
      >
        ♥
      </button>
    </div>
  );
}
