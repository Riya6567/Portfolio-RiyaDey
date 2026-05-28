import { motion } from "motion/react"
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa"

import SectionTitle from "./SectionTitle"

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-28 px-6 lg:px-20 overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Title */}
        <SectionTitle
          subtitle="Get In Touch"
          title="Contact"
          gradientText="Me"
        />

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="glass rounded-[35px] p-10 border border-white/10"
          >

            <h3 className="text-3xl font-bold text-white mb-6">
              Let's Connect
            </h3>

            <p className="text-gray-400 leading-relaxed mb-10">
              Feel free to contact me for collaborations, internships, work, or any exciting opportunities.
            </p>

            {/* Contact Items */}
            <div className="space-y-6">

              {/* Email */}
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 text-xl">
                  <FaEnvelope />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Email
                  </p>

                  <a
                    href="mailto:yourmail@gmail.com"
                    className="text-white hover:text-cyan-400 transition"
                  >
                    riya.dey7672@gmail.com
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 text-xl">
                  <FaLinkedin />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    LinkedIn
                  </p>

                  <a
                    href="https://linkedin.com/in/riya-dey-9a3556358"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white hover:text-cyan-400 transition"
                  >
                    riya-dey-9a3556358
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 text-xl">
                  <FaGithub />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    GitHub
                  </p>

                  <a
                    href="https://github.com/Riya6567"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white hover:text-cyan-400 transition"
                  >
                    github.com/Riya6567
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 text-xl">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Location
                  </p>

                  <p className="text-white">
                    Kolkata, India
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Side Form */}
          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="glass rounded-[35px] p-10 border border-white/10"
          >

            <div className="space-y-6">

              {/* Name */}
              <div>
                <label className="block text-gray-300 mb-3">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none text-white placeholder:text-gray-500 focus:border-cyan-400 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-300 mb-3">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none text-white placeholder:text-gray-500 focus:border-cyan-400 transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-300 mb-3">
                  Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Write your message..."
                  className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none text-white placeholder:text-gray-500 focus:border-cyan-400 transition resize-none"
                ></textarea>
              </div>

              {/* Button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold shadow-lg hover:shadow-cyan-500/30 transition duration-300"
              >
                Send Message
              </motion.button>

            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact