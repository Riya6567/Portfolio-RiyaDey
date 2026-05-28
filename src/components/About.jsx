import { motion } from "motion/react"

const About = () => {
  return (
    <section
      id="about"
      className="relative py-28 px-6 lg:px-20 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="text-cyan-400 font-semibold tracking-widest uppercase mb-3">
            Get To Know More
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold">
            About{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Card */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass rounded-[35px] p-10 border border-white/10"
          >
            <h3 className="text-3xl font-bold mb-6 text-white">
              Who Am I?
            </h3>

            <p className="text-gray-400 leading-relaxed text-lg mb-6">
              I am a passionate AWS Re/Start Trainee, Python Developer and Machine Learning
              enthusiast currently focused on building modern, responsive,
              and scalable web applications.
            </p>

            <p className="text-gray-400 leading-relaxed text-lg mb-6">
              Currently I'm pursuing my Bachelor of Computer Applications Honours (BCA-Hons) from
              Brainware University and continuously explore new technologies
              in web development, cloud computing, and artificial intelligence.
            </p>

            <p className="text-gray-400 leading-relaxed text-lg">
              My goal is to create impactful digital products with modern and responsive
              UI, strong backend systems, and modern technologies.
            </p>
          </motion.div>

          {/* Right Stats */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >

            {/* Card 1 */}
            <div className="glass rounded-[30px] p-8 border border-white/10 hover:-translate-y-2 transition duration-300">
              <h3 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-3">
                5+
              </h3>

              <p className="text-gray-300 text-lg">
                Projects Completed
              </p>
            </div>

            {/* Card 2 */}
            <div className="glass rounded-[30px] p-8 border border-white/10 hover:-translate-y-2 transition duration-300">
              <h3 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-3">
                10+
              </h3>

              <p className="text-gray-300 text-lg">
                Technologies Learned
              </p>
            </div>

            {/* Card 3 */}
            <div className="glass rounded-[30px] p-8 border border-white/10 hover:-translate-y-2 transition duration-300">
              <h3 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-3">
                AWS
              </h3>

              <p className="text-gray-300 text-lg">
                Cloud Computing Learner
              </p>
            </div>

            {/* Card 4 */}
            <div className="glass rounded-[30px] p-8 border border-white/10 hover:-translate-y-2 transition duration-300">
              <h3 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-3">
                BCA
              </h3>

              <p className="text-gray-300 text-lg">
                Brainware University
              </p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About