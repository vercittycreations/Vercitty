import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useState } from 'react';
import { projects } from '../data/projects';
import { ProjectCard, projectGrid } from '../components/ProjectCard';
import { Lines, ease } from '../animations/reveal';

const filters = ['All', ...new Set(projects.map((project) => project.group))];

export default function WorkPage() {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? projects : projects.filter((project) => project.group === filter);

  return (
    <section className="shell pb-16 pt-6 lg:pb-24 lg:pt-10">
      <h1 className="text-page">
        <Lines lines={['Our work']} />
      </h1>
      <p className="mt-4 max-w-[52ch] text-lead">Client projects, products we run ourselves, and concepts we built to explore an idea.</p>

      <div role="group" aria-label="Filter projects" className="mb-5 mt-5 flex flex-wrap gap-x-8 gap-y-1 lg:mt-7">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className="group min-h-11 font-medium text-muted transition-colors duration-300 hover:text-paper aria-pressed:text-paper"
          >
            <span className="underline-grow group-aria-pressed:bg-[length:100%_1.5px]">{name}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? 'project' : 'projects'} shown
      </p>

      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={filter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease }}
          className={projectGrid}
        >
          {shown.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </m.div>
      </AnimatePresence>

      {/* Attribution required by the photograph's licence */}
      <p className="mt-14 text-sm text-muted">
        Ease Germany photo:{' '}
        <a className="underline underline-offset-4 hover:text-paper" href="https://commons.wikimedia.org/wiki/File:Central_Library_Freie_Universit%C3%A4t_Berlin_(2023)_3.png" target="_blank" rel="noopener noreferrer">
          Universitätsbibliothek, FU Berlin
        </a>
        , edited,{' '}
        <a className="underline underline-offset-4 hover:text-paper" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">
          CC BY-SA 4.0
        </a>
      </p>
    </section>
  );
}
