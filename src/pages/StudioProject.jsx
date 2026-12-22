import { Link, useParams } from 'react-router';
import SideLayout from '../components/layout/SideLayout';
import ContactSection from '../components/layout/ContactSection';
import ProjectNotFound from '../components/ProjectNotFound';
import ImageWithSkeleton from '../components/motion/ImageWithSkeleton';
import LikeHeart from '../components/motion/LikeHeart';
import { studioProjects } from '../data/studio';
import { usePageMeta } from '../lib/usePageMeta';
import styles from './ProjectDetail.module.css';

const recent = studioProjects.filter((p) => p.tier === 'recent');

export default function StudioProject() {
  const { slug } = useParams();
  const index = recent.findIndex((p) => p.slug === slug);
  const project = recent[index];
  usePageMeta({ title: project?.title, description: project?.summary });
  if (!project) return <ProjectNotFound side="studio" />;

  const next = recent[(index + 1) % recent.length];
  const prev = recent[(index - 1 + recent.length) % recent.length];
  const { detail } = project;
  const facts = [
    ['Type', project.kind],
    ['Status', project.status],
    ['Year', project.year],
    ['For', project.client],
  ].filter(([, v]) => v);

  return (
    <SideLayout side="studio">
      <article>
        <header className={`container ${styles.head}`}>
          <Link to="/studio#work" className={styles.back}>← All work</Link>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.lede}>{project.summary}</p>
          <dl className={styles.facts}>
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            {(project.links.live || project.links.github) && (
              <div>
                <dt>Links</dt>
                <dd>
                  {project.links.live && (
                    <a href={project.links.live} target="_blank" rel="noreferrer">Live site ↗</a>
                  )}
                  {project.links.live && project.links.github && ' · '}
                  {project.links.github && (
                    <a href={project.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                  )}
                </dd>
              </div>
            )}
          </dl>
        </header>

        <div className={`container ${styles.hero}`}>
          <ImageWithSkeleton src={project.image} alt="" ratio="16 / 9" variant="studio" position={project.imagePosition} placeholderLabel="Screenshot coming soon" />
          <div className={styles.like}>
            <LikeHeart id={`studio:${project.slug}`} title={project.title} />
          </div>
        </div>

        <div className={`container ${styles.body}`}>
          <section aria-labelledby="problem-title">
            <h2 id="problem-title">The problem</h2>
            <p>{detail.problem}</p>
          </section>
          <section aria-labelledby="built-title">
            <h2 id="built-title">What I built</h2>
            <p>{detail.built}</p>
          </section>
          <section aria-labelledby="features-title">
            <h2 id="features-title">Key features</h2>
            <ul className={styles.list}>
              {detail.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </section>
          <section aria-labelledby="role-title">
            <h2 id="role-title">My role</h2>
            <p>{detail.role}</p>
            <h2 className={styles.subhead}>Stack</h2>
            <ul className={styles.chips}>
              {project.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </section>
        </div>

        <nav className={`container ${styles.pager}`} aria-label="More projects">
          <Link to={`/studio/${prev.slug}`} rel="prev" aria-label={`Previous project: ${prev.title}`}>
            <span>Previous project</span>
            <strong>{prev.title}</strong>
          </Link>
          <Link to={`/studio/${next.slug}`} rel="next" aria-label={`Next project: ${next.title}`} className={styles.nextLink}>
            <span>Next project</span>
            <strong>{next.title}</strong>
          </Link>
        </nav>
      </article>
      <ContactSection title="Have an idea? Let’s talk." intro="Tell me what you’re trying to build." />
    </SideLayout>
  );
}
