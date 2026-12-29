import type { ReactNode } from 'react';

export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="shell grid gap-6 pb-16 pt-6 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-10">
      <header className="lg:col-span-5">
        <h1 className="text-title lg:sticky lg:top-28">
          {title}
          <span className="mt-3 block font-sans text-base font-normal tracking-normal text-muted">Last updated: January 13, 2026</span>
        </h1>
      </header>
      <div className="prose-legal max-w-[70ch] lg:col-span-7">{children}</div>
    </article>
  );
}
