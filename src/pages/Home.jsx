import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import ContactSection from "../components/ContactSection";
import About from "../components/About";
import Marquee from"../components/Marquee"
import Portfolio from"../components/Portfolio"



const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Marquee/>
      <Portfolio/>
      <Skills /> 
      <Projects />
      <ContactSection /> 
      <Marquee/>
    
    </>
  );
};

export default Home;
