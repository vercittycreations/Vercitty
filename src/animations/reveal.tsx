import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

export const ease = [0.22, 1, 0.36, 1] as const;

/** Slides content up into place the first time it is scrolled into view */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </m.div>
  );
}

/** Heading text that rises line by line from behind a mask. Each entry in `lines` stays on its own row. */
export function Lines({ lines, delay = 0 }: { lines: ReactNode[]; delay?: number }) {
  return (
    <m.span className="block" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.11, delayChildren: delay }}>
      {lines.map((line, index) => (
        <span key={index} className="line-mask">
          <m.span className="block" variants={{ hidden: { y: '150%' }, shown: { y: '0%' } }} transition={{ duration: 1.15, ease }}>
            {line}{' '}
          </m.span>
        </span>
      ))}
    </m.span>
  );
}
