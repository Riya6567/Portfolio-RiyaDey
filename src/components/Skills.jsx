import { motion } from "motion/react"

const skillData = [
  {
    title: "Programming Languages",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Seaborn",
      "Matplotlib",
      "Scikit-learn",
      "Streamlit",
      "C",
      "Java",
    ],
  },

  {
    title: "Cloud Technologies",
    skills: [
      "AWS EC2",
      "AWS S3",
      "AWS IAM",
      "AWS VPC",
      "AWS ELB",
      "AWS SNS",
      "CloudWatch",
      "Auto Scaling",
      "DynamoDB",
      "RDS",
    ],
  },

  {
    title: "Web Technologies",
    skills: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "JavaScript",
      "React JS",
    ],
  },
  {
    title: "Database",
    skills: [
      "MySQL",
    ],
  },

  {
    title: "Version Control",
    skills: [
      "Git",
      "GitHub",
    ],
  },

  {
    title: "Platforms",
    skills: [
      "VS Code",
      "Jupyter Notebook",
      "Google Colab",
    ],
  },
]

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-28 px-6 lg:px-20 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-cyan-400 font-semibold tracking-widest uppercase mb-3">
            Explore My
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold">
            Technical{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {skillData.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass rounded-[35px] p-8 border border-white/10"
            >

              {/* Category Title */}
              <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                {category.title}
              </h3>

              {/* Skills */}
              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm hover:border-cyan-400/50 hover:text-white transition duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Skills