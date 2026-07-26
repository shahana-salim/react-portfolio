import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24">

      <div className="max-w-4xl text-center">

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl text-cyan-400 mb-6"
        >
          👋 Hello, I'm
        </motion.h2>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .3 }}
          className="text-6xl md:text-8xl font-extrabold bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
        >
          Shahana Salim
        </motion.h1>

        <div className="mt-8 text-2xl md:text-3xl font-semibold text-gray-300 h-12">

          <TypeAnimation
            sequence={[
              "MCA Student",
              1500,
              "Full Stack Web Developer",
              1500,
            ]}
            wrapper="span"
            speed={40}
            repeat={Infinity}
          />

        </div>

        <p className="mt-8 text-lg md:text-xl text-gray-400 leading-9 max-w-3xl mx-auto">
          Passionate about developing modern web applications using
          <span className="text-cyan-400"> React</span>,
          <span className="text-cyan-400"> Django</span>,
          <span className="text-cyan-400"> PostgreSQL</span> and
          <span className="text-cyan-400"> PHP</span>.
          I enjoy creating responsive, scalable and user-friendly applications.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">

          <a
            href="#projects"
            className="rounded-full bg-cyan-500 px-8 py-4 font-semibold hover:scale-105 hover:bg-cyan-600 transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-full border border-cyan-500 px-8 py-4 backdrop-blur-md bg-white/5 hover:bg-cyan-500 transition"
          >
            Contact
          </a>

        </div>

        <div className="mt-12 flex justify-center gap-8 text-3xl">

          <a
            href="https://github.com/shahana-salim"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="hover:text-cyan-400 hover:scale-125 transition duration-300" />
          </a>

          <a
            href="https://www.linkedin.com/in/shahana-salim/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="hover:text-cyan-400 hover:scale-125 transition duration-300" />
          </a>

        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="mt-16 flex justify-center"
        >
          <FaArrowDown className="text-cyan-400 text-3xl" />
        </motion.div>

      </div>

    </section>
  );
}

export default Hero;