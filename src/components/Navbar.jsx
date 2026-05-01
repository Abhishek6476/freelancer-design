import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { FiPlus } from "react-icons/fi";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 text-white">
        
        {/* LOGO */}
        <h1 className="text-xl font-bold tracking-widest">
          DESIGNER
        </h1>

        {/* HAMBURGER ICON */}
        <div
          onClick={() => setOpen(true)}
          className="cursor-pointer text-3xl"
        >
          <HiOutlineMenuAlt3 />
        </div>
      </div>

      {/* FULLSCREEN MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 50% 50%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 bg-white text-black z-[999] flex flex-col justify-between p-8"
          >
            
            {/* TOP BAR */}
            <div className="flex justify-between items-center">
              <h1 className="text-xl font-bold">DESIGNER</h1>

              {/* CLOSE ICON */}
              <button
                onClick={() => setOpen(false)}
                className="text-3xl rotate-45"
              >
                <FiPlus />
              </button>
            </div>

            {/* MENU LINKS */}
            <div className="flex flex-col items-center gap-6 text-4xl font-semibold">
              {["Home", "About", "Services", "Portfolio", "Contact"].map(
                (item, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="hover:opacity-50 transition"
                    onClick={() => setOpen(false)}
                  >
                    {item}
                  </motion.a>
                )
              )}
            </div>

            {/* FOOTER */}
            <div className="flex justify-between text-sm">
              <span>© 2026</span>
              <div className="flex gap-4">
                <a href="#">Instagram</a>
                <a href="#">LinkedIn</a>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;