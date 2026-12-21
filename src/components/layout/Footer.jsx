import { Link } from 'react-router';
import { PERSON_NAME, STUDIO_NAME } from '../../data/site';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.home}>{PERSON_NAME}</Link>
        <nav aria-label="Footer" className={styles.links}>
          <Link to="/civil">Civil Engineering</Link>
          <Link to="/studio">{STUDIO_NAME === `${PERSON_NAME} — Software Studio` ? 'Software Studio' : STUDIO_NAME}</Link>
        </nav>
        <p className={styles.copy}>© {new Date().getFullYear()} {PERSON_NAME}. Dubai, UAE.</p>
      </div>
    </footer>
  );
}
