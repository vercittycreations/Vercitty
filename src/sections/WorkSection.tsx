import { Link } from 'react-router-dom';
import { projectById } from '../data/projects';
import { ProjectCard, projectGrid } from '../components/ProjectCard';
import { Lines } from '../animations/reveal';
import { Arrow } from '../components/Arrow';

const selected = ['sunflag', 'ease-germany', 'educrek', 'medstock', 'vercitty-hq', 'estate'].map(projectById);

export function WorkSection() {
  return (
    <section id="work" className="section">
      <div className="shell">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 lg:mb-10">
          <h2 className="text-title">
            <Lines
              lines={[
                <>
                  Selected <span className="italic">work</span>
                </>,
              ]}
            />
          </h2>
          <Link to="/work" className="group inline-flex min-h-11 items-center gap-2.5 font-semibold">
            <span className="underline-rest">See all projects</span>
            <Arrow className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className={projectGrid}>
          {selected.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
