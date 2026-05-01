import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import img1 from "../assets/graphic.jpg";
import img2 from "../assets/graphic1.jpeg";
import img3 from "../assets/graphic2.jpeg";
import img4 from "../assets/graphic.jpg";



gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;

      const totalWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;

      gsap.to(track, {
        x: -(totalWidth - viewportWidth),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => "+=" + (totalWidth - viewportWidth),
          scrub: 1,
          pin: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      title: "Prink",
      year: "2025",
      category: "Brand & Packaging",
      img: img1,
      bg: "#112639",
      text: "text-white",
    },
    {
      title: "Cars Daily",
      year: "2025",
      category: "Branding",
      img: img2,
      bg: "#FDF6E3",
      text: "text-[#EE6813]",
    },
    {
      title: "Un:fltrd",
      year: "2025",
      category: "Branding",
      img: img3,
      bg: "#570B20",
      text: "text-white",
    },
    {
      title: "Balance",
      year: "2025",
      category: "Branding",
      img: img4,
      bg: "#FFFBF2",
      text: "text-[#F87C47]",
    },
  ];

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden bg-black py-10">
      
      <div ref={trackRef} className="flex h-full">
        
        {projects.map((item, i) => (
          <div
            key={i}
            className="w-screen h-screen flex-shrink-0 flex flex-col justify-between"
            style={{ backgroundColor: item.bg }}
          >
            
            {/* IMAGE (controlled height) */}
            <div className="w-full h-[75%] overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* TEXT */}
            <div className={`w-full px-6 md:px-16 py-6 ${item.text}`}>
              
              <div className="flex justify-between items-center text-sm">
                <span className="border px-1 py-px border-current">
                  {item.year}
                </span>
                <span>{item.category}</span>
              </div>

              <div className="mt-6 flex justify-between items-center">
                <h1 className="text-4xl md:text-6xl font-medium tracking-tight">
                  {item.title}
                </h1>

                <button className="group size-12 md:size-20 border rounded-full flex items-center justify-center">
                  <span className="bg-white text-black rounded-full p-3 rotate-[-45deg] group-hover:rotate-0 transition">
                    →
                  </span>
                </button>
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Portfolio;