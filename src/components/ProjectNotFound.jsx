import { Link } from 'react-router';
import SideLayout from './layout/SideLayout';
import { usePageMeta } from '../lib/usePageMeta';
import styles from './ProjectNotFound.module.css';

export default function ProjectNotFound({ side }) {
  usePageMeta({ title: 'Project not found' });
  return (
    <SideLayout side={side}>
      <section className={`container ${styles.wrap}`}>
        <h1 className={styles.title}>Project not found</h1>
        <p className={styles.text}>That project doesn’t exist, or it has moved.</p>
        <p className={styles.links}>
          <Link to="/civil">All civil projects</Link>
          <Link to="/studio">Software studio</Link>
        </p>
      </section>
    </SideLayout>
  );
}
