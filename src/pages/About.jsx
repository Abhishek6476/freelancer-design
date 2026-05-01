import { motion } from "framer-motion";
import aboutImg from "../assets/app2.webp";

const About = () => {
  return (
    <section className="bg-gray-900 text-white">
      {/*  HERO SECTION */}
      <div className="min-h-[60vh] flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute w-[300px] h-[300px] bg-blue-800/30 blur-3xl rounded-full top-10 left-10"></div>
        <div className="absolute w-[300px] h-[300px] bg-blue-500/20 blur-3xl rounded-full bottom-10 right-10"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold z-10"
        >
          About <span className="text-blue-400">Me</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-gray-400 mt-4 max-w-2xl z-10"
        >
          Get to know more about my journey, skills, and passion for building
          modern web applications.
        </motion.p>
      </div>

      {/*  MAIN CONTENT */}
      <div className="min-h-screen py-20">
        <div className="max-w-6xl mx-auto px-6">
          {/* Top Section */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Image */}
            <motion.img
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              src={aboutImg} // 👈 import image
              alt="about"
              className="rounded-xl shadow-lg"
            />

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-semibold mb-4">
                MERN Stack Developer
              </h2>

              <p className="text-gray-400 mb-4">
                I completed my B.Tech in Computer Science & Engineering from
                Bundelkhand University.
              </p>

              <p className="text-gray-400 mb-4">
                I am a passionate MERN Stack Developer with hands-on experience
                in building full-stack web applications using React, Node.js,
                Express, and MongoDB.
              </p>

              <p className="text-gray-400 mb-4">
                I focus on writing clean, efficient code and creating
                user-friendly interfaces. I enjoy solving real-world problems
                and continuously improving my development skills.
              </p>

              <p className="text-gray-400">
                Currently, I am looking for opportunities where I can
                contribute, learn, and grow as a professional developer.
              </p>
            </motion.div>
          </div>

          {/* Stats Section (same as before) */}
          <div className="relative mt-20">
            <div className="absolute inset-0 -z-10 overflow-hidden">
              <div className="absolute w-[300px] h-[300px] bg-blue-800/20 blur-3xl rounded-full top-0 left-0 animate-pulse"></div>
              <div className="absolute w-[300px] h-[300px] bg-purple-600/20 blur-3xl rounded-full bottom-0 right-0 animate-pulse"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { label: "Projects", value: 5, suffix: "+" },
                { label: "Experience", value: 8, suffix: " Months" },
                { label: "Technologies", value: 10, suffix: "+" },
                { label: "Commits", value: 200, suffix: "+" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }} // 👈 old + new mix
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -15, scale: 1.07 }} // 👈 old scale + new lift
                  className="group relative bg-gray-800/70 backdrop-blur-md border border-gray-700 hover:border-blue-400/40 p-6 rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/30"
                >
                  {/* Gradient Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

                  {/* Shine Effect */}
                  <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:left-[100%] transition-all duration-700"></div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="text-3xl font-bold text-blue-400 mb-2">
                      {item.value}
                      {item.suffix}
                    </h3>

                    <p className="text-gray-300 text-sm tracking-wide">
                      {item.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 🔥 Journey Section */}
          <div className="mt-20 relative">
            {/* Heading */}
            <h2 className="text-3xl font-bold mb-12 text-center">
              My <span className="text-blue-400">Journey</span>
            </h2>

            {/* Cards */}
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  year: "2024",
                  title: "Started Web Development",
                  desc: "Learned HTML, CSS, JavaScript and built basic projects.",
                },
                {
                  year: "2025",
                  title: "React & MERN",
                  desc: "Built full-stack apps using React, Node.js, and MongoDB.",
                },
                {
                  year: "2026",
                  title: "Job",
                  desc: "Improving projects, preparing for interviews and applying.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -15 }}
                  className="group relative bg-gray-800/70 backdrop-blur-md border border-gray-700 hover:border-blue-400/40 p-6 rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/30"
                >
                  {/* Gradient Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

                  {/* Shine Effect */}
                  <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:left-[100%] transition-all duration-700"></div>

                  {/* Content */}
                  <div className="relative z-10">
                    <span className="bg-blue-800 text-white text-sm px-3 py-1 rounded-full">
                      {item.year}
                    </span>

                    <h3 className="text-lg font-semibold mt-4 mb-2">
                      {item.title}
                    </h3>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;