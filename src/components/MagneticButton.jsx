import { motion, useMotionValue, useTransform } from "framer-motion";

export default function MagneticButton({ children, className }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-50, 50], [10, -10]);
  const rotateY = useTransform(x, [-50, 50], [-10, 10]);

  return (
    <motion.button
      onMouseMove={(e) => {
        const rect = e.target.getBoundingClientRect();
        x.set(e.clientX - (rect.left + rect.width / 2));
        y.set(e.clientY - (rect.top + rect.height / 2));
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x, y, rotateX, rotateY }}
      className={className}
    >
      {children}
    </motion.button>
  );
}
