import NavBar from "./components/NavBar";
import TapeMarquee from "./components/TapeMarquee";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import TechStack from "./sections/TechStack";
import ShowcaseSection from "./sections/ShowcaseSection";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  return (
    <>
      <NavBar />
      <Hero />
      <TapeMarquee />
      <About />
      <Experience />
      <TechStack />
      <ShowcaseSection />
      <TapeMarquee items={["LET'S MAKE SOMETHING", "BRANDING", "ILLUSTRATION", "PHOTOGRAPHY", "PACKAGING", "TYPOGRAPHY"]} />
      <Contact />
      <Footer />
    </>
  );
}
