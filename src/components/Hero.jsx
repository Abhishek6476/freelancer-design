// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import SplitType from "split-type";

// const Hero = () => {
//   const textRef = useRef(null);

//   useEffect(() => {
//     // Split text into chars
//     const split = new SplitType(textRef.current, {
//       types: "chars",
//     });

//     // Animation
//     gsap.from(split.chars, {
//       y: 100,
//       opacity: 0,
//       stagger: 0.05,
//       duration: 1,
//       ease: "power4.out",
//     });
//   }, []);

//   return (
//     <section className="h-screen bg-[#0a0a0a] text-white flex items-center px-6 md:px-16 overflow-hidden">
      
//       <div>
//         <h1
//           ref={textRef}
//           className="text-5xl md:text-8xl font-bold leading-tight tracking-tight"
//         >
//           CREATIVE DESIGNER BASED IN INDIA
//         </h1>

//         <p className="mt-6 text-gray-400 max-w-md">
//           I craft visually stunning and functional digital experiences.
//         </p>
//       </div>

//     </section>
//   );
// };

// export default Hero;



import { motion } from "framer-motion";

const textLines = [
  "CREATIVE",
  "DESIGNER",
  "BASED IN INDIA",
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const lineAnimation = {
  hidden: { y: "100%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.6, 0.01, -0.05, 0.95],
    },
  },
};

const Hero = () => {
  return (
    <section className="bg-[#0a0a0a] text-white h-screen flex items-center px-6 md:px-16 overflow-hidden">
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {textLines.map((line, index) => (
          <div key={index} className="overflow-hidden">
            <motion.h1
              variants={lineAnimation}
              className="text-5xl md:text-8xl font-bold tracking-tight leading-none"
            >
              {line}
            </motion.h1>
          </div>
        ))}
      </motion.div>

    </section>
  );
};

export default Hero;