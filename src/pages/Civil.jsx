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
import BuildSequence from '../components/story/BuildSequence';
import Avatar from '../components/story/Avatar';
import { civilProjects, civilStats, civilSkills, civilCategories, civilApproach } from '../data/civil';
import { studioProjects } from '../data/studio';
import { PERSON_NAME, ROLE, CV, SHOW_CIVIL_CV } from '../data/site';
import { filterProjects } from '../lib/filterProjects';
import { usePageMeta } from '../lib/usePageMeta';
import { usePointerVars } from '../lib/usePointerVars';
import { useReducedMotionPref } from '../lib/useFinePointer';
import { downloadFile } from '../lib/downloadFile';
import smiling from '../assets/photos/smiling.webp';
import styles from './Civil.module.css';

const SECTIONS = [
  { id: 'projects', label: 'Projects' },
  { id: 'approach', label: 'Approach' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

// The page reads as a site programme, one stage per section.
const STAGES = [
  { id: 'survey', label: 'Survey' },
  { id: 'programme', label: 'Programme' },
  { id: 'projects', label: 'Structure' },
  { id: 'fit-out', label: 'Fit-out' },
  { id: 'approach', label: 'Method' },
  { id: 'about', label: 'Handover' },
];
const stageLabel = (id) => {
  const i = STAGES.findIndex((s) => s.id === id);
  return `Stage ${String(i + 1).padStart(2, '0')} · ${STAGES[i].label}`;
};

const TABS = [{ id: 'all', label: 'All' }, ...civilCategories.map((c) => ({ id: c, label: c }))];
const spotlight = civilProjects.find((p) => p.slug === 'premium-nursery-fit-out');
const sitepilot = studioProjects.find((p) => p.slug === 'sitepilot-ai');
// Ordered by start, like a programme; durations to scale.
const record = [...civilProjects].sort((a, b) => b.durationDays - a.durationDays);
const RULER = Array.from({ length: Math.floor(civilStats.maxDays / 10) + 1 }, (_, i) => i * 10);
const EASE = [0.23, 1, 0.32, 1];

export default function Civil() {
  usePageMeta({
    title: 'Civil Engineering',
    description: `${PERSON_NAME}, ${ROLE.toLowerCase()} working on school and nursery renovations, fit-outs and systems work in Dubai.`,
  });
  const reduce = useReducedMotionPref();
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const heroRef = useRef(null);
  usePointerVars(heroRef);

  const visible = useMemo(() => {
    const byTab = tab === 'all' ? civilProjects : civilProjects.filter((p) => p.category === tab);
    return filterProjects(byTab, query);
  }, [tab, query]);

  return (
    <SideLayout side="civil" sections={SECTIONS} search={{ value: query, onChange: setQuery }}>
      <StoryRail chapters={STAGES} variant="civil" />

      {/* Stage 01 · Survey: who, what, where */}
      <section id="survey" ref={heroRef} className={styles.hero} aria-labelledby="civil-title">
        <div className={styles.survey} aria-hidden="true">
          <span className={styles.crossX} />
          <span className={styles.crossY} />
          <span className={styles.readout}>SET-OUT POINT</span>
        </div>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroAvatar}>
            <Avatar side="civil" />
          </div>
          <p className={styles.byline}>
            <span>{stageLabel('survey')}</span>
            <span aria-hidden="true">25.20° N · 55.27° E</span>
          </p>
          <AnimatedText as="h1" id="civil-title" text="Education spaces, delivered on tight timelines." mode="rise" className={styles.heroTitle} />
          <div className={styles.heroFoot}>
            <p className={styles.heroLede}>
              {PERSON_NAME}, {ROLE.toLowerCase()} at an educational architecture firm in Dubai. I came from
              electronics, not civil, and every site teaches me something new. I work on renovations, fit-outs and
              systems upgrades for schools and nurseries, from approvals to handover, often while the school stays
              open.
            </p>
            <div className={styles.heroActions}>
              <MagneticButton as="a" href="#projects">See the projects</MagneticButton>
              <MagneticButton as="a" href="#contact" variant="ghost">Contact</MagneticButton>
              {SHOW_CIVIL_CV && CV.civil && (
                <ProgressButton
                  variant="ghost"
                  label="Download CV"
                  runningLabel="Preparing"
                  doneLabel="Downloaded"
                  run={() => downloadFile(CV.civil, 'Midhun-Manoj-Civil-CV.pdf')}
                />
              )}
            </div>
          </div>
          {/* A dimension line across the page: the whole record at a glance. */}
          <div className={styles.dimension} aria-hidden="true">
            <motion.span
              className={styles.dimLine}
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
            />
            <span className={styles.dimText}>
              {civilStats.count} projects · {civilStats.minDays}–{civilStats.maxDays} days each · schools & nurseries
            </span>
          </div>
        </div>
      </section>

      {/* Stage 02 · Programme: every job drawn to scale */}
      <section id="programme" className={`container ${styles.record}`} aria-labelledby="record-title">
        <div className={styles.recordHead}>
          <p className={styles.stage}>{stageLabel('programme')}</p>
          <h2 id="record-title" className={styles.h2}>
            {civilStats.count} projects, {civilStats.minDays} to {civilStats.maxDays} days each.
          </h2>
          <p className={styles.muted}>Each bar is one project, drawn to scale by working duration.</p>
        </div>
        <div className={styles.gantt}>
          <div className={styles.ruler} aria-hidden="true">
            {RULER.map((d) => (
              <span key={d} style={{ left: `${(d / civilStats.maxDays) * 100}%` }}>
                {d === 0 ? 'Day 0' : d}
              </span>
            ))}
          </div>
          <ul className={styles.bars} aria-label="Delivery record">
            {record.map((p, i) => (
              <li key={p.slug} className={styles.barRow}>
                <Link to={`/civil/${p.slug}`} className={styles.barLabel}>
                  <span className={styles.barCat}>{p.category}</span>
                  {p.title}
                </Link>
                <div className={styles.barTrack}>
                  <motion.span
                    className={styles.bar}
                    style={{ width: `${(p.durationDays / civilStats.maxDays) * 100}%` }}
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                    transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }}
                  >
                    <span className={styles.barDays} data-inside={p.durationDays / civilStats.maxDays > 0.8 || undefined}>{p.durationDays} days</span>
                  </motion.span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stage 03 · Structure: the projects */}
      <section id="projects" className={`container ${styles.projects}`} aria-labelledby="projects-title">
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.stage}>{stageLabel('projects')}</p>
            <h2 id="projects-title" className={styles.h2}>Projects</h2>
          </div>
          <TabGlide tabs={TABS} value={tab} onChange={setTab} layoutId="civil-tabs" label="Filter projects by type" />
        </div>
        <div className={styles.grid}>
          {visible.length === 0 ? (
            <EmptyResults query={query} onClear={() => setQuery('')} />
          ) : (
            visible.map((p, i) => (
              <ProjectCard
                key={p.slug}
                project={p}
                variant="civil"
                index={i}
                to={`/civil/${p.slug}`}
                meta={[p.client, `${p.durationDays} days`, p.year].filter(Boolean).join(' · ')}
              />
            ))
          )}
        </div>
      </section>

      {/* Stage 04 · Fit-out: the nursery, built as you scroll */}
      <div id="fit-out">
        <BuildSequence project={spotlight} stage={stageLabel('fit-out')} />
      </div>

      {/* Stage 05 · Method */}
      <section id="approach" className={`container ${styles.approach}`} aria-labelledby="approach-title">
        <p className={styles.stage}>{stageLabel('approach')}</p>
        <AnimatedText as="h2" id="approach-title" text="What site work is teaching me" mode="rise" start="view" className={styles.h2Big} />
        <ol className={styles.steps}>
          {civilApproach.map((a, i) => (
            <motion.li
              key={a.title}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.07 }}
            >
              <span className={styles.stepNo} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* Stage 06 · Handover: about, as a drawing title block */}
      <section id="about" className={`container ${styles.about}`} aria-labelledby="about-title">
        <p className={styles.stage}>{stageLabel('about')}</p>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutText}>
            <h2 id="about-title" className={styles.h2}>About</h2>
            <p>
              I’m a {ROLE.toLowerCase()} at an educational architecture firm in Dubai. I didn’t study civil
              engineering, so I’m learning it on the job, one site at a time. Day to day I coordinate the trades,
              help keep the programme on track, follow approvals and inspections through, and keep schools and
              nurseries safe while the work happens around them.
            </p>
            <p className={styles.muted}>
              My degree is a B.Sc. in Electronics. It helps on the systems side (CCTV rooms, lighting and power);
              the rest I’m picking up from the people I work with and from every job. Still learning, and trying to
              be a little better each day.
            </p>
            <h3 className={styles.h3}>Skills & tools</h3>
            <ul className={styles.toolList}>
              {civilSkills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className={styles.sheet}>
            <img src={smiling} alt={`${PERSON_NAME}, smiling, leaning on a table outdoors`} className={styles.portrait} width="600" height="750" loading="lazy" />
            <ul className={styles.titleBlock} aria-label="Drawing title block">
              <li className={styles.tbWide}>
                <span>Name</span>
                <strong>{PERSON_NAME}</strong>
              </li>
              <li>
                <span>Role</span>
                <strong>{ROLE}</strong>
              </li>
              <li>
                <span>Based</span>
                <strong>Dubai, UAE</strong>
              </li>
              <li>
                <span>Sector</span>
                <strong>Education</strong>
              </li>
              <li>
                <span>Background</span>
                <strong>B.Sc. Electronics</strong>
              </li>
              <li>
                <span>Sheet</span>
                <strong>A-01</strong>
              </li>
              <li>
                <span>Revision</span>
                <strong>Still learning</strong>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Bridge to the studio */}
      <section className={`container ${styles.bridge}`} aria-labelledby="bridge-title">
        <div data-theme="studio" className={styles.bridgeCard}>
          <p className={styles.bridgeKicker}>Also building</p>
          <h2 id="bridge-title" className={styles.bridgeTitle}>
            Software for the job I do: <Link to="/studio/sitepilot-ai">{sitepilot.title}</Link>
          </h2>
          <p className={styles.bridgeText}>{sitepilot.summary}</p>
          <MagneticButton to="/studio">Visit the studio</MagneticButton>
        </div>
      </section>

      <ContactSection
        title="Have a school or nursery project coming up?"
        intro="I’m happy to talk about renovations, fit-outs and systems work in Dubai, and always glad to learn from people who’ve done it longer."
        figure={<Avatar side="civil" pose="handover" />}
      />
    </SideLayout>
  );
}
