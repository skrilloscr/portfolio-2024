import { Link, useParams } from 'react-router';
import SideLayout from '../components/layout/SideLayout';
import ContactSection from '../components/layout/ContactSection';
import ProjectNotFound from '../components/ProjectNotFound';
import ImageWithSkeleton from '../components/motion/ImageWithSkeleton';
import LikeHeart from '../components/motion/LikeHeart';
import Placeholder from '../components/motion/Placeholder';
import { civilProjects } from '../data/civil';
import { usePageMeta } from '../lib/usePageMeta';
import styles from './ProjectDetail.module.css';

export default function CivilProject() {
  const { slug } = useParams();
  const index = civilProjects.findIndex((p) => p.slug === slug);
  const project = civilProjects[index];
  usePageMeta({ title: project?.title, description: project?.summary });
  if (!project) return <ProjectNotFound side="civil" />;

  const next = civilProjects[(index + 1) % civilProjects.length];
  const prev = civilProjects[(index - 1 + civilProjects.length) % civilProjects.length];
  const facts = [
    ['Client', project.client],
    ['Duration', `${project.durationDays} days`],
    ['Year', project.year],
    ['Type', project.category],
  ].filter(([, v]) => v);

  return (
    <SideLayout side="civil">
      <article>
        <header className={`container ${styles.head}`}>
          <Link to="/civil#projects" className={styles.back}>← All civil projects</Link>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.lede}>{project.summary}</p>
          <dl className={styles.facts}>
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className={`container ${styles.hero}`}>
          <ImageWithSkeleton src={project.image} alt="" ratio="16 / 9" variant="civil" placeholderLabel="Site photo coming soon" />
          <div className={styles.like}>
            <LikeHeart id={`civil:${project.slug}`} title={project.title} />
          </div>
        </div>

        <div className={`container ${styles.body}`}>
          <section aria-labelledby="scope-title">
            <h2 id="scope-title">Scope</h2>
            <ul className={styles.list}>
              {project.scope.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </section>
          <section aria-labelledby="role-title">
            <h2 id="role-title">My role</h2>
            <ul className={styles.list}>
              {project.role.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </section>
          <section aria-labelledby="phases-title" className={styles.wideSection}>
            <h2 id="phases-title">How it ran</h2>
            <ol className={styles.timeline}>
              {project.phases.map((ph, i) => (
                <li key={ph}>
                  <span className={styles.step}>{i + 1}</span>
                  {ph}
                </li>
              ))}
            </ol>
          </section>
          <section aria-labelledby="ba-title" className={styles.wideSection}>
            <h2 id="ba-title">Before and after</h2>
            <div className={styles.pair}>
              <figure>
                <div className={styles.frame}><Placeholder variant="civil" label="Before photo coming soon" /></div>
                <figcaption>Before</figcaption>
              </figure>
              <figure>
                <div className={styles.frame}><Placeholder variant="civil" label="After photo coming soon" /></div>
                <figcaption>After</figcaption>
              </figure>
            </div>
          </section>
        </div>

        <nav className={`container ${styles.pager}`} aria-label="More projects">
          <Link to={`/civil/${prev.slug}`} rel="prev" aria-label={`Previous project: ${prev.title}`}>
            <span>Previous project</span>
            <strong>{prev.title}</strong>
          </Link>
          <Link to={`/civil/${next.slug}`} rel="next" aria-label={`Next project: ${next.title}`} className={styles.nextLink}>
            <span>Next project</span>
            <strong>{next.title}</strong>
          </Link>
        </nav>
      </article>
      <ContactSection
        title="Planning something similar?"
        intro="Tell me about the space, the timeline and the constraints."
      />
    </SideLayout>
  );
}
