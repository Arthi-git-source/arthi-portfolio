import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroStackImages({ onBgChange }) {
  const cards = [
    { src: "/hello.jpg", bg: "linear-gradient(135deg, #001f3f, #0077b6)" },
    { src: "/try.jpg", bg: "linear-gradient(135deg, #0a0a0a, #1f1f1f)" },
    { src: "/aiquote.jpg", bg: "linear-gradient(135deg, #3a0ca3, #7209b7)" },
  ];

  const [index, setIndex] = useState(0);
  const cardRef = useRef(null);

  const handleNext = () => {
    const nextIdx = (index + 1) % cards.length;
    setIndex(nextIdx);
    onBgChange(cards[nextIdx].bg);
  };

  const handleTilt = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;
    cardRef.current.style.transform = `rotateX(${-y}deg) rotateY(${x}deg)`;
  };

  const resetTilt = () => {
    cardRef.current.style.transform = `rotateX(0) rotateY(0)`;
  };

  const front = cards[index];
  const middle = cards[(index + 1) % cards.length];
  const back = cards[(index + 2) % cards.length];

  return (
    <div
      className="relative w-[440px] h-[300px] cursor-pointer"
      style={{ perspective: "1600px" }}
      onClick={handleNext}
    >
      {/* BACK CARD */}
      <motion.img
        key={back.src + "b"}
        src={back.src}
        className="absolute w-full h-full rounded-2xl object-cover"
        animate={{ opacity: 0.25, y: 50, scale: 0.85, rotate: -6 }}
        transition={{ duration: 0.55 }}
      />

      {/* MIDDLE CARD */}
      <motion.img
        key={middle.src + "m"}
        src={middle.src}
        className="absolute w-full h-full rounded-2xl object-cover"
        animate={{ opacity: 0.55, y: 25, scale: 0.92, rotate: -3 }}
        transition={{ duration: 0.5 }}
      />

      {/* FRONT CARD */}
      <AnimatePresence mode="wait">
        <motion.div
          ref={cardRef}
          key={front.src}
          className="absolute w-full h-full rounded-2xl shadow-[0_0_70px_rgba(0,150,255,0.6)]"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -25, scale: 1.05 }}
          transition={{ duration: 0.4 }}
          onMouseMove={handleTilt}
          onMouseLeave={resetTilt}
        >
          <motion.img
            src={front.src}
            className="w-full h-full object-cover rounded-2xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.06, boxShadow: "0 0 120px rgba(0,200,255,0.7)" }}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
