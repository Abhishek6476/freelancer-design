import aboutImg from "../assets/about.webp";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="bg-[#0a0a0a] text-white px-6 md:px-16 py-20">
      
      <div className="flex flex-col md:flex-row items-stretch gap-10">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <img
            src={aboutImg}
            alt="about"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 flex flex-col justify-center"
        >
          <div className="flex flex-col gap-4 lg:text-lg">
            
            <p className="mt-4 min-w-[150px] font-normal opacity-50">
              Designing Iconic <br className="block lg:hidden" />
              Brands Daily.
            </p>

            <div className="mt-4 max-w-[400px] space-y-3 font-normal">
              <p className="opacity-50">
                Your brand has a story. We make sure it's seen, felt and remembered.
                We design logos, build brands and create moments that turn attention
                into action.
              </p>

              <a
                href="/about"
                className="group relative mt-6 flex w-fit items-center gap-2 pb-1 text-lg px-2"
              >
                Learn More
                <span className="ml-2 rotate-45 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition">
                  ↗
                </span>

                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-white scale-x-0 group-hover:scale-x-100 transition origin-left"></span>
              </a>
            </div>

          </div>
        </motion.div>

      </div>

    </section>
  );
};

export default About;