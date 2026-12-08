
import { motion, useReducedMotion } from "framer-motion";

export default function PageTransition({ children }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="page-transition"
      initial={{
        opacity: 0,
        x: reduceMotion ? 0 : 60
      }}
      animate={{
        opacity: 1,
        x: 0
      }}
      exit={{
        opacity: 0,
        x: reduceMotion ? 0 : -60
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.35,
        ease: "easeInOut"
      }}
    >
      {children}
    </motion.div>
  );
}
