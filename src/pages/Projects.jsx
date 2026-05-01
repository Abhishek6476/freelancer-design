import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

// ✅ Images import
import hotelImg from "../assets/hotel.jpg";
import itImg from "../assets/it.png";
import studyImg from "../assets/study.png";

const allProjects = [
  {
    title: "Hotel Booking App",
    category: "MERN",
    description:
      "Full-stack hotel booking system with authentication, booking, and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    image: hotelImg,
    github: "https://github.com/Abhishek99356/Resort-project",
    live: "",
  },
  {
    title: "IT Company Website",
    category: "Frontend",
    description:
      "Modern IT company website with services, portfolio, and contact system.",
    tech: ["React", "Tailwind"],
    image: itImg,
    github: "https://github.com/Abhishek99356/It-project",
    live: "",
  },
  {
    title: "Study Platform",
    category: "MERN",
    description:
      "MERN blog app with CRUD operations, JWT authentication, and responsive UI.",
    tech: ["React", "Express", "MongoDB"],
    image: studyImg,
    github: "https://github.com/Abhishek99356/Studynotion_main",
    live: "",
  },
];

const categories = ["All", "MERN", "Frontend"];

const Projects = () => {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === active);

  return (
    <section className="bg-gray-900 text-white">

      {/* 🔥 HERO */}
      <div className="min-h-[50vh] flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
        
        <div className="absolute w-[300px] h-[300px] bg-blue-800/20 blur-3xl rounded-full top-10 left-10 animate-pulse"></div>
        <div className="absolute w-[300px] h-[300px] bg-purple-600/20 blur-3xl rounded-full bottom-10 right-10 animate-pulse"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold z-10"
        >
          My <span className="text-blue-400">Projects</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-gray-400 mt-4 max-w-2xl z-10"
        >
          Explore my work, including full-stack applications and frontend projects.
        </motion.p>
      </div>

      {/* 🔽 PROJECT SECTION */}
      <div className="min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* Filter */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-lg transition ${
                  active === cat
                    ? "bg-blue-800 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-gray-800/70 backdrop-blur-md border border-gray-700 rounded-xl overflow-hidden hover:scale-105 hover:shadow-2xl transition"
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-52 w-full object-cover"
                />

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4">
                    {project.description}
                  </p>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs bg-gray-700 px-2 py-1 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
                    >
                      <FaGithub /> Code
                    </a>

                    {/* ✅ Conditional Live */}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm bg-blue-800 hover:bg-blue-900 px-4 py-2 rounded"
                      >
                        <FiExternalLink /> Live
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
};

export default Projects;