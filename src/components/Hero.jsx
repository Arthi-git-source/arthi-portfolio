import { motion } from "framer-motion";
import { useState } from "react";
import HeroStackImages from "./HeroStackImages";
import Reveal from "./Reveal";

export default function Hero({ setGlobalBg }) {
  const [heroBg, setHeroBg] = useState("black");

  return (
    <section
      className="relative overflow-hidden py-32 md:py-40 transition-all duration-700"
      style={{ background: heroBg }}
    >
      {/* PARALLAX GLOW BLOBS */}
      <motion.div
        className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-[#06b6ff33] blur-[120px] rounded-full"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-20 -right-32 w-[700px] h-[700px] bg-[#ff2d9577] blur-[150px] rounded-full"
        animate={{ y: [0, -50, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT — PARALLAX TEXT */}
        <Reveal>
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight"
            >
              Hi, I'm <span className="text-neonPink">Arthi D</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-gray-300 text-lg max-w-md"
            >
              Bachelor in AI & DS with internship based experience in AI models, cloud platforms, and UI building,
              Eager to contribute to impactful engineering teams.
            </motion.p>
          </div>
        </Reveal>

        {/* RIGHT — FLOATING PARALLAX STACK */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center md:justify-end"
        >
          <HeroStackImages
            onBgChange={(bg) => {
              setHeroBg(bg);
              setGlobalBg(bg);
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
