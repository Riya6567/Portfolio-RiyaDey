import { motion } from "motion/react"
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"

const ProjectCard = ({
  title,
  description,
  image,
  technologies,
  github,
  live,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="glass rounded-[35px] overflow-hidden border border-white/10 group"
    >

      {/* Project Image */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-[240px] object-cover group-hover:scale-110 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-8">

        {/* Title */}
        <h3 className="text-2xl font-bold text-white mb-4">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 leading-relaxed mb-6">
          {description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-3 mb-8">

          {technologies.map((tech, index) => (
            <span
              key={index}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-4">

          {/* GitHub */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={github}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-3 rounded-full border border-white/10 text-white flex items-center justify-center gap-2 hover:bg-white/10 transition duration-300"
          >
            <FaGithub />
            GitHub
          </motion.a>

          {/* Live Demo */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={live}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white flex items-center justify-center gap-2 shadow-lg hover:shadow-cyan-500/30 transition duration-300"
          >
            <FaExternalLinkAlt />
            Live
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

export default ProjectCard