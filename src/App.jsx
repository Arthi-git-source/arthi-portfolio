import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

export default function App() {
  const [globalBg, setGlobalBg] = useState("black");

  return (
    <div
      style={{ background: globalBg }}
      className="min-h-screen transition-all duration-700 text-white"
    >
      <Navbar />
      <Hero setGlobalBg={setGlobalBg} />
      
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Skills />
        <Experience />
        <Projects />
      </div>

      <Footer />
    </div>
  );
}
