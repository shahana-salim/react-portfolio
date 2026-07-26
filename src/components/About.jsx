import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 p-10"
      >
        <h2 className="text-4xl font-bold text-cyan-400 mb-6">
          About Me
        </h2>

        <p className="text-gray-300 leading-8 text-lg">
          I'm an MCA student with a strong foundation in full-stack web
          development. I enjoy building modern, responsive applications using
          React, Django, PostgreSQL, PHP and MySQL.

          <br /><br />

          I love learning new technologies, solving real-world problems and
          creating clean, user-friendly interfaces. My goal is to become a
          software developer who builds applications that are both efficient
          and impactful.
        </p>
      </motion.div>
    </section>
  );
}

export default About;