import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import SideLayout from '../components/layout/SideLayout';
import ContactSection from '../components/layout/ContactSection';
import ProjectCard from '../components/ProjectCard';
import EmptyResults from '../components/EmptyResults';
import TabGlide from '../components/motion/TabGlide';
import MagneticButton from '../components/motion/MagneticButton';
import ProgressButton from '../components/motion/ProgressButton';
import AnimatedText from '../components/story/AnimatedText';
import StoryRail from '../components/story/StoryRail';
import Terminal from '../components/story/Terminal';
import DeviceScroll from '../components/story/DeviceScroll';
import Pipeline from '../components/story/Pipeline';
import Avatar from '../components/story/Avatar';
import thinking from '../assets/photos/thinking.webp';
import { studioProjects, capabilities, ideas, stackGroups } from '../data/studio';
import { civilStats } from '../data/civil';
import { PERSON_NAME, STUDIO_NAME, CV } from '../data/site';
import { filterProjects } from '../lib/filterProjects';
import { usePageMeta } from '../lib/usePageMeta';
import { usePointerVars } from '../lib/usePointerVars';
import { useReducedMotionPref } from '../lib/useFinePointer';
import { downloadFile } from '../lib/downloadFile';
import styles from './Studio.module.css';

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'build', label: 'What I build' },
  { id: 'ideas', label: 'Ideas' },
  { id: 'contact', label: 'Contact' },
];

// The page reads as a git log, from first commit to deploy.
const COMMITS = [
  { id: 'init', label: 'init: idea' },
  { id: 'flagship', label: 'feat: flagship' },
  { id: 'work', label: 'build: shipped' },
  { id: 'build', label: 'ci: what I build' },
  { id: 'ideas', label: 'branch: ideas' },
  { id: 'stack', label: 'deps: stack' },
  { id: 'founder', label: 'merge: founder' },
  { id: 'contact', label: 'deploy: say hello' },
];
const commit = (id) => {
  const i = COMMITS.findIndex((c) => c.id === id);
  return `commit ${i + 1}/${COMMITS.length} · ${COMMITS[i].label}`;
};

const TERMINAL = [
  { cmd: 'studio new "an idea worth building"', out: 'scoped: the problem, the people, a first version' },
  { cmd: 'npm run build', out: 'web app · api · database' },
  { cmd: 'git push origin main', out: 'deployed' },
];

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'Web app', label: 'Web apps' },
  { id: 'Website', label: 'Websites' },
  { id: 'Game', label: 'Games' },
  { id: 'Clone/UI', label: 'Clones/UI' },
];

const flagship = studioProjects.find((p) => p.featured);
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const meta = (p) => [p.kind, p.stack.slice(0, 3).join(', '), p.status].filter(Boolean).join(' · ');
const EASE = [0.23, 1, 0.32, 1];

