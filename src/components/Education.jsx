import { motion } from "framer-motion";

const education = [
  {
    year: "2025 - Present",
    degree: "Master of Computer Applications (MCA)",
    college: "Rajiv Gandhi Institute of Technology",
  },
  {
    year: "2022 - 2025",
    degree: "Bachelor of Computer Applications (BCA)",
    college: "MES College Marampally",
  },
];

function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-cyan-400 mb-14">
          Education
        </h2>

        <div className="relative border-l-2 border-cyan-500 ml-4">

          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-12 ml-8"
            >
              <div className="absolute -left-3 w-5 h-5 bg-cyan-500 rounded-full"></div>

              <p className="text-cyan-400 font-semibold">
                {item.year}
              </p>

              <h3 className="text-2xl font-bold mt-2">
                {item.degree}
              </h3>

              <p className="text-gray-400 mt-2">
                {item.college}
              </p>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Education;