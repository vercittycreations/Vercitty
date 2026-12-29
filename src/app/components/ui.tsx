import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { photos, type PhotoName } from '../data/photos';

export const ease = [0.22, 1, 0.36, 1] as const;

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={`h-3 w-3 shrink-0 ${className}`} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M2 12 12 2M4 2h8v8" />
    </svg>
  );
}

/** Slides content up into place the first time it is scrolled into view */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Heading text that rises line by line from behind a mask. Each entry in `lines` stays on its own row. */
export function Lines({ lines, delay = 0 }: { lines: ReactNode[]; delay?: number }) {
  return (
    <motion.span className="block" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.11, delayChildren: delay }}>
      {lines.map((line, index) => (
        <span key={index} className="line-mask">
          <motion.span className="block" variants={{ hidden: { y: '150%' }, shown: { y: '0%' } }} transition={{ duration: 1.15, ease }}>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

interface PhotoProps {
  name: PhotoName;
  sizes: string;
  /** Sets the shape of the frame, e.g. an aspect ratio */
  className: string;
  position?: string;
  /** Above the fold: load first and uncover straight away */
  priority?: boolean;
}

/** An editorial photograph that uncovers as it arrives, then drifts slowly inside its frame while the page scrolls */
export function Photo({ name, sizes, className, position, priority }: PhotoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const { width, height, alt } = photos[name];
  const src = (size: number) => `/images/editorial/${name}-${size}.webp`;

  return (
    // The outer frame is what gets observed, because the masked layer starts fully clipped
    <motion.div ref={ref} className={`relative overflow-hidden ${className}`} initial={still ? false : 'hidden'} whileInView="shown" viewport={{ once: true, amount: priority ? 0 : 0.2 }}>
      <motion.div
        className="absolute inset-0"
        variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration: 1.4, ease }}
      >
        <motion.div className="absolute inset-x-0 -inset-y-[8%]" style={still ? undefined : { y }}>
          <motion.img
            src={src(1200)}
            srcSet={[640, 1200, 1800].map((size) => `${src(size)} ${size}w`).join(', ')}
            sizes={sizes}
            width={width}
            height={height}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            variants={{ hidden: { scale: 1.18 }, shown: { scale: 1 } }}
            transition={{ duration: 1.9, ease }}
            style={{ objectPosition: position }}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
