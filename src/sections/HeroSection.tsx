import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Lines, Reveal } from '../animations/reveal';
import { Photo } from '../components/Photo';
import { useStill } from '../hooks/useStill';

/**
 * Fills exactly the space under the navbar. Text and buttons keep their natural height and the
 * photographs take whatever is left, so both buttons stay on the first screen at any size.
 */
export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const back = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const front = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section id="hero" ref={ref} className="relative">
      <div className="shell flex h-[calc(100svh-4.5rem)] min-h-[29rem] flex-col pb-6 pt-3 lg:h-[calc(100svh-5rem)] lg:pb-[5svh] lg:pt-[5svh]">
        <h1 className="text-headline relative z-10">
          <Lines
            lines={[
              <>We design</>,
              <span className="pl-[0.9em] lg:pl-[1.55em]">and build</span>,
              <span className="font-sans text-[0.72em] font-medium tracking-[-0.055em]">digital experiences</span>,
              <span className="pl-[0.9em] italic lg:pl-[2.9em]">that matter.</span>,
            ]}
          />
        </h1>

        {/* Phones: both photographs share the flexible space between headline and text. Desktop: they are placed against the whole hero. */}
        <div className="relative -mr-[var(--gutter)] mt-3 min-h-0 flex-1 lg:static lg:m-0 lg:flex-none">
          <m.div style={still ? undefined : { y: back }} className="absolute inset-y-0 left-[26%] right-0 lg:bottom-0 lg:left-auto lg:top-0 lg:w-[39%]">
            <Photo name="hero-architecture" priority sizes="(min-width: 1024px) 39vw, 74vw" className="h-full" position="50% 35%" />
          </m.div>
          <m.div
            style={still ? undefined : { y: front }}
            className="absolute bottom-[8%] left-0 h-[58%] w-[48%] lg:bottom-[5svh] lg:left-auto lg:right-[30%] lg:aspect-[4/3] lg:h-[min(34svh,23vw)] lg:w-auto"
          >
            <Photo name="hero-sketch" priority sizes="(min-width: 1024px) 31vw, 48vw" className="h-full ring-[8px] ring-ink lg:ring-[14px]" />
          </m.div>
        </div>

        <Reveal delay={0.3} className="relative z-10 mt-5 lg:mt-auto lg:w-[34%]">
          <p className="max-w-[38ch] text-lead">An independent digital studio building websites, applications and software for ambitious businesses.</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-2 lg:mt-6">
            <Link to="/work" className="btn btn-primary">
              Explore Our Work
            </Link>
            <Link to="/#contact" className="inline-flex min-h-11 items-center font-semibold">
              <span className="underline-rest">Let's Talk</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
