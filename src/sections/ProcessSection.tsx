import { useMotionValueEvent, useScroll } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef, useState } from 'react';
import { Lines, ease } from '../animations/reveal';
import { useStill } from '../hooks/useStill';

const steps = [
  { title: 'Discovery', text: 'We learn what the business needs and who will use the result.' },
  { title: 'Strategy and Design', text: 'We plan the structure, then design the screens for your approval.' },
  { title: 'Development', text: 'We build in stages you can open and try as they are finished.' },
  { title: 'Testing and Refinement', text: 'We check it on real devices and fix what gets in the way.' },
  { title: 'Launch and Support', text: 'We put it live, hand it over properly and stay reachable.' },
];

/** Height of the sticky navbar plus breathing room above and below the content */
const reserved = 68 + 32;

/**
 * The section holds still (position: sticky, normal scrolling) while steps 1 to 5 appear one after another in
 * their final places. Scrolling only sets how many are shown, so a step is never left half revealed, and it all
 * runs backwards on the way up. If the content is taller than the screen it simply scrolls, revealing as it goes.
 */
export function ProcessSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const still = useStill();
  const [fits, setFits] = useState(true);
  const [shown, setShown] = useState(1);
  const pinned = fits && !still;

  useEffect(() => {
    const measure = () => setFits(contentRef.current!.offsetHeight + reserved <= window.innerHeight);
    const observer = new ResizeObserver(measure);
    observer.observe(contentRef.current!);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress: held } = useScroll({ target: stageRef, offset: ['start start', 'end end'] });
  const { scrollYProgress: passing } = useScroll({ target: contentRef, offset: ['start 0.7', 'end 0.9'] });
  // Step 5 arrives at about 80%, leaving a moment with everything in view before the section moves on
  const update = (progress: number) => setShown(Math.min(steps.length, 1 + Math.floor(progress * 5)));
  useMotionValueEvent(held, 'change', (progress) => pinned && update(progress));
  useMotionValueEvent(passing, 'change', (progress) => !pinned && update(progress));

  return (
    <section aria-labelledby="process-title" className="bg-ink/20">
      <div ref={stageRef} className={pinned ? 'h-[210svh]' : 'section'}>
        <div className={pinned ? 'sticky top-0 flex h-svh items-center pt-[68px]' : ''}>
          <div ref={contentRef} className="shell grid gap-x-12 gap-y-6 lg:grid-cols-12 xl:gap-x-16">
            <h2 id="process-title" className="text-title lg:col-span-5">
              <Lines lines={['From first', <span className="italic">call to launch</span>]} />
            </h2>
            <ol className="lg:col-span-6 lg:col-start-7">
              {steps.map(({ title, text }, index) => {
                const visible = still || index < shown;
                return (
                  <li key={title} data-shown={visible} className="relative pb-4 pl-6 last:pb-0 lg:pb-7 lg:pl-10">
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-line">
                      <m.span initial={false} animate={{ scaleY: visible ? 1 : 0 }} transition={{ duration: 0.7, ease }} className="block h-full origin-top bg-paper" />
                    </span>
                    <m.div
                      initial={false}
                      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 18 }}
                      transition={{ duration: visible ? 0.7 : 0.3, delay: visible ? 0.1 : 0, ease }}
                      className="grid grid-cols-[1.75rem_1fr] items-baseline lg:grid-cols-[3rem_1fr]"
                    >
                      <span aria-hidden="true" className="font-display text-[1.375rem] italic text-muted">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="text-[1.375rem] leading-tight tracking-[-0.02em] lg:text-heading">{title}</h3>
                        <p className="mt-0.5 text-[0.9375rem] leading-snug text-muted lg:mt-1 lg:text-base">{text}</p>
                      </div>
                    </m.div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
