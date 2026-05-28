import { motion } from "motion/react"
import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 mt-20 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/3 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-20 py-12 relative z-10">
        
        {/* Top Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Logo + Text */}
          <div>
            <h1 className="text-3xl font-extrabold bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Riya Dey
            </h1>

            <p className="text-gray-400 mt-3 max-w-md leading-relaxed">
              Building modern and premium web experiences with React,
              Tailwind CSS, and Machine Learning technologies.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5">
            
            <motion.a
              whileHover={{ scale: 1.15, y: -5 }}
              href="https://github.com/Riya6567"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-xl text-white hover:text-cyan-400 transition"
            >
              <FaGithub />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15, y: -5 }}
              href="https://linkedin.com/in/riya-dey-9a3556358"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-xl text-white hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </motion.a>

            {/* Scroll Top Button */}
            <motion.a
              whileHover={{ scale: 1.15 }}
              href="#home"
              className="w-12 h-12 rounded-full bg-linear-to-r from-cyan-500 to-purple-600 flex items-center justify-center text-white text-lg shadow-lg hover:shadow-cyan-500/30 transition-all"
            >
              <FaArrowUp />
            </motion.a>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          
          <p>
            © 2026 Riya Dey. All Rights Reserved.
          </p>

          <p>
            Designed & Developed with using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer