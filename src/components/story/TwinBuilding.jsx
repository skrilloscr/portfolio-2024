import styles from './TwinBuilding.module.css';

// One school elevation, in 640 x 470 drawing units. Both variants draw exactly this,
// at the same place, so the landing seam can x-ray from one to the other.
const WINDOWS_UP = [85, 155, 225, 295, 365];
const WINDOWS_DOWN = [85, 155, 295, 365];
const BUILDING = [
  ['line', { x1: 0, y1: 420, x2: 640, y2: 420 }],
  ['rect', { x: 60, y: 170, width: 380, height: 250 }],
  ['rect', { x: 50, y: 160, width: 400, height: 10 }],
  ['line', { x1: 60, y1: 295, x2: 440, y2: 295 }],
  ['rect', { x: 440, y: 250, width: 150, height: 170 }],
  ['rect', { x: 434, y: 242, width: 162, height: 8 }],
  ...WINDOWS_UP.map((x) => ['rect', { x, y: 200, width: 50, height: 60, 'data-small': '' }]),
  ...WINDOWS_DOWN.map((x) => ['rect', { x, y: 320, width: 50, height: 60, 'data-small': '' }]),
  ['rect', { x: 228, y: 330, width: 44, height: 90 }],
  ['line', { x1: 205, y1: 320, x2: 295, y2: 320 }],
  ...[462, 527].map((x) => ['rect', { x, y: 290, width: 42, height: 56, 'data-small': '' }]),
  ['line', { x1: 615, y1: 180, x2: 615, y2: 420 }],
  ['rect', { x: 615, y: 180, width: 26, height: 16, 'data-small': '' }],
];

const GRID = [
  ['A', 60],
  ['B', 250],
  ['C', 440],
  ['D', 590],
];
const NODES = [
  [60, 170], [440, 170], [60, 420], [440, 295], [60, 295],
  [440, 250], [590, 250], [590, 420], [250, 420],
];

/**
 * The same school, as an ink elevation (`drawing`, civil) or as a software wireframe (`wireframe`, studio).
 * Decorative: the strokes draw themselves in on load unless the visitor prefers reduced motion (CSS only).
 */
export default function TwinBuilding({ variant = 'drawing', className = '' }) {
  const drawing = variant === 'drawing';
  return (
    <div className={`${styles.root} ${styles[variant]} ${className}`} data-variant={variant} aria-hidden="true">
      <svg viewBox="-20 60 680 420" overflow="visible">
        {drawing ? (
          <g data-part="grid" className={styles.extra}>
            {GRID.map(([label, x]) => (
              <g key={label}>
                <line x1={x} y1={114} x2={x} y2={436} className={styles.gridLine} />
                <circle cx={x} cy={98} r={16} />
                <text x={x} y={104} textAnchor="middle" className={styles.bubble}>
                  {label}
                </text>
              </g>
            ))}
            <line x1={60} y1={140} x2={590} y2={140} />
            {[60, 590].map((x) => (
              <line key={x} x1={x - 6} y1={146} x2={x + 6} y2={134} />
            ))}
            <text x={325} y={132} textAnchor="middle">
              24 600
            </text>
            <rect x={0} y={421} width={640} height={18} fill="url(#hatch)" stroke="none" />
            <defs>
              <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="10" />
              </pattern>
            </defs>
          </g>
        ) : (
          <g data-part="code" className={styles.extra}>
            {NODES.map(([x, y]) => (
              <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width={8} height={8} className={styles.node} />
            ))}
            <text x={60} y={150}>{'<Block floors={2} />'}</text>
            <text x={456} y={230}>{'<Wing />'}</text>
            <text x={330} y={446}>{'status: "handed over" ✓'}</text>
            <rect x={-20} y={160} width={680} height={2} className={styles.scan} />
          </g>
        )}
        <g data-part="building" className={styles.building}>
          {BUILDING.map(([Tag, props], i) => (
            <Tag key={i} {...props} pathLength={1} style={{ '--i': i }} />
          ))}
        </g>
        <text x={0} y={474} className={styles.caption}>
          {drawing ? 'Elevation A · as drawn · 1:200' : 'school.tsx · as shipped'}
        </text>
      </svg>
    </div>
  );
}
