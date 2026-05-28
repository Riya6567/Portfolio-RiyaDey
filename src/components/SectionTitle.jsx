import { motion } from "motion/react"

const SectionTitle = ({ subtitle, title, gradientText }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >
      <p className="text-cyan-400 font-semibold tracking-widest uppercase mb-3">
        {subtitle}
      </p>

      <h2 className="text-4xl md:text-5xl font-extrabold text-white">
        {title}{" "}
        <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          {gradientText}
        </span>
      </h2>
    </motion.div>
  )
}

export default SectionTitle