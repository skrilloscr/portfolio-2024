import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { useFinePointer } from '../../lib/useFinePointer';

const BASE_DEG = 6;
const MAX_DEG = 8;
const SPRING = { stiffness: 220, damping: 20, mass: 0.6 };
const clamp = (v, m) => Math.max(-m, Math.min(m, v));

/** Tilts toward the pointer; faster pointer movement tilts further (up to MAX_DEG). */
export default function TiltCard({ children, className = '' }) {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const last = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, SPRING);
  const sry = useSpring(ry, SPRING);

  if (!fine || reduce) return <div className={className}>{children}</div>;

  function onPointerMove(e) {
    const r = ref.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    const now = performance.now();
    let speed = 0;
    if (last.current) {
      const dt = Math.max(now - last.current.t, 1) / 1000;
      speed = Math.hypot(e.clientX - last.current.x, e.clientY - last.current.y) / dt;
    }
    last.current = { x: e.clientX, y: e.clientY, t: now };
    const factor = 1 + Math.min(speed / 1500, 0.6);
    ry.set(clamp(nx * 2 * BASE_DEG * factor, MAX_DEG));
    rx.set(clamp(-ny * 2 * BASE_DEG * factor, MAX_DEG));
  }

  function onPointerLeave() {
    last.current = null;
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </motion.div>
  );
}
