import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { Suspense, lazy, useEffect, useRef, type ComponentType } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { canonical, notFound, pages } from './data/seo';
import { Background } from './layouts/Background';
import { Footer } from './layouts/Footer';
import { Navigation } from './layouts/Navigation';
import { Ribbon } from './layouts/Ribbon';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

const loaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  '/work': () => import('./pages/WorkPage'),
  '/privacy': () => import('./pages/PrivacyPage'),
  '/terms': () => import('./pages/TermsPage'),
  '/cookies': () => import('./pages/CookiesPage'),
  '/disclaimer': () => import('./pages/DisclaimerPage'),
};
const lazyRoutes = Object.entries(loaders).map(([path, load]) => ({ path, Page: lazy(load) }));

/** Fetches the other pages once the first one has settled, so moving between them is instant */
function usePreloadedRoutes() {
  useEffect(() => {
    const load = () => setTimeout(() => Object.values(loaders).forEach((loader) => loader().catch(() => {})), 2000);
    if (document.readyState === 'complete') load();
    else window.addEventListener('load', load, { once: true });
    return () => window.removeEventListener('load', load);
  }, []);
}

function RouteEffects() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const page = pages[pathname] ?? notFound;
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical(pathname));
  }, [pathname]);

  useEffect(() => {
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;

    // Back/forward: leave the scroll position to the browser. A first load ('default' key) still has to find its #section.
    if (navigationType === 'POP' && !(key === 'default' && hash)) return;

    const smooth = samePage && key !== 'default' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = smooth ? 'smooth' : 'instant';
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [pathname, hash, key, navigationType]);

  return null;
}

/** Rendered inside a router: BrowserRouter in the browser (main.tsx), StaticRouter at build time (entry-server.tsx) */
export function App() {
  const { pathname } = useLocation();
  usePreloadedRoutes();
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="btn btn-primary fixed left-4 top-2 z-[60] -translate-y-20 focus:translate-y-0">
          Skip to content
        </a>
        <Background />
        <Ribbon />
        <Navigation />
        <div id="page">
          <main id="main" tabIndex={-1} key={pathname} className="animate-page-in outline-none">
            <Suspense fallback={<div className="min-h-svh" />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                {lazyRoutes.map(({ path, Page }) => (
                  <Route key={path} path={path} element={<Page />} />
                ))}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
        <RouteEffects />
      </MotionConfig>
    </LazyMotion>
  );
}
