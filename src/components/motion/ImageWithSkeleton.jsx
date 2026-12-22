import { useEffect, useRef, useState } from 'react';
import Placeholder from './Placeholder';
import styles from './ImageWithSkeleton.module.css';

/**
 * Reserves its aspect ratio, shimmers until the image loads, then hands off to the image
 * with a short fade and settle. A missing or broken src shows a Placeholder.
 * `position` (an object-position value) picks which part survives when the frame crops.
 */
export default function ImageWithSkeleton({ src, alt, ratio = '4 / 3', variant = 'civil', className = '', placeholderLabel, position }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const img = useRef(null);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
    if (img.current?.complete && img.current.naturalWidth > 0) setLoaded(true);
  }, [src]);

  return (
    <div className={`${styles.frame} ${styles[variant]} ${className}`} style={{ aspectRatio: ratio }}>
      {!src || failed ? (
        <Placeholder variant={variant} label={placeholderLabel} />
      ) : (
        <>
          {!loaded && <span data-testid="skeleton" className={styles.skeleton} aria-hidden="true" />}
          <img
            ref={img}
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className={`${styles.img} ${loaded ? styles.loaded : ''}`}
            style={position ? { objectPosition: position } : undefined}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
          />
        </>
      )}
    </div>
  );
}
