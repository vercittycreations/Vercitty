import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/#services' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
];

/** Label of the nav item for what is on screen now */
function useActiveLabel(pathname: string) {
  const [section, setSection] = useState('Home');

  useEffect(() => {
    if (pathname !== '/') return;
    const labels: Record<string, string> = { hero: 'Home', work: 'Work', services: 'Services', about: 'About', contact: 'Contact' };
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setSection(labels[entry.target.id])),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    Object.keys(labels).forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname === '/') return section;
  return pathname === '/work' ? 'Work' : null;
}

export function Navigation() {
  const { pathname } = useLocation();
  const active = useActiveLabel(pathname);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // While the menu is open the page behind it can't be scrolled, clicked or tabbed into
  useEffect(() => {
    if (!isOpen) return;
    const page = document.getElementById('page');
    const desktop = window.matchMedia('(min-width: 1024px)');
    const close = () => setIsOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
      toggleRef.current?.focus();
    };
    document.body.style.overflow = 'hidden';
    page?.setAttribute('inert', '');
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      page?.removeAttribute('inert');
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', close);
    };
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-paper transition-colors duration-300 ${isScrolled && !isOpen ? 'border-line' : 'border-transparent'}`}
    >
      <nav aria-label="Main" className={`shell flex items-center justify-between gap-6 transition-[padding] duration-500 ease-out-soft ${isScrolled ? 'py-2' : 'py-3.5'}`}>
        <Link to="/" onClick={() => setIsOpen(false)} className="flex min-h-11 items-center gap-3" aria-label="Vercitty Creations, home">
          {/* Bird alone on phones, full wordmark from 640px up */}
          <img src="/images/branding/logo-light.webp" alt="" width={192} height={196} className="h-11 w-auto sm:hidden" />
          <img src="/images/branding/wordmark-light.webp" alt="" width={480} height={158} className="hidden h-[3.25rem] w-auto sm:block" />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
          {links.map(({ label, to }) => (
            <li key={label}>
              <Link to={to} aria-current={active === label ? (pathname === '/' && label !== 'Home' ? 'location' : 'page') : undefined} className="underline-grow font-medium">
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <Link to="/#contact" className="btn btn-outline hidden lg:inline-flex">
          Let's Talk
        </Link>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          className="relative -mr-2 h-11 w-11 lg:hidden"
        >
          <span className={`absolute left-2.5 right-2.5 top-1/2 h-0.5 bg-ink transition-transform duration-500 ease-out-soft ${isOpen ? 'rotate-45' : '-translate-y-1'}`} />
          <span className={`absolute left-2.5 right-2.5 top-1/2 h-0.5 bg-ink transition-transform duration-500 ease-out-soft ${isOpen ? '-rotate-45' : 'translate-y-1'}`} />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-paper lg:hidden"
          >
            <div className="shell flex min-h-full flex-col justify-between gap-10 py-8">
              <ul>
                {links.map(({ label, to }, index) => (
                  <motion.li
                    key={label}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={to}
                      onClick={() => setIsOpen(false)}
                      aria-current={active === label ? 'page' : undefined}
                      className="block py-3 font-display text-5xl tracking-[-0.03em] aria-[current]:italic"
                    >
                      {label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div>
                <img src="/images/branding/wordmark-light.webp" alt="" width={480} height={158} className="mb-6 h-14 w-auto sm:hidden" />
                <a href="mailto:vercittycreations@gmail.com" className="mb-5 inline-block break-all py-2 font-medium">
                  vercittycreations@gmail.com
                </a>
                <Link to="/#contact" onClick={() => setIsOpen(false)} className="btn btn-primary w-full">
                  Let's Talk
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
