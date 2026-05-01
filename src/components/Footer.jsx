import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Logo */}
        <h2 className="text-2xl font-bold text-white mb-4">
          Abhi<span className="text-blue-400">Dev</span>
        </h2>

        {/* Nav Links */}
        <div className="flex justify-center gap-6 mb-6 flex-wrap">
          <Link to="/" className="hover:text-white transition">Home</Link>
          <Link to="/about" className="hover:text-white transition">About</Link>
          <a href="/#skills" className="hover:text-white transition">Skills</a>
          <Link to="/projects" className="hover:text-white transition">Projects</Link>
          <Link to="/contact" className="hover:text-white transition">Contact</Link>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-800 mb-6"></div>

        {/* Social */}
        <div className="flex justify-center gap-5 text-xl mb-6">
          <a href="https://github.com/Abhishek99356" target="_blank" rel="noreferrer">
            <FaGithub className="hover:text-white hover:scale-110 transition" />
          </a>
          <a href="https://www.linkedin.com/in/abhishek-yadav-06b297263" target="_blank" rel="noreferrer">
            <FaLinkedin className="hover:text-white hover:scale-110 transition" />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Abhishek. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;