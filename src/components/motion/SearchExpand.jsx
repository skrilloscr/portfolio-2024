import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import styles from './SearchExpand.module.css';

const OPEN = { type: 'spring', duration: 0.32, bounce: 0 };
const CLOSED_CLIP = 'inset(0px 0px 0px calc(100% - 40px) round 999px)';
const OPEN_CLIP = 'inset(0px 0px 0px 0px round 999px)';

function isTyping(el) {
  return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
}

/** An icon that expands into a search field. "/" opens it instantly; Escape clears and closes. */
export default function SearchExpand({ value, onChange, placeholder = 'Search projects' }) {
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const input = useRef(null);
  const trigger = useRef(null);
  const reduce = useReducedMotion();
  const expanded = open || value !== '';

  useEffect(() => {
    function onKey(e) {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
      e.preventDefault();
      setInstant(true); // keyboard-initiated: no animation
      setOpen(true);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  function close() {
    onChange('');
    setOpen(false);
    setInstant(false);
    requestAnimationFrame(() => trigger.current?.focus());
  }

  if (!expanded) {
    return (
      <button
        ref={trigger}
        type="button"
        className={styles.icon}
        aria-label={placeholder}
        onClick={() => {
          setInstant(false);
          setOpen(true);
        }}
      >
        <SearchIcon />
        <kbd className={styles.kbd} aria-hidden="true">/</kbd>
      </button>
    );
  }

  return (
    <motion.div
      className={styles.field}
      initial={instant || reduce ? false : { clipPath: CLOSED_CLIP }}
      animate={{ clipPath: OPEN_CLIP }}
      transition={OPEN}
    >
      <SearchIcon />
      <input
        ref={input}
        type="search"
        className={styles.input}
        placeholder={placeholder}
        aria-label={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            close();
          }
        }}
        onBlur={() => {
          if (!value) {
            setOpen(false);
            setInstant(false);
          }
        }}
      />
    </motion.div>
  );
}

function SearchIcon() {
  return (
    <svg className={styles.glyph} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
