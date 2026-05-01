import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useState } from "react";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Message sent successfully ✅");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert(data.message || "Something went wrong ❌");
      }

    } catch (error) {
      console.error(error);
      alert("Server error ❌");
    }

    setLoading(false);
  };

  return (
    <section className="bg-gray-900 text-white">

      {/* HERO */}
      <div className="min-h-[50vh] flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">

        <div className="absolute w-[300px] h-[300px] bg-blue-800/20 blur-3xl rounded-full top-10 left-10 animate-pulse"></div>
        <div className="absolute w-[300px] h-[300px] bg-purple-600/20 blur-3xl rounded-full bottom-10 right-10 animate-pulse"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold z-10"
        >
          Get In <span className="text-blue-400">Touch</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-gray-400 mt-4 max-w-2xl z-10"
        >
          Have a project idea or job opportunity? Let’s connect and build something amazing together.
        </motion.p>
      </div>

      {/* CONTENT */}
      <div className="min-h-screen py-20">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-10">

            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-2xl font-semibold mb-4">
                Let’s talk about your project
              </h2>

              <p className="text-gray-400 mb-6">
                I’m currently open to work and looking for new opportunities.
              </p>

              <div className="space-y-4">
                <div className="bg-gray-800 p-4 rounded-lg">
                  <p className="text-gray-300 text-sm">Email</p>
                  <p className="text-white font-medium">abhishekyadav40854@gmail.com</p>
                </div>

                <div className="bg-gray-800 p-4 rounded-lg">
                  <p className="text-gray-300 text-sm">Location</p>
                  <p className="text-white font-medium">Noida, India</p>
                </div>
              </div>

              <div className="flex gap-5 mt-6 text-2xl text-gray-400">
                <a href="https://github.com/" target="_blank" rel="noreferrer">
                  <FaGithub className="hover:text-white hover:scale-110 transition" />
                </a>
                <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                  <FaLinkedin className="hover:text-white hover:scale-110 transition" />
                </a>
              </div>
            </motion.div>

            {/* RIGHT FORM */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gray-800 p-8 rounded-xl space-y-6"
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full p-3 rounded bg-gray-700 outline-none"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full p-3 rounded bg-gray-700 outline-none"
              />

              <textarea
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                required
                className="w-full p-3 rounded bg-gray-700 outline-none"
              ></textarea>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-800 hover:bg-blue-900 py-3 rounded-lg font-medium transition"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </motion.form>

          </div>
        </div>
      </div>

    </section>
  );
};

export default Contact;