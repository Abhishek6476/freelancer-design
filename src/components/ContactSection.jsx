import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="relative w-full py-16 overflow-hidden bg-gray-900 text-white">

      {/* 🔥 Animated Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[400px] h-[400px] bg-blue-800/30 blur-3xl rounded-full top-10 left-10 animate-pulse"></div>
        <div className="absolute w-[400px] h-[400px] bg-purple-600/30 blur-3xl rounded-full bottom-10 right-10 animate-pulse"></div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto text-center px-6">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-6 leading-tight"
        >
          Ready to Build Something{" "}
          <span className="text-blue-400">Amazing?</span>
        </motion.h2>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-400 mb-10 max-w-2xl mx-auto"
        >
          Let’s collaborate to create modern, scalable, and high-performance web
          applications using the MERN stack.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/contact"
            className="bg-blue-800 hover:bg-blue-900 px-8 py-3 rounded-lg font-medium transition duration-300 shadow-lg hover:shadow-blue-800/40 flex items-center justify-center gap-2"
          >
            Contact Me <FaArrowRight />
          </Link>

          <Link
            to="/projects"
            className="border border-gray-600 hover:border-white px-8 py-3 rounded-lg font-medium transition duration-300 flex items-center justify-center gap-2"
          >
            View Projects <FaArrowRight />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default CTASection;