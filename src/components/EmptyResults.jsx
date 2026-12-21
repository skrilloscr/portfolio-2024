import styles from './EmptyResults.module.css';

export default function EmptyResults({ query, onClear }) {
  return (
    <div className={styles.empty} role="status">
      <p>No projects match “{query.trim()}”.</p>
      <button type="button" className={styles.clear} onClick={onClear} aria-label="Clear search">
        Clear search
      </button>
    </div>
  );
}
