import { home } from '../data/content'
import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'

export function Projects() {
  return (
    <section id="work" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader {...home.sections.work} />

        <div className="grid grid-cols-1 gap-x-6 gap-y-20 md:grid-cols-12 md:gap-y-28">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={0.05} className="md:col-span-12">
              <ProjectCard project={project} index={index} featured={project.layout === 'featured'} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
