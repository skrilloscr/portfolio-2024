import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useReducedMotionPref } from '../../lib/useFinePointer';
import styles from './AnimatedText.module.css';

const GLYPHS = '#/\\<>-_=+*[]{}01';
const EASE = [0.23, 1, 0.32, 1];

/**
 * Kinetic headline. Screen readers get the plain text once; the animated letters are aria-hidden.
 * mode: 'rise' (letters lift into place, like courses being laid), 'scramble' (decodes left to right)
 * or 'type' (typed out with a caret). start: 'mount' or 'view' (when scrolled into view).
 */
export default function AnimatedText({ as: Tag = 'span', text, mode = 'rise', start = 'mount', delay = 0, className = '', id, onDone }) {
  const reduce = useReducedMotionPref();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const go = start === 'mount' || inView;

  return (
    <Tag ref={ref} id={id} className={`${styles.root} ${className}`}>
      <span className="visually-hidden">{text}</span>
      {mode === 'rise' ? (
        <Rise text={text} go={go} reduce={reduce} delay={delay} />
      ) : (
        <Sequence text={text} go={go} reduce={reduce} delay={delay} mode={mode} onDone={onDone} />
      )}
    </Tag>
  );
}

function Rise({ text, go, reduce, delay }) {
  let n = 0;
  return (
    <span aria-hidden="true">
      {text.split(' ').map((word, wi, all) => (
        <span key={wi}>
          <span data-word className={styles.word}>
            {[...word].map((ch, ci) => {
              const i = n++;
              return (
                <motion.span
                  key={ci}
                  className={styles.letter}
                  initial={reduce ? false : { y: '105%', rotate: 6, opacity: 0 }}
                  animate={go ? { y: '0%', rotate: 0, opacity: 1 } : undefined}
                  transition={{ duration: 0.7, ease: EASE, delay: delay + i * 0.022 }}
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
          {wi < all.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  );
}

/** Scramble and type share a timer that walks a cursor through the text. */
function Sequence({ text, go, reduce, delay, mode, onDone }) {
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const [shown, setShown] = useState(() => (reduce ? text : mode === 'type' ? '' : scramble(text, 0)));
  const [done, setDone] = useState(Boolean(reduce));

  useEffect(() => {
    if (reduce) {
      setShown(text);
      setDone(true);
      doneRef.current?.();
      return undefined;
    }
    if (!go) return undefined;
    const step = mode === 'type' ? 42 : 28;
    let i = 0;
    let timer;
    const tick = () => {
      i += mode === 'type' ? 1 : 0.5;
      const cut = Math.floor(i);
      setShown(mode === 'type' ? text.slice(0, cut) : text.slice(0, cut) + scramble(text, cut));
      if (cut >= text.length) {
        setShown(text);
        setDone(true);
        doneRef.current?.();
        return;
      }
      timer = setTimeout(tick, step);
    };
    timer = setTimeout(tick, delay * 1000);
    return () => clearTimeout(timer);
  }, [go, reduce, text, mode, delay]);

  return (
    <span aria-hidden="true" className={mode === 'type' && !done ? styles.typing : undefined}>
      {shown}
    </span>
  );
}

function scramble(text, from) {
  let out = '';
  for (let i = from; i < text.length; i++) {
    const ch = text[i];
    out += ch === ' ' ? ' ' : GLYPHS[(i * 7 + Math.floor(Math.random() * GLYPHS.length)) % GLYPHS.length];
  }
  return out;
}
