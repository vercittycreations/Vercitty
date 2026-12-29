import { useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef, useState } from 'react';
import { team, type TeamMember } from '../data/team';
import { Lines, ease } from '../animations/reveal';
import { useStill } from '../hooks/useStill';

const count = team.length;

function Portrait({ member }: { member: TeamMember }) {
  return (
    <img
      src={`/images/team/${member.portrait}-1086.webp`}
      srcSet={`/images/team/${member.portrait}-540.webp 540w, /images/team/${member.portrait}-1086.webp 1086w`}
      sizes="(min-width: 1024px) 45vw, 100vw"
      width={1086}
      height={1448}
      alt={`Portrait of ${member.name}`}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-top"
    />
  );
}

/** Each member owns an equal share of the scroll. The next portrait slides in whole while the previous one sinks into the dark, so two faces are never spliced together. */
function StagePortrait({ member, index, progress }: { member: TeamMember; index: number; progress: MotionValue<number> }) {
  const start = index / count;
  const end = start + 1 / count;
  const last = index === count - 1;
  const y = useTransform(progress, [start - 0.13, start + 0.03, end - 0.13, end + 0.03], [index === 0 ? '0%' : '101%', '0%', '0%', last ? '0%' : '-14%']);
  const opacity = useTransform(progress, [end - 0.13, end - 0.05], [1, last ? 1 : 0]);
  const scale = useTransform(progress, [start - 0.13, end], [1.12, 1]);
  return (
    <m.div style={{ y, opacity }} className="absolute inset-0 overflow-hidden will-change-transform">
      <m.div style={{ scale }} className="h-full origin-[50%_35%] will-change-transform">
        <Portrait member={member} />
      </m.div>
    </m.div>
  );
}

/**
 * Scrolling only decides who is active; the text then plays its own short animation to the end.
 * It is never tied to the scroll position or clipped, so it can't be left half revealed.
 */
function StageDetails({ member, active }: { member: TeamMember; active: boolean }) {
  const rows = [
    <h3 className="text-name">
      {member.name.split(' ').map((word) => (
        <span key={word} className="block">
          {word}
        </span>
      ))}
    </h3>,
    <p className="mt-5 text-lead font-semibold">{member.role}</p>,
    <p className="text-muted">{member.focus}</p>,
  ];
  return (
    <div data-active={active} className="absolute inset-x-0 bottom-0">
      {rows.map((row, index) => (
        <m.div
          key={index}
          initial={false}
          animate={{ opacity: active ? 1 : 0, y: active ? 0 : 36 }}
          transition={active ? { duration: 0.75, delay: 0.22 + index * 0.08, ease } : { duration: 0.2, ease: 'easeOut' }}
        >
          {row}
        </m.div>
      ))}
    </div>
  );
}

function StageProgress({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const scaleX = useTransform(progress, [index / count, (index + 1) / count], [0, 1]);
  return (
    <div className="h-px flex-1 bg-white/25">
      <m.div style={{ scaleX }} className="h-full origin-left bg-paper" />
    </div>
  );
}

/** The page scrolls normally throughout; the stage is only held in place with position: sticky */
function TeamStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // Switches halfway through the portrait change
  useMotionValueEvent(scrollYProgress, 'change', (value) => setActive(Math.max(0, Math.min(count - 1, Math.floor((value + 0.05) * count)))));
  return (
    <div ref={ref} data-team-stage style={{ height: `${count * 100 + 60}svh` }} className="relative">
      <div className="sticky top-0 h-svh min-h-[30rem] overflow-hidden">
        <div className="shell relative h-full">
          {/* The dark backing keeps the site background out of the faces while they cross-fade; the bottom melts away under the text */}
          <div className="absolute inset-x-0 top-[4rem] h-[72%] overflow-hidden bg-ink [mask-image:linear-gradient(to_top,transparent,black_33%)] lg:[mask-image:linear-gradient(to_top,transparent,black_14%)] sm:left-auto sm:right-[var(--gutter)] sm:w-[62%] lg:bottom-0 lg:right-[17%] lg:top-[5rem] lg:h-auto lg:w-[min(46%,75svh)]">
            {team.map((member, index) => (
              <StagePortrait key={member.name} member={member} index={index} progress={scrollYProgress} />
            ))}
          </div>
          <div className="absolute inset-x-[var(--gutter)] bottom-8 lg:bottom-[9vh]">
            <div className="relative h-[17rem]">
              {team.map((member, index) => (
                <StageDetails key={member.name} member={member} active={index === active} />
              ))}
            </div>
            <div aria-hidden="true" className="mt-7 flex max-w-xs gap-2 lg:mt-10">
              {team.map((member, index) => (
                <StageProgress key={member.name} index={index} progress={scrollYProgress} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StillTeam() {
  return (
    <div className="shell grid gap-10 pb-16 pt-8 md:grid-cols-3 md:gap-8">
      {team.map((member) => (
        <div key={member.name}>
          <div className="aspect-[3/4]">
            <Portrait member={member} />
          </div>
          <h3 className="mt-5 text-heading">{member.name}</h3>
          <p className="mt-1 font-semibold">{member.role}</p>
          <p className="text-muted">{member.focus}</p>
        </div>
      ))}
    </div>
  );
}

export function TeamSection() {
  const still = useStill();
  return (
    <section aria-label="Team">
      <h2 className="shell text-title pt-[clamp(3.5rem,5.6vw,6rem)]">
        <Lines lines={['Meet the team.']} />
      </h2>
      {still ? <StillTeam /> : <TeamStage />}
    </section>
  );
}
