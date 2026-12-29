import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { Lines, Reveal } from '../animations/reveal';
import { useStill } from '../hooks/useStill';

/** The frame opens outwards as it arrives while the photograph drifts and eases out of a slight zoom */
function GroupPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress: entry } = useScroll({ target: ref, offset: ['start end', 'start 0.45'] });
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const clipPath = useTransform(entry, [0, 1], ['inset(14% 10% 0% 10%)', 'inset(0% 0% 0% 0%)']);
  const scale = useTransform(entry, [0, 1], [1.18, 1.07]);
  const y = useTransform(pass, [0, 1], ['-2.5%', '2.5%']);

  return (
    <div ref={ref}>
      <m.div style={still ? undefined : { clipPath }} className="aspect-[4/3] w-full overflow-hidden lg:max-h-[calc(100svh-10rem)]">
        <m.div style={still ? undefined : { scale, y }} className="h-full">
          <img
            src="/images/team/group-1448.webp"
            srcSet="/images/team/group-720.webp 720w, /images/team/group-1448.webp 1448w"
            sizes="(min-width: 1024px) 55vw, 92vw"
            width={1448}
            height={1086}
            alt="The Vercitty Creations team standing together in a vaulted corridor"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[50%_62%]"
          />
        </m.div>
      </m.div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section className="section">
      {/* Phones: heading, photograph, text. Desktop: heading and text on the left, photograph on the right. */}
      <div className="shell grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] xl:gap-x-16">
        <h2 className="text-title lg:col-span-5 lg:row-start-2">
          <Lines
            lines={[
              'A small studio',
              <span className="italic">that designs it,</span>,
              <span className="font-sans text-[0.84em] font-medium tracking-[-0.045em]">then builds it.</span>,
            ]}
          />
        </h2>
        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-4 lg:row-start-1">
          <GroupPhoto />
        </div>
        <Reveal delay={0.15} className="lg:col-span-5 lg:row-start-3">
          <p className="max-w-[46ch] text-lead">
            Vercitty Creations is a digital development and creative studio. We make websites, web applications and business software, along with the branding and video that go
            with them.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
