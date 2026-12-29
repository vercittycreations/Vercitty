import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { PhotoName } from '../data/photos';
import { photos } from '../data/photos';
import { Arrow, Lines, Reveal, ease } from './ui';

const services: { title: string; description: string; photo: PhotoName }[] = [
  { title: 'Website Development', description: 'Fast, responsive websites your team can update without calling a developer.', photo: 'laptop' },
  { title: 'Custom Software Development', description: 'Internal tools shaped around how your business already works, from stock to staff.', photo: 'code' },
  { title: 'Web Applications and SaaS', description: 'Multi-user platforms with accounts, roles and dashboards, ready for real use.', photo: 'facade' },
  { title: 'UI/UX Design', description: 'Interfaces planned around the task first, then designed screen by screen.', photo: 'interface' },
  { title: 'Graphic Design and Branding', description: 'Logos, identities and marketing material that hold together everywhere they appear.', photo: 'swatches' },
  { title: 'Video Editing and Motion Graphics', description: 'Editing, colour and motion graphics for brand films, reels and product videos.', photo: 'editing' },
];

function ServiceImage({ name, className }: { name: PhotoName; className: string }) {
  const { width, height } = photos[name];
  return (
    <img
      src={`/images/editorial/${name}-1200.webp`}
      srcSet={[640, 1200].map((size) => `/images/editorial/${name}-${size}.webp ${size}w`).join(', ')}
      sizes="(min-width: 1024px) 40vw, 92vw"
      width={width}
      height={height}
      alt=""
      loading="lazy"
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}

export function ServicesSection() {
  // null only happens on small screens, where the open item can be tapped shut
  const [active, setActive] = useState<number | null>(0);
  const current = active ?? 0;

  return (
    <section id="services" className="section bg-surface">
      <div className="shell">
        <h2 className="text-title mb-4 lg:mb-10">
          <Lines
            lines={[
              <>
                What we make, <span className="italic">end to end</span>
              </>,
            ]}
          />
        </h2>
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Always as tall as the list beside it */}
          <div className="relative hidden overflow-hidden bg-paper lg:col-span-5 lg:block" aria-hidden="true">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={current}
                    className="absolute inset-0"
                    initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    exit={{ opacity: 0.999 }}
                    transition={{ duration: 0.8, ease }}
                  >
                    <motion.div className="h-full" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease }}>
                      <ServiceImage name={services[current].photo} className="h-full w-full" />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
          </div>

          <ul className="lg:col-span-7">
              {services.map((service, index) => {
                const isActive = active === index;
                return (
                  <li key={service.title}>
                    <Reveal delay={index * 0.05} className="border-b border-line">
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isActive}
                          aria-controls={`service-${index}`}
                          onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}
                          onFocus={(event) => event.currentTarget.matches(':focus-visible') && setActive(index)}
                          onClick={() => setActive(isActive && !window.matchMedia('(min-width: 1024px)').matches ? null : index)}
                          className={`flex min-h-14 w-full items-center justify-between gap-6 pb-3 pt-4 text-left text-heading transition-colors duration-500 ${isActive ? 'text-ink' : 'text-ink lg:text-muted'}`}
                        >
                          <span className={`transition-transform duration-700 ease-out-soft ${isActive ? 'lg:translate-x-4' : ''}`}>{service.title}</span>
                          <Arrow className={`transition-[transform,opacity] duration-700 ease-out-soft ${isActive ? 'rotate-90 lg:rotate-0' : 'lg:-translate-x-3 lg:translate-y-3 lg:opacity-0'}`} />
                        </button>
                      </h3>
                      <div
                        id={`service-${index}`}
                        className={`grid transition-[grid-template-rows,visibility] duration-700 ease-out-soft ${isActive ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-[46ch] pb-5 text-muted lg:pl-4">{service.description}</p>
                          <ServiceImage name={service.photo} className="mb-5 aspect-[16/10] h-auto w-full lg:hidden" />
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
          </ul>
        </div>
      </div>
    </section>
  );
}
