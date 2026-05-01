import { useEffect, useRef } from "react";
import gsap from "gsap";

const Marquee = () => {
  const marqueeRef = useRef(null);

  useEffect(() => {
    const el = marqueeRef.current;

    gsap.to(el, {
      x: "-50%",
      duration: 15,
      ease: "linear",
      repeat: -1,
    });
  }, []);

  return (
    <section className="bg-black text-white overflow-hidden py-10">
      <div className="whitespace-nowrap flex text-4xl md:text-6xl font-bold tracking-wide">
        
        <div ref={marqueeRef} className="flex gap-16">
          <span>BRANDING</span>
          <span>UI/UX DESIGN</span>
          <span>MOTION</span>
          <span>LOGO DESIGN</span>

          {/* duplicate for seamless loop */}
          <span>BRANDING</span>
          <span>UI/UX DESIGN</span>
          <span>MOTION</span>
          <span>LOGO DESIGN</span>
        </div>

      </div>
    </section>
  );
};

export default Marquee;