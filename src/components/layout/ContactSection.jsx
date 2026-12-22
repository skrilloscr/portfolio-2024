import { CONTACTS, EMAIL, PERSON_NAME } from '../../data/site';
import ProgressButton from '../motion/ProgressButton';
import portrait from '../../assets/photos/portrait.webp';
import styles from './ContactSection.module.css';

/** Contact block shared by both sides; copy differs per side. */
export default function ContactSection({ title, intro, eyebrow = 'Contact', figure }) {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className="container">
        <p className={`mono ${styles.eyebrow}`}>{eyebrow}</p>
        <div className={styles.grid}>
          <div>
            {figure ? (
              <div className={styles.figure}>{figure}</div>
            ) : (
              <img src={portrait} alt={`${PERSON_NAME}, smiling`} className={styles.portrait} width="620" height="620" loading="lazy" />
            )}
            <h2 id="contact-title" className={styles.title}>{title}</h2>
            <p className={styles.intro}>{intro}</p>
          </div>
          <ul className={styles.list}>
            <li>
              <span className="mono">Email</span>
              <a href={CONTACTS.email}>{EMAIL}</a>
              <ProgressButton
                variant="ghost"
                label="Copy email"
                runningLabel="Copying"
                doneLabel="Copied"
                run={() => navigator.clipboard.writeText(EMAIL)}
              />
            </li>
            <li>
              <span className="mono">LinkedIn</span>
              <a href={CONTACTS.linkedin} target="_blank" rel="noreferrer">LinkedIn profile ↗</a>
            </li>
            <li>
              <span className="mono">WhatsApp</span>
              <a href={CONTACTS.whatsapp} target="_blank" rel="noreferrer">Message on WhatsApp ↗</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
