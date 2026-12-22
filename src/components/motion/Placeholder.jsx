import styles from './Placeholder.module.css';

/** Stand-in for a photo that hasn't been added yet. */
export default function Placeholder({ variant = 'civil', label = 'Photo coming soon', caption }) {
  return (
    <div className={`${styles.ph} ${styles[variant]}`}>
      <span className={styles.label}>{label}</span>
      {caption && <span className={styles.caption}>{caption}</span>}
    </div>
  );
}
