

import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

// 👇 images import
import hotelImg from "../assets/hotel.jpg";
import itImg from "../assets/it.png";
import studyImg from "../assets/study.png";

const projects = [
  {
    title: "Hotel Booking App",
    description:
      "A full-stack MERN hotel booking system with authentication, room booking, and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    image: hotelImg,
    github: "https://github.com/Abhishek99356/Resort-project",
    live: "https://your-live-link.com",
  },
  {
    title: "It company Website",
    description:
      "Complete e-commerce platform with cart, payment integration, and user authentication.",
    tech: ["React", "Redux", "Node.js", "MongoDB"],
    image: itImg,
    github: "https://github.com/Abhishek99356/It-project",
    live: "https://your-live-link.com",
  },
  {
    title: "Study Platform",
    description:
      "MERN blog app with CRUD operations, JWT authentication, and responsive UI.",
    tech: ["React", "Express", "MongoDB"],
    image: studyImg,
    github: "https://github.com/Abhishek99356/Studynotion_main",
    live: "https://your-live-link.com",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          My <span className="text-blue-400">Projects</span>
        </h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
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

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-700 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    className="flex items-center gap-2 text-sm bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition"
                  >
                    <FaGithub /> Code
                  </a>

                  {/* <a
                    href={project.live}
                    target="_blank"
                    className="flex items-center gap-2 text-sm bg-blue-800 hover:bg-blue-900 px-4 py-2 rounded transition"
                  >
                    <FiExternalLink /> Live
                  </a> */}
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;