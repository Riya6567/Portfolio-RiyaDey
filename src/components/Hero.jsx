import { motion } from "motion/react"
import { FaGithub, FaLinkedin, FaArrowRight, FaEnvelope } from "react-icons/fa"
import { TypeAnimation } from "react-type-animation"
import profile from "../assets/profile.png"

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 lg:px-20"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Small Intro */}
          <p className="text-cyan-400 text-lg mb-4 font-medium">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Riya Dey
            </span>
          </h1>

          {/* Role */}
          <div className="text-2xl md:text-4xl font-bold text-white mb-6 leading-snug h-25">

            <TypeAnimation
              sequence={[
                "Python Developer",
                2000,
                "ML Enthusiast",
                2000,
                "React Developer",
                2000,
                "Frontend Developer",
                2000,
                "AWS Re/Start Trainee",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              style={{fontSize: '1em', display: 'inline-block'}}
              className="font-mono bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
            />
          </div>

          {/* Description */}
          <p className="text-gray-400 text-lg leading-relaxed max-w-xl mb-10">
            I build modern, responsive, and premium web applications using
            React, Tailwind CSS, Node.js, and Machine Learning technologies.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mb-10">

            {/* Projects Button */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold flex items-center gap-2 shadow-lg hover:shadow-cyan-500/30 transition-all duration-300"
            >
              View Projects
              <FaArrowRight />
            </motion.a>

            {/* Resume Button */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/Riya_Dey_CV.pdf"
              download
              className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Download Resume
            </motion.a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6">

            {/* GitHub */}
            <motion.a
              whileHover={{ scale: 1.2, y: -5 }}
              href="https://github.com/Riya6567"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-xl text-white hover:text-cyan-400 transition"
            >
              <FaGithub />
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              whileHover={{ scale: 1.2, y: -5 }}
              href="https://linkedin.com/in/riya-dey-9a3556358"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-xl text-white hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </motion.a>

            {/* Email */}
            <motion.a
              whileHover={{ scale: 1.2, y: -5 }}
              href="mailto:riya.dey7627@gmail.com"
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-xl text-white hover:text-cyan-400 transition"
            >
              <FaEnvelope />
            </motion.a>

          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center items-center relative mt-10 lg:mt-0"
        >
          <div className="relative w-[320px] h-[420px] md:w-[420px] md:h-[520px]">

            {/* Animated Background Border */}
            <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-cyan-500 via-purple-500 to-pink-500 p-[2px] animate-pulse">

              {/* Inner Card */}
              <div className="w-full h-full rounded-[38px] bg-[#081121]/90 backdrop-blur-xl"></div>
            </div>

            {/* Glow Effect */}
            <div className="absolute -inset-5 bg-cyan-500/20 blur-[80px] rounded-full"></div>

            {/* Decorative Circle */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border border-cyan-400/30 rounded-full"></div>

            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-purple-400/30 rounded-full"></div>

            {/* Floating Small Dot */}
            <div className="absolute top-10 right-0 w-4 h-4 bg-cyan-400 rounded-full animate-bounce"></div>

            {/* Image Container */}
            <motion.div
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-4 rounded-[30px] overflow-hidden border border-white/10"
            >
              <img
                src={profile}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero