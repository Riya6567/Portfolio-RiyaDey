import SectionTitle from "./SectionTitle"
import ProjectCard from "./ProjectCard"

import projects from "../data/projects"

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-28 px-6 lg:px-20 overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Title */}
        <SectionTitle
          subtitle="Browse My Recent"
          title="Featured"
          gradientText="Projects"
        />

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              technologies={project.technologies}
              github={project.github}
              live={project.live}
            />
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects