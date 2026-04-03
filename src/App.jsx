import GrimoireSection from "./sections/GrimoireSection";
import Footer from "./sections/Footer";
import Contact from "./sections/Contact";
import TechStack from "./sections/TechStack";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import ShowcaseSection from "./sections/ShowcaseSection";
import FrierenInterlude from "./sections/FrierenInterlude";
import LogoShowcase from "./sections/LogoShowcase";
import FeatureCards from "./sections/FeatureCards";
import Navbar from "./components/NavBar";

const App = () => (
  <>
    <Navbar />
    <Hero />
    <ShowcaseSection />
    <FrierenInterlude />
    <LogoShowcase />
    <FeatureCards />
    <Experience />
    <TechStack />
    <GrimoireSection />
    <Contact />
    <Footer />
  </>
);

export default App;
