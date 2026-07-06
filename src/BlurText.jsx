import { motion } from "framer-motion";

export default function BlurText({
  text,
  className = "",
  delay = 70,
}) {
  return (
    <>
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          className={`inline-block ${className}`}
          initial={{ opacity: 0, filter: "blur(10px)", y: -20 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{
            delay: (index * delay) / 1000,
            duration: 0.4,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </>
  );
}