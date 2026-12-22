import { Link } from 'react-router';
import SideLayout from '../components/layout/SideLayout';
import { usePageMeta } from '../lib/usePageMeta';
import Avatar from '../components/story/Avatar';
import styles from '../components/ProjectNotFound.module.css';

export default function NotFound() {
  usePageMeta({ title: 'Page not found' });
  return (
    <SideLayout side="civil">
      <section className={`container ${styles.wrap}`}>
        <Avatar side="civil" pose="handover" className={styles.avatar} />
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.text}>This page doesn’t exist. Pick a side:</p>
        <p className={styles.links}>
          <Link to="/civil">Civil Engineering</Link>
          <Link to="/studio">Software Studio</Link>
        </p>
      </section>
    </SideLayout>
  );
}
