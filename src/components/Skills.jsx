import { motion } from "framer-motion";

const skills = [
  "React",
  "JavaScript",
  "Tailwind CSS",
  "Python",
  "Django",
  "PHP",
  "MySQL",
  "PostgreSQL",
  "Git",
  "GitHub",
  "HTML",
  "CSS",
];

function Skills() {
  return (
    <section id="skills" className="py-24 px-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-cyan-400 mb-14">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill, index) => (

            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.08,
              }}
              className="rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-6 text-center text-lg font-semibold hover:border-cyan-400 transition cursor-pointer"
            >
              {skill}
            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;