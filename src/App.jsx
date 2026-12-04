import About from "./components/About";
import Comments from "./components/Comments";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import MusicVibe from "./components/MusicVibe";
import Navbar from "./components/Navbar";
import Portfolio from "./components/Portfolio";
import BackgroundFX from "./components/ui/BackgroundFX";

export default function App() {
  return (
    <div className="relative isolate overflow-x-clip">
      <a href="#main" className="skip-link">
        Lewati ke konten utama
      </a>

      <BackgroundFX />
      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <MusicVibe />
        <Portfolio />
        <Contact />
        <Comments />
      </main>

      <Footer />
    </div>
  );
}