function LinkOut({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Studio() {
  usePageMeta({
    title: 'Software Studio',
    description: `${STUDIO_NAME}: web apps, construction tech and immersive websites, built by ${PERSON_NAME}.`,
  });
  const reduce = useReducedMotionPref();
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const heroRef = useRef(null);
  usePointerVars(heroRef);

  const visible = useMemo(() => {
    const byTab = tab === 'all' ? studioProjects : studioProjects.filter((p) => p.kind === tab);
    return filterProjects(byTab, query);
  }, [tab, query]);
  const recent = visible.filter((p) => p.tier === 'recent');
  const earlier = visible.filter((p) => p.tier === 'earlier');

  return (
    <SideLayout side="studio" sections={SECTIONS} search={{ value: query, onChange: setQuery }}>
      <StoryRail chapters={COMMITS} variant="studio" />

      {/* init: the idea */}
      <section id="init" ref={heroRef} className={styles.hero} aria-labelledby="studio-title">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <p className={styles.byline}>
              <span className={styles.branch}>main</span> {STUDIO_NAME}
            </p>
            <AnimatedText as="h1" id="studio-title" text="Ideas, shipped as software." mode="scramble" delay={0.2} className={styles.heroTitle} />
            <p className={styles.heroLede}>
              An independent studio where I build web apps, construction tech and immersive websites, from first
              sketch to deployed product.
            </p>
            <div className={styles.heroActions}>
              <MagneticButton as="a" href="#contact">Have an idea? Let’s talk</MagneticButton>
              <ProgressButton
                variant="ghost"
                label="Download CV"
                runningLabel="Preparing"
                doneLabel="Downloaded"
                run={() => downloadFile(CV.studio, 'Midhun-Manoj-CV.pdf')}
              />
            </div>
          </div>
          <div className={styles.heroTerm}>
            <div className={styles.peek}>
              <Avatar side="studio" pose="studio" />
            </div>
            <Terminal lines={TERMINAL} label="Terminal: a new idea is scoped, built and deployed" />
          </div>
        </div>
      </section>

      {/* feat: flagship */}
      <div id="flagship">
        <DeviceScroll project={flagship} stage={commit('flagship')} />
      </div>

      {/* build: shipped work */}
      <section id="work" className={`container ${styles.work}`} aria-labelledby="work-title">
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.stage}>{commit('work')}</p>
            <h2 id="work-title" className={styles.h2}>Work</h2>
          </div>
          <TabGlide tabs={TABS} value={tab} onChange={setTab} layoutId="studio-tabs" label="Filter work by type" />
        </div>

        {visible.length === 0 && <EmptyResults query={query} onClear={() => setQuery('')} />}

        {recent.length > 0 && (
          <section aria-labelledby="recent-title" className={styles.group}>
            <h3 id="recent-title" className={styles.groupTitle}>Recent work</h3>
            <div className={styles.grid}>
              {recent.map((p, i) => (
                <ProjectCard
                  key={p.slug}
                  project={p}
                  variant="studio"
                  index={i}
                  size={p.featured ? 'wide' : 'default'}
                  to={`/studio/${p.slug}`}
                  meta={meta(p)}
                />
              ))}
            </div>
          </section>
        )}

        {earlier.length > 0 && (
          <section aria-labelledby="earlier-title" className={styles.group}>
            <h3 id="earlier-title" className={styles.groupTitle}>Earlier builds</h3>
            <p className={styles.groupNote}>Where it started: React apps and games from 2023–24.</p>
            <div className={`${styles.grid} ${styles.gridCompact}`}>
              {earlier.map((p, i) => (
                <ProjectCard
                  key={p.slug}
                  project={p}
                  variant="studio"
                  index={i}
                  size="compact"
                  meta={meta(p)}
                  actions={
                    <>
                      {p.links.live && <LinkOut href={p.links.live}>Live</LinkOut>}
                      {p.links.github && <LinkOut href={p.links.github}>GitHub</LinkOut>}
                    </>
                  }
                />
              ))}
            </div>
          </section>
        )}
      </section>

      {/* ci: what I build */}
      <section id="build" className={`container ${styles.build}`} aria-labelledby="build-title">
        <p className={styles.stage}>{commit('build')}</p>
        <AnimatedText as="h2" id="build-title" text="What I build" mode="scramble" start="view" className={styles.h2Big} />
        <Pipeline stages={capabilities} />
      </section>

      {/* branch: ideas */}
      <section id="ideas" className={`container ${styles.ideas}`} aria-labelledby="ideas-title">
        <div className={styles.ideasHead}>
          <div>
            <p className={styles.stage}>{commit('ideas')}</p>
            <h2 id="ideas-title" className={styles.h2}>Ideas in progress</h2>
          </div>
          <div className={styles.ideaAvatar}>
            <Avatar side="studio" pose="idea" look="up" />
          </div>
        </div>
        <ul className={styles.ideaList}>
          {ideas.map((idea, i) => (
            <motion.li
              key={idea.title}
              initial={reduce ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.45, ease: EASE, delay: i * 0.08 }}
            >
              <span className={styles.branchLine} aria-hidden="true" />
              <code className={styles.branchName}>feature/{slugify(idea.title)}</code>
              <h3>{idea.title}</h3>
              <p>{idea.body}</p>
              <span className={styles.status} data-status={idea.status}>{idea.status}</span>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* deps: stack */}
      <section id="stack" className={`container ${styles.stack}`} aria-labelledby="stack-title">
        <div className={styles.stackGrid}>
          <div>
            <p className={styles.stage}>{commit('stack')}</p>
            <h2 id="stack-title" className={styles.h2}>Stack</h2>
            <p className={styles.muted}>What the work above is built with.</p>
          </div>
          <div className={styles.code}>
            <p className={styles.codeName} aria-hidden="true">package.json</p>
            <pre aria-hidden="true">
              <code>
                <span className={styles.p}>{'{'}</span>
                {'\n  '}
                <span className={styles.k}>"name"</span>: <span className={styles.s}>"midhun-manoj-studio"</span>,
                {'\n  '}
                <span className={styles.k}>"dependencies"</span>: <span className={styles.p}>{'{'}</span>
                {Object.entries(stackGroups).map(([group, items], gi, all) => (
                  <span key={group}>
                    {'\n    '}
                    <span className={styles.k}>"{group.toLowerCase()}"</span>: [
                    {items.map((it, ii) => (
                      <span key={it}>
                        <span className={styles.s}>"{it}"</span>
                        {ii < items.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                    ]{gi < all.length - 1 ? ',' : ''}
                  </span>
                ))}
                {'\n  '}
                <span className={styles.p}>{'}'}</span>
                {'\n'}
                <span className={styles.p}>{'}'}</span>
              </code>
            </pre>
            <dl className="visually-hidden">
              {Object.entries(stackGroups).map(([group, items]) => (
                <div key={group}>
                  <dt>{group}</dt>
                  <dd>{items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* merge: the founder */}
      <section id="founder" className={`container ${styles.founder}`} aria-labelledby="founder-title">
        <div data-theme="civil" className={styles.founderCard}>
          <img src={thinking} alt={`${PERSON_NAME} looking up, deep in thought`} className={styles.founderPhoto} width="720" height="900" loading="lazy" />
          <div className={styles.founderBody}>
          <p className={styles.founderKicker}>{commit('founder')}</p>
          <h2 id="founder-title" className={styles.founderTitle}>Built by someone who works on site.</h2>
          <p className={styles.founderText}>
            By day I’m a project engineer on school and nursery projects in Dubai, {civilStats.count} so far, still learning the civil side as I go.
            That work is where ideas like <Link to={`/studio/${flagship.slug}`}>{flagship.title}</Link> come from.
          </p>
          <Link to="/civil" className={styles.founderLink}>See the civil engineering side →</Link>
          </div>
        </div>
      </section>

      <ContactSection
        title="Have an idea? Let’s talk."
        intro="Tell me what you’re trying to build. I’ll tell you honestly how I’d approach it."
        figure={<Avatar side="studio" pose="wave" />}
      />
    </SideLayout>
  );
}
