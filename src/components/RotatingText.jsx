import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import { motion, AnimatePresence } from "framer-motion";

import "./RotatingText.css";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const RotatingText = forwardRef((props, ref) => {
  const {
    texts,
    transition = { type: "spring", damping: 25, stiffness: 300 },
    initial = { y: "100%", opacity: 0 },
    animate = { y: 0, opacity: 1 },
    exit = { y: "-120%", opacity: 0 },

    animatePresenceMode = "wait",
    animatePresenceInitial = false,

    rotationInterval = 2000,

    staggerDuration = 0,
    staggerFrom = "first",

    loop = true,
    auto = true,

    splitBy = "characters",

    onNext,

    mainClassName,
    splitLevelClassName,
    elementLevelClassName,

    ...rest
  } = props;

  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const splitIntoCharacters = (text) => Array.from(text);

  const elements = useMemo(() => {
    const currentText = texts[currentTextIndex];

    if (splitBy === "characters") {
      const words = currentText.split(" ");

      return words.map((word, i) => ({
        characters: splitIntoCharacters(word),
        needsSpace: i !== words.length - 1,
      }));
    }

    return currentText.split(" ").map((word, i, arr) => ({
      characters: [word],
      needsSpace: i !== arr.length - 1,
    }));
  }, [texts, currentTextIndex, splitBy]);

  const getDelay = useCallback(
    (index, total) => {
      if (staggerFrom === "first") return index * staggerDuration;
      if (staggerFrom === "last")
        return (total - index - 1) * staggerDuration;

      return index * staggerDuration;
    },
    [staggerDuration, staggerFrom]
  );

  const next = useCallback(() => {
    const nextIndex =
      currentTextIndex === texts.length - 1
        ? loop
          ? 0
          : currentTextIndex
        : currentTextIndex + 1;

    if (nextIndex !== currentTextIndex) {
      setCurrentTextIndex(nextIndex);

      if (onNext) onNext(nextIndex);
    }
  }, [currentTextIndex, texts.length, loop, onNext]);

  useImperativeHandle(ref, () => ({
    next,
  }));

  useEffect(() => {
    if (!auto) return;

    const id = setInterval(next, rotationInterval);

    return () => clearInterval(id);
  }, [next, auto, rotationInterval]);

  return (
    <motion.span
      layout
      transition={transition}
      className={cn("text-rotate", mainClassName)}
      {...rest}
    >
      <span className="text-rotate-sr-only">
        {texts[currentTextIndex]}
      </span>

      <AnimatePresence
        mode={animatePresenceMode}
        initial={animatePresenceInitial}
      >
        <motion.span
          key={currentTextIndex}
          layout
          className="text-rotate"
        >
          {elements.map((word, wordIndex, arr) => {
            const previousCharacters = arr
              .slice(0, wordIndex)
              .reduce((sum, w) => sum + w.characters.length, 0);

            return (
              <span
                key={wordIndex}
                className={cn(
                  "text-rotate-word",
                  splitLevelClassName
                )}
              >
                {word.characters.map((char, charIndex) => (
                  <motion.span
                    key={charIndex}
                    initial={initial}
                    animate={animate}
                    exit={exit}
                    transition={{
                      ...transition,
                      delay: getDelay(
                        previousCharacters + charIndex,
                        arr.reduce(
                          (sum, w) => sum + w.characters.length,
                          0
                        )
                      ),
                    }}
                    className={cn(
                      "text-rotate-element",
                      elementLevelClassName
                    )}
                  >
                    {char}
                  </motion.span>
                ))}

                {word.needsSpace && (
                  <span className="text-rotate-space">
                    {" "}
                  </span>
                )}
              </span>
            );
          })}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
});

export default RotatingText;