import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { ease } from '../animations/reveal';
import { photoSource, photos, type PhotoName } from '../data/photos';
import { useStill } from '../hooks/useStill';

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
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const { width, height, alt } = photos[name];

  return (
    // The outer frame is what gets observed, because the masked layer starts fully clipped
    <m.div ref={ref} className={`relative overflow-hidden ${className}`} initial={still ? false : 'hidden'} whileInView="shown" viewport={{ once: true, amount: priority ? 0 : 0.2 }}>
      <m.div
        className="absolute inset-0"
        variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration: 1.4, ease }}
      >
        <m.div className="absolute inset-x-0 -inset-y-[8%]" style={still ? undefined : { y }}>
          <m.img
            {...photoSource(name)}
            sizes={sizes}
            width={width}
            height={height}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            // Lowercase because React 18 doesn't know this attribute
            {...(priority && { fetchpriority: 'high' })}
            decoding="async"
            variants={{ hidden: { scale: 1.18 }, shown: { scale: 1 } }}
            transition={{ duration: 1.9, ease }}
            style={{ objectPosition: position }}
            className="h-full w-full object-cover"
          />
        </m.div>
      </m.div>
    </m.div>
  );
}
