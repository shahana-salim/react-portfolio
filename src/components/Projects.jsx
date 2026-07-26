import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import onlineLearning from "../assets/projects/online-learning.png";
import petShop from "../assets/projects/pet-shop.png";

const projects = [
    {
        title: "Online Learning Platform",
        description:
            "A full-stack learning platform where instructors can upload courses and students can enroll, purchase courses and track their learning progress.",

        tech: ["React", "Django", "PostgreSQL"],

        github: "https://github.com/shahana-salim/learning-platfrom",

        image: onlineLearning,
    },

    {
        title: "Pet Shop Website",
        description:
            "An e-commerce web application for browsing pets and accessories with shopping cart, order management and admin dashboard.",

        tech: ["PHP", "MySQL", "HTML", "CSS"],

        github: "https://github.com/shahana-salim/ecommerce-pet-shop",

        image: petShop,
    },
];

function Projects() {
    return (
        <section id="projects" className="py-24 px-6">

            <div className="max-w-6xl mx-auto">

                <h2 className="text-4xl font-bold text-center text-cyan-400 mb-14">
                    Projects
                </h2>

                <div className="grid md:grid-cols-2 gap-8">

                    {projects.map((project, index) => (

                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.2,
                            }}
                            viewport={{ once: true }}
                            whileHover={{
                                y: -10,
                            }}
                            className="rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 p-8"
                        >

                            <div className="h-56 overflow-hidden rounded-2xl mb-6">

                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition duration-500 hover:scale-105"
                                />

                            </div>

                            <h3 className="text-2xl font-bold mb-4">
                                {project.title}
                            </h3>

                            <p className="text-gray-400 leading-7 mb-6">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-3 mb-8">

                                {project.tech.map((item) => (

                                    <span
                                        key={item}
                                        className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 text-sm"
                                    >
                                        {item}
                                    </span>

                                ))}

                            </div>

                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 rounded-full bg-cyan-500 px-6 py-3 hover:bg-cyan-600 transition"
                            >
                                <FaGithub />
                                GitHub
                            </a>

                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Projects;