/**
 * One image behind the whole site, on its own fixed layer so the page scrolls over it. Not background-attachment: fixed,
 * which iOS ignores. The large viewport height keeps it still while a phone's address bar slides away.
 */
export function Background() {
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 -z-10 h-lvh transform-gpu bg-ink">
      <picture>
        {/* Upright screens get a crop that keeps the tree in view */}
        <source media="(max-aspect-ratio: 2/3)" srcSet="/images/background-portrait.webp" width={640} height={992} />
        <img src="/images/background.webp" width={1586} height={992} alt="" className="h-full w-full object-cover object-center" />
      </picture>
      <div className="absolute inset-0 bg-ink/40" />
    </div>
  );
}
