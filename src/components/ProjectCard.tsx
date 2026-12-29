import type { Project } from '../data/projects';
import { Arrow } from './Arrow';
import { Photo } from './Photo';

/** Two even columns on desktop, one on phones. Every photograph has the same shape, so titles line up across a row. */
export const projectGrid = 'grid gap-y-10 md:grid-cols-2 md:gap-x-6 md:gap-y-12 lg:gap-x-8 lg:gap-y-14';

/** Photograph with name, category and live link below. The whole card is clickable through the stretched link. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <div className="overflow-hidden">
        <div className="transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.025]">
          <Photo name={project.photo} sizes="(min-width: 768px) 46vw, 92vw" className="aspect-[4/3]" />
        </div>
      </div>
      <h3 className="mt-4 text-heading">{project.title}</h3>
      <p className="mt-1 text-muted">{project.category}</p>
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold after:absolute after:inset-0">
        <span className="underline-rest">{project.group === 'Video' ? 'Watch the videos' : 'Visit website'}</span>
        <span className="sr-only">
          {' '}
          for {project.title} (opens in a new tab)
        </span>
        <Arrow className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </article>
  );
}
