import { useState, useEffect } from "react"
import { FaBars, FaTimes } from "react-icons/fa"
import { Link } from "react-scroll"
import { motion } from "motion/react"


const Navbar = () => {
  const [nav, setNav] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const links = [
    {
      id: 1,
      name: "Home",
      to: "home",
    },
    {
      id: 2,
      name: "About",
      to: "about",
    },
    {
      id: 3,
      name: "Skills",
      to: "skills",
    },
    {
      id: 4,
      name: "Projects",
      to: "projects",
    },
    {
      id: 5,
      name: "Contact",
      to: "contact",
    },
  ]

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
          ? "bg-[#020617]/80 backdrop-blur-xl border-b border-white/10 shadow-lg"
          : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer"
          >
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent tracking-wide">
              Riya Dey
            </h1>
          </motion.div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-10">
            {links.map(({ id, name, to }) => (
              <li key={id}>
                <Link
                  to={to}
                  smooth={true}
                  duration={100}
                  offset={-80}
                  className="relative text-gray-300 hover:text-white text-[16px] font-medium cursor-pointer transition duration-300 group"
                >
                  {name}
                  {/* Underline Animation */}
                  <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Resume Button */}
          <div className="hidden md:block">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/Riya_Dey_CV.pdf"
              download
              className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
            >
              Resume
            </motion.a>
          </div>

          {/* Mobile Menu Icon */}
          <div
            onClick={() => setNav(!nav)}
            className="md:hidden text-white text-2xl cursor-pointer z-50"
          >
            {nav ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 ${nav ? "right-0" : "-right-full"
          } w-[75%] h-screen bg-[#020617]/95 backdrop-blur-2xl border-l border-white/10 transition-all duration-500`}
      >
        <div className="flex flex-col justify-center items-center h-full gap-10">
          {links.map(({ id, name, to }) => (
            <Link
              key={id}
              onClick={() => setNav(false)}
              to={to}
              smooth={true}
              duration={500}
              offset={-80}
              className="text-2xl text-gray-300 hover:text-cyan-400 font-semibold cursor-pointer transition duration-300"
            >
              {name}
            </Link>
          ))}

          {/* Mobile Resume Button */}
          <motion.a
            whileTap={{ scale: 0.95 }}
            href="/Riya_Dey_CV.pdf"
            download
            className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold"
          >
            Download Resume
          </motion.a>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar