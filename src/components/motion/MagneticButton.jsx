import { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { useFinePointer } from '../../lib/useFinePointer';
import styles from './MagneticButton.module.css';

const MotionLink = motion.create(Link);
// Decorative pointer tracking: a soft spring so it trails the cursor and settles without bounce.
const SPRING = { stiffness: 260, damping: 22, mass: 0.5 };

/**
 * A button or link that leans toward the pointer.
 * Props: as ('button' | 'a'), to (internal route), href, strength (0..1), variant ('solid' | 'ghost').
 */
export default function MagneticButton({
  as = 'button',
  to,
  href,
  strength = 0.3,
  variant = 'solid',
  className = '',
  children,
  ...rest
}) {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);
  const lx = useTransform(sx, (v) => v * 0.5);
  const ly = useTransform(sy, (v) => v * 0.5);

  const cls = `${styles.button} ${styles[variant] || ''} ${className}`.trim();
  const label = <span className={styles.label}>{children}</span>;

  if (!fine || reduce) {
    if (to) return <Link to={to} className={cls} {...rest}>{label}</Link>;
    if (as === 'a') return <a href={href} className={cls} {...rest}>{label}</a>;
    return <button type="button" className={cls} {...rest}>{label}</button>;
  }

  function onPointerMove(e) {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }
  function onPointerLeave() {
    x.set(0);
    y.set(0);
  }

  const shared = {
    ref,
    className: cls,
    style: { x: sx, y: sy },
    onPointerMove,
    onPointerLeave,
    ...rest,
  };
  const inner = (
    <motion.span className={styles.label} style={{ x: lx, y: ly }}>
      {children}
    </motion.span>
  );

  if (to) return <MotionLink to={to} {...shared}>{inner}</MotionLink>;
  if (as === 'a') return <motion.a href={href} {...shared}>{inner}</motion.a>;
  return <motion.button type="button" {...shared}>{inner}</motion.button>;
}
